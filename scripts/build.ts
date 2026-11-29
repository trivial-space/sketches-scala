// Shared sketch-compiling configuration. scripts/sketch.ts (single sketch) and
// scripts/sketches.ts (all sketches) build through this so the scala-cli
// inputs/flags stay identical.
//
// Each sketch builds in isolation: only its own dir + the shared src + the
// trivalibs submodule src + project.scala contribute to its bundle — never a
// bare ".", which would pull in unrelated sources.
//
// Two lanes (documents/sketch-dev-build-plan.md):
// - release: `full` link, `fewestmodules`, trivalibs from source, writes the
//   committed `sketches/<path>/main.js`. Settings come from project.scala.
// - dev: `dev` link, one module per class, trivalibs from a prebuilt library
//   jar, writes the git-ignored `dev-out/<path>/`. Served by the Vite plugin in
//   vite.config.ts in place of the committed main.js.
//
// `*.node.scala` files are offline renderers (driven by a sibling `*.ts` script
// via node-webgpu) and stay out of the browser bundle; see `nodePackageArgs`.

import {
	copyFileSync,
	existsSync,
	mkdirSync,
	readdirSync,
	readFileSync,
	renameSync,
	rmSync,
	statSync,
	writeFileSync,
} from 'node:fs'
import { homedir } from 'node:os'
import { join, relative } from 'node:path'

/**
 * Module split of the dev lane — the one place to change it.
 *
 * `smallestmodules`: one file per class (~290 for a room), so every class that
 * contributes to a sketch can be read and attributed on its own.
 *
 * Alternative with the same link time and ~9 files, sketch and sketchlib
 * classes split out, everything else grouped:
 *   ['--js-module-split-style', 'smallmodulesfor',
 *    '--js-small-module-for-package', 'sketches',
 *    '--js-small-module-for-package', 'sketchlib']
 */
export const devSplitArgs = ['--js-module-split-style', 'smallestmodules']

export const devOutRoot = 'dev-out'
const libJarDir = join(devOutRoot, '.lib')
const libSources = ['trivalibs/src', 'project.scala']

const isNodeOnly = (file: string) => file.endsWith('.node.scala')

const sketchInputs = (sketchDir: string): string[] => {
	const files = readdirSync(sketchDir, { recursive: true }) as string[]
	if (!files.some(isNodeOnly)) return [sketchDir]
	return files
		.filter((f) => f.endsWith('.scala') && !isNodeOnly(f))
		.map((f) => join(sketchDir, f))
}

type PackageOpts = {
	watch?: boolean
	/** trivalibs as this jar instead of `trivalibs/src` (`ensureLibJar().jar`). */
	jar?: string
	extra?: string[]
}

const packageArgs = (
	inputs: string[],
	out: string,
	opts: PackageOpts = {},
) => [
	'--power',
	'package',
	...inputs,
	'src',
	...(opts.jar ? [] : ['trivalibs/src']),
	'project.scala',
	...(opts.jar ? ['--jar', opts.jar] : []),
	'--js',
	'-o',
	out,
	'-f',
	...(opts.watch ? ['-w'] : []),
	...(opts.extra ?? []),
]

/** Release lane: `sketches/<path>/main.js`, as committed and deployed. */
export const sketchPackageArgs = (
	sketchDir: string,
	opts: PackageOpts = {},
): string[] =>
	packageArgs(sketchInputs(sketchDir), join(sketchDir, 'main.js'), opts)

/** The whole sketch dir, `*.node.scala` included, bundled to `out`. */
export const nodePackageArgs = (sketchDir: string, out: string): string[] =>
	packageArgs([sketchDir], out)

export type DevOpts = {
	watch?: boolean
	/** `full` link instead of `dev` (still one module per class). */
	full?: boolean
	/** trivalibs as source input instead of the jar. */
	libSrc?: boolean
	/** The trivalibs jar (`ensureLibJar().jar`); required unless `libSrc`. */
	jar?: string
	/** Passed through to scala-cli, e.g. `--bloop-daemon-dir …`. */
	extra?: string[]
}

export const devOutDir = (sketchDir: string) =>
	join(devOutRoot, relative('sketches', sketchDir))

/** Written after every successful dev build; the Vite plugin reloads on it. */
export const devStamp = (sketchDir: string) =>
	join(devOutDir(sketchDir), '.built')

export const touchDevStamp = (sketchDir: string) => {
	mkdirSync(devOutDir(sketchDir), { recursive: true })
	writeFileSync(devStamp(sketchDir), `${Date.now()}\n`)
}

const moduleImport = /\b(?:from|import)\s*\(?\s*"\.\/([^"]+\.js)"/g

/**
 * The linker rewrites changed modules but never deletes ones that dropped
 * out (a removed class, a switch between `dev` and `--full`). Remove every
 * module `main.js` no longer reaches, so the dir is exactly what runs.
 */
export const pruneDevOut = (sketchDir: string) => {
	const dir = devOutDir(sketchDir)
	const reached = new Set<string>()
	const queue = ['main.js']
	while (queue.length > 0) {
		const file = queue.pop()!
		if (reached.has(file)) continue
		reached.add(file)
		const code = readFileSync(join(dir, file), 'utf8')
		for (const m of code.matchAll(moduleImport)) queue.push(m[1])
	}
	for (const file of readdirSync(dir)) {
		const module = file.endsWith('.js.map') ? file.slice(0, -4) : file
		if (module.endsWith('.js') && !reached.has(module)) {
			rmSync(join(dir, file))
		}
	}
}

/** After a successful dev build: prune, then stamp (the stamp reloads). */
export const finishDevBuild = (sketchDir: string) => {
	pruneDevOut(sketchDir)
	touchDevStamp(sketchDir)
}

/** Dev lane: `dev-out/<path>/main.js` + one module per class. */
export const devPackageArgs = (
	sketchDir: string,
	opts: DevOpts = {},
): string[] => [
	'--power',
	'package',
	...sketchInputs(sketchDir),
	'src',
	...(opts.libSrc ? ['trivalibs/src'] : []),
	'project.scala',
	...(opts.libSrc ? [] : ['--jar', opts.jar ?? libJarFor(libKey())]),
	'--js',
	...(opts.full ? [] : ['--js-mode', 'dev']),
	...devSplitArgs,
	'-o',
	devOutDir(sketchDir),
	'-f',
	...(opts.watch ? ['-w'] : []),
	...(opts.extra ?? []),
]

// ---- staleness ----

/** Newest mtime (ms) of the given files / dirs (recursive); 0 if none. */
export const newestMtime = (
	paths: string[],
	include: (file: string) => boolean = () => true,
): number => {
	let newest = 0
	const visit = (path: string) => {
		const stat = statSync(path, { throwIfNoEntry: false })
		if (!stat) return
		if (stat.isDirectory()) {
			for (const entry of readdirSync(path)) visit(join(path, entry))
		} else if (include(path) && stat.mtimeMs > newest) {
			newest = stat.mtimeMs
		}
	}
	for (const p of paths) visit(p)
	return newest
}

const mtime = (file: string) =>
	statSync(file, { throwIfNoEntry: false })?.mtimeMs ?? 0

const isScala = (file: string) => file.endsWith('.scala')

/** Sources newer than the committed `main.js` (or no `main.js` yet). */
export const releaseStale = (sketchDir: string): boolean =>
	newestMtime(
		[sketchDir, 'src', ...libSources],
		(f) => isScala(f) && !isNodeOnly(f),
	) > mtime(join(sketchDir, 'main.js'))

// ---- trivalibs library jar ----

/**
 * The jar for a key. Named by key, not overwritten in place: zinc does not
 * recompile a sketch when a jar's content changes under the same path if the
 * change sits in a `private inline` helper (private members are not in the API
 * it compares), so the sketch would keep the old inlined code. A new path is a
 * new classpath entry, which zinc does recompile against.
 */
export const libJarFor = (key: string) =>
	join(libJarDir, `trivalibs-${key}.jar`)

/** Prebuilt jars by key, e.g. filled by a cloud setup script. Lookup only. */
export const libJarCache = (key: string) =>
	join(homedir(), '.cache', 'sketches', `trivalibs-${key}.jar`)

/**
 * Content key of the jar's sources: paths + contents of every `.scala` file
 * under `trivalibs/src`, plus `project.scala`. Unlike mtimes it survives
 * checkouts, branch switches and fresh clones. `bun scripts/lib-key.ts`
 * prints it.
 */
export const libKey = (): string => {
	const files = ['project.scala']
	for (const f of readdirSync('trivalibs/src', {
		recursive: true,
	}) as string[]) {
		if (isScala(f)) files.push(join('trivalibs/src', f))
	}
	files.sort()
	const hash = new Bun.CryptoHasher('sha256')
	for (const f of files) {
		hash.update(f)
		hash.update('\0')
		hash.update(readFileSync(f))
		hash.update('\0')
	}
	return hash.digest('hex').slice(0, 16)
}

const libJarBuilding = join(libJarDir, 'trivalibs-building.jar')

export const libJarArgs = (out: string, extra: string[] = []): string[] => [
	'--power',
	'package',
	'--library',
	...libSources,
	'-o',
	out,
	'-f',
	...extra,
]

export const formatMs = (ms: number) =>
	ms < 1000 ? `${ms.toFixed(0)}ms` : `${(ms / 1000).toFixed(2)}s`

/** Build the jar to `out`; scala-cli only writes it on success. */
const buildLibJar = async (
	out: string,
	extra: string[] = [],
): Promise<boolean> => {
	console.log('Building trivalibs jar…')
	const start = performance.now()
	const proc = Bun.spawn(['scala-cli', ...libJarArgs(out, extra)], {
		stdout: 'inherit',
		stderr: 'inherit',
		stdin: 'ignore',
	})
	const ok = (await proc.exited) === 0
	const ms = formatMs(performance.now() - start)
	if (ok) console.log(`trivalibs jar built [${ms}]`)
	else console.error(`trivalibs jar failed after ${ms}`)
	return ok
}

/** Delete every key-named jar except `keep`. */
const pruneLibJars = (keep: string) => {
	for (const file of readdirSync(libJarDir)) {
		const path = join(libJarDir, file)
		if (/^trivalibs-[0-9a-f]+\.jar$/.test(file) && path !== keep) rmSync(path)
	}
}

/**
 * The jar for the current sources (`jar`): kept if it exists, else copied
 * from the cache, else built. `changed` says whether it is a new one. A build
 * goes to a temporary path and only gets the key's name if the sources did
 * not change meanwhile; otherwise it builds again.
 */
export const ensureLibJar = async (
	extra: string[] = [],
): Promise<{ ok: boolean; changed: boolean; jar: string }> => {
	mkdirSync(libJarDir, { recursive: true })
	let key = libKey()
	let jar = libJarFor(key)
	if (existsSync(jar)) return { ok: true, changed: false, jar }
	const cached = libJarCache(key)
	if (existsSync(cached)) {
		copyFileSync(cached, jar)
		console.log(`trivalibs jar from ${cached}`)
	} else {
		while (true) {
			if (!(await buildLibJar(libJarBuilding, extra))) {
				return { ok: false, changed: false, jar }
			}
			const after = libKey()
			if (after === key) break
			key = after
			jar = libJarFor(key)
		}
		renameSync(libJarBuilding, jar)
	}
	pruneLibJars(jar)
	return { ok: true, changed: true, jar }
}
