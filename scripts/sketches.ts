#!/usr/bin/env bun
// Build every sketch, each in isolation (only its own dir + shared src +
// trivalibs/src contribute to its bundle). Walks sketches/ for any directory
// holding a .scala file and compiles them one by one.
// Usage: bun scripts/sketches.ts [path/from/sketches] [--continue|-k] [--stale] [--dev [--full] [--lib-src]] [-- <scala-cli args>]
//   optional path scopes the walk to a subtree (e.g. "rooms")
//   --continue / -k keeps going after a failure instead of stopping
//   --stale only rebuilds sketches whose sources (own dir, src/, trivalibs/src,
//     project.scala) are newer than their main.js — what dev-lane sessions
//     (sketch:watch, sketch:dev) leave behind (release lane only)
//   --dev builds the dev lane (dev-out/<path>/) instead of main.js, against
//     one trivalibs jar; --full / --lib-src as in scripts/sketch.ts

import { existsSync, readdirSync } from 'node:fs'
import { join, normalize, relative } from 'node:path'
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
const keepGoing = argv.includes('--continue') || argv.includes('-k')
const dev = argv.includes('--dev')
const full = argv.includes('--full')
const libSrc = argv.includes('--lib-src')
const libJar = argv.includes('--lib-jar')
const staleOnly = argv.includes('--stale')
if (dev && staleOnly) {
	console.error('--stale is for the release lane; drop it or --dev')
	process.exit(1)
}
const rawRoot = argv.find((a) => !a.startsWith('-'))

const root = rawRoot
	? join(
			'sketches',
			normalize(rawRoot)
				.replace(/^sketches[\/\\]/, '')
				.replace(/[\/\\]$/, ''),
		)
	: 'sketches'
if (!existsSync(root)) {
	console.error(`path not found: ${root}`)
	process.exit(1)
}

// A sketch dir is the first directory (descending from the root) that holds
// .scala code — that's the sketch root (its entry point / index.html). A sketch may
// have multiple .scala files and nested subfolders of helpers, so once a dir
// has .scala we take it and stop descending; deeper folders belong to that
// sketch, they are not separate sketches.
const findSketchDirs = (dir: string, acc: string[] = []): string[] => {
	const entries = readdirSync(dir, { withFileTypes: true })
	if (entries.some((e) => e.isFile() && e.name.endsWith('.scala'))) {
		acc.push(dir)
		return acc
	}
	for (const e of entries) {
		if (e.isDirectory()) findSketchDirs(join(dir, e.name), acc)
	}
	return acc
}

const allDirs = findSketchDirs(root).sort()
if (allDirs.length === 0) {
	console.error(`no sketches found under ${root}`)
	process.exit(1)
}
const sketchDirs = staleOnly ? allDirs.filter(releaseStale) : allDirs
if (sketchDirs.length === 0) {
	console.log(`All ${allDirs.length} sketches up to date.`)
	process.exit(0)
}

let jar: string | undefined
if (dev ? !libSrc : libJar) {
	const lib = await ensureLibJar(extra)
	if (!lib.ok) process.exit(1)
	jar = lib.jar
}

const build = async (sketchDir: string): Promise<boolean> => {
	const start = performance.now()
	const args = dev
		? devPackageArgs(sketchDir, { full, libSrc, jar, extra })
		: sketchPackageArgs(sketchDir, { jar, extra })
	const proc = Bun.spawn(['scala-cli', ...args], {
		stdout: 'inherit',
		stderr: 'inherit',
		stdin: 'inherit',
	})
	const code = await proc.exited
	if (code === 0 && dev) finishDevBuild(sketchDir)
	const ms = formatMs(performance.now() - start)
	const name = relative('sketches', sketchDir)
	if (code === 0) console.log(`✓ ${name} [${ms}]`)
	else console.error(`✗ ${name} [failed after ${ms}]`)
	return code === 0
}

const lane = dev ? 'dev lane → dev-out/' : 'release lane → main.js'
console.log(`Building ${sketchDirs.length} sketches (${lane})…\n`)

const built: string[] = []
const failed: string[] = []
for (const dir of sketchDirs) {
	const name = relative('sketches', dir)
	if (await build(dir)) {
		built.push(name)
	} else {
		failed.push(name)
		if (!keepGoing) break
	}
}

console.log('')
if (dev && built.length > 0) {
	console.log('Open in the dev server:')
	for (const name of built) console.log(`  http://localhost:3000/${name}/`)
	console.log('')
}
if (failed.length === 0) {
	console.log(`All ${sketchDirs.length} sketches built.`)
	process.exit(0)
} else {
	console.error(`${failed.length} failed: ${failed.join(', ')}`)
	process.exit(1)
}
