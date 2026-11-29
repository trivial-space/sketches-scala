#!/usr/bin/env bun
// Build a single sketch with isolated inputs.
//
//   bun scripts/sketch.ts <path>                 release lane → sketches/<path>/main.js
//   bun scripts/sketch.ts <path> --dev           dev lane, once → dev-out/<path>/
//   bun scripts/sketch.ts <path> --watch | -w    dev lane, rebuild on change
//
// Dev-lane flags:
//   --full      `full` link instead of `dev` (one module per class still)
//   --lib-src   trivalibs as source input instead of dev-out/.lib/trivalibs-<key>.jar
// Anything after `--` goes to scala-cli unchanged (e.g. --bloop-daemon-dir).
//
// The dev lane never writes main.js. See documents/sketch-dev-build-plan.md.

import type { FileSink } from 'bun'
import { existsSync, watch as watchFs } from 'node:fs'
import { join, normalize } from 'node:path'
import {
	devPackageArgs,
	ensureLibJar,
	finishDevBuild,
	formatMs,
	releaseStale,
	sketchPackageArgs,
} from './build.ts'

const allArgs = process.argv.slice(2)
const sep = allArgs.indexOf('--')
const argv = sep >= 0 ? allArgs.slice(0, sep) : allArgs
const extra = sep >= 0 ? allArgs.slice(sep + 1) : []

const flag = (...names: string[]) => names.some((n) => argv.includes(n))
const watch = flag('--watch', '-w')
const dev = watch || flag('--dev')
const full = flag('--full')
const libSrc = flag('--lib-src')
const libJar = flag('--lib-jar')

const rawName = argv.find((a) => !a.startsWith('-'))
if (!rawName) {
	console.error(
		'usage: bun scripts/sketch.ts <sketches/path | path/from/sketches> [--dev | --watch|-w] [--full] [--lib-src] [-- <scala-cli args>]',
	)
	process.exit(1)
}

// Accept both forms so bash path completion works from the project root:
//   bun run sketch sketches/geometry/voronoi  (tab-completed)
//   bun run sketch geometry/voronoi           (typed directly)
// Strip an optional leading "sketches/" and any trailing slash from tab completion.
const name = normalize(rawName)
	.replace(/^sketches[\/\\]/, '')
	.replace(/[\/\\]$/, '')

const sketchDir = join('sketches', name)
if (!existsSync(sketchDir)) {
	console.error(`sketch not found: ${sketchDir}`)
	process.exit(1)
}

let jar: string | undefined
if (dev ? !libSrc : libJar) {
	const lib = await ensureLibJar(extra)
	if (!lib.ok) process.exit(1)
	jar = lib.jar
}

const args = () =>
	dev
		? devPackageArgs(sketchDir, { watch, full, libSrc, jar, extra })
		: sketchPackageArgs(sketchDir, { jar, extra })

// stdin is piped in watch mode: scala-cli's watch stops reacting once its
// stdin hits EOF (background runs), and the user's Enter is forwarded.
const spawn = () =>
	Bun.spawn(['scala-cli', ...args()], {
		stdout: 'pipe',
		stderr: 'pipe',
		stdin: watch ? 'pipe' : 'inherit',
	})

let proc = spawn()

if (watch) {
	process.stdin.on('data', (data) => {
		const stdin = proc.stdin as FileSink
		stdin.write(data)
		stdin.flush()
	})
}

const ansi = /\x1b\[[0-9;]*m/g

// Initial fallback: covers the cached one-off case where scala-cli
// skips the "Compiling project" line and jumps straight to "Wrote …".
// Watch-mode rebuilds always print "Compiling project", which resets the
// clock to the real start of work, so the idle wait between rebuilds is
// not counted.
let startTime: number | undefined = performance.now()

const onWrote = () => {
	if (dev) finishDevBuild(sketchDir)
}

const annotate = (line: string): string => {
	const plain = line.replace(ansi, '')
	if (plain.startsWith('Compiling project')) {
		startTime = performance.now()
		return line
	}
	if (plain.startsWith('Wrote ')) {
		onWrote()
		// The dev lane's "Wrote" names an arbitrary class module; say where it went.
		const shown = dev ? `Wrote ${join('dev-out', name)}/` : line
		if (startTime === undefined) return shown
		const ms = performance.now() - startTime
		startTime = undefined
		return `${shown} [${formatMs(ms)}]`
	}
	if (dev && plain.startsWith('  node ./')) return ''
	if (
		(plain.startsWith('Error compiling') ||
			plain.startsWith('Compilation failed')) &&
		startTime !== undefined
	) {
		const ms = performance.now() - startTime
		startTime = undefined
		return `${line} [failed after ${formatMs(ms)}]`
	}
	return line
}

const pipe = async (
	stream: ReadableStream<Uint8Array>,
	out: NodeJS.WriteStream,
) => {
	const reader = stream.getReader()
	const decoder = new TextDecoder()
	let buffer = ''
	while (true) {
		const { done, value } = await reader.read()
		if (done) break
		buffer += decoder.decode(value, { stream: true })
		let idx: number
		while ((idx = buffer.indexOf('\n')) !== -1) {
			const line = annotate(buffer.slice(0, idx))
			buffer = buffer.slice(idx + 1)
			if (line !== '') out.write(line + '\n')
		}
	}
	if (buffer.length > 0) out.write(annotate(buffer))
}

// ---- trivalibs edits during a watch ----
// scala-cli does not watch a `--jar`. The script builds the jar for the new
// key and restarts scala-cli on its path (a re-run on the same path keeps
// stale inlined library code, see `libJarFor`). bloop stays warm.

let restarting = false
let stopping = false

const restart = (newJar: string) => {
	jar = newJar
	restarting = true
	console.log('trivalibs jar changed, restarting the watch')
	proc.kill('SIGINT')
}

if (watch && !libSrc) {
	let building = false
	let pending = false
	let debounce: ReturnType<typeof setTimeout> | undefined

	const rebuild = async () => {
		if (building) {
			pending = true
			return
		}
		building = true
		const lib = await ensureLibJar(extra)
		building = false
		if (pending) {
			pending = false
			return rebuild()
		}
		if (lib.ok && lib.jar === jar) {
			console.log('trivalibs/src saved, content unchanged: jar up to date')
		}
		if (lib.ok && lib.jar !== jar && !stopping) restart(lib.jar)
	}

	watchFs('trivalibs/src', { recursive: true }, (_event, file) => {
		if (!file?.endsWith('.scala')) return
		clearTimeout(debounce)
		debounce = setTimeout(rebuild, 300)
	})
}

// ---- exit ----

const exitNote = () => {
	if (!dev || !releaseStale(sketchDir)) return
	console.log(
		`\n${join(sketchDir, 'main.js')} was not rebuilt (dev lane). Release build: bun run sketch ${name}`,
	)
}

// Ctrl+C reaches scala-cli too; stay alive until it is gone, then report.
const stop = (signal: NodeJS.Signals) => {
	stopping = true
	proc.kill(signal)
}
process.on('SIGINT', () => stop('SIGINT'))
process.on('SIGTERM', () => stop('SIGTERM'))

let code: number
while (true) {
	await Promise.all([
		pipe(proc.stdout, process.stdout),
		pipe(proc.stderr, process.stderr),
	])
	code = await proc.exited
	if (!restarting || stopping) break
	restarting = false
	startTime = performance.now()
	proc = spawn()
}
exitNote()
process.exit(watch ? 0 : code)
