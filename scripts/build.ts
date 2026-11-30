// Shared sketch-compiling configuration. scripts/sketch.ts (single sketch),
// scripts/sketches.ts (all sketches) and the offline renderers build through
// this so the scala-cli inputs/flags stay identical.
//
// Each sketch builds in isolation: only its own dir + the shared src +
// trivalibs + project.scala contribute to its bundle — never a bare ".", which
// would pull in unrelated sources.
//
// trivalibs comes from one prebuilt library jar for every lane, named by a
// content key of its sources (`ensureLibJar`). Compiled once per library
// state instead of once per sketch project, and the same compiled library in
// dev and release. `--lib-src` in the scripts compiles it from source instead.
// The one rule to keep: **never rewrite a jar in place**, see `libJarFor`.
//
// Two lanes (documents/sketch-dev-build-plan.md):
// - release: `full` link, `fewestmodules` (both from project.scala), writes the
//   committed `sketches/<path>/main.js`.
// - dev: `dev` link, one module per class, writes the git-ignored
//   `dev-out/<path>/`. Served by the Vite plugin in vite.config.ts in place of
//   the committed main.js.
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

export type PackageOpts = {
	/** The trivalibs jar (`ensureLibJar().jar`); `undefined` = `trivalibs/src`. */
	jar?: string
	watch?: boolean
	/** Passed through to scala-cli, e.g. `--bloop-daemon-dir …`. */
	extra?: string[]
}

const packageArgs = (
	inputs: string[],
	out: string,
	opts: PackageOpts & { link?: string[] },
) => [
	'--power',
	'package',
	...inputs,
	'src',
	...(opts.jar ? [] : ['trivalibs/src']),
	'project.scala',
	...(opts.jar ? ['--jar', opts.jar] : []),
	'--js',
	...(opts.link ?? []),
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

/** Dev lane: `dev-out/<path>/main.js` + one module per class. */
export const devPackageArgs = (
	sketchDir: string,
	/** `full`: `full` link instead of `dev` (still one module per class). */
	opts: PackageOpts & { full?: boolean } = {},
): string[] =>
	packageArgs(sketchInputs(sketchDir), devOutDir(sketchDir), {
		...opts,
		link: [...(opts.full ? [] : ['--js-mode', 'dev']), ...devSplitArgs],
	})

/** The whole sketch dir, `*.node.scala` included, bundled to `out`. */
export const nodePackageArgs = (
	sketchDir: string,
	out: string,
	opts: PackageOpts = {},
): string[] => packageArgs([sketchDir], out, opts)

// ---- dev output ----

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
 * The jar for a key. Named by key, never rewritten in place: zinc does not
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
 * prints it. Not covered: the scala-cli version; delete `dev-out/.lib` after
 * upgrading it.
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

/** Per process, so two scripts building at once do not share a file. */
const libJarTemp = join(libJarDir, `.building-${process.pid}.jar`)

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

/**
 * Delete every key-named jar except `keep`. Another running watch may still
 * use one; its own trivalibs watcher moves it to the new jar.
 */
const pruneLibJars = (keep: string) => {
	for (const file of readdirSync(libJarDir)) {
		const path = join(libJarDir, file)
		if (/^trivalibs-[0-9a-f]+\.jar$/.test(file) && path !== keep) rmSync(path)
	}
}

/**
 * The jar for the current sources (`jar`): kept if it exists, else copied
 * from the cache, else built. `changed` says whether it is a new one. Both go
 * to a temporary path first and get the key's name by rename; a build only
 * gets it if the sources did not change meanwhile, otherwise it builds again.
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
		copyFileSync(cached, libJarTemp)
		console.log(`trivalibs jar from ${cached}`)
	} else {
		while (true) {
			if (!(await buildLibJar(libJarTemp, extra))) {
				return { ok: false, changed: false, jar }
			}
			const after = libKey()
			if (after === key) break
			key = after
			jar = libJarFor(key)
		}
	}
	renameSync(libJarTemp, jar)
	pruneLibJars(jar)
	return { ok: true, changed: true, jar }
}

/**
 * The library input for a script run: the jar, or `undefined` for
 * `trivalibs/src` when `libSrc`. Exits on a failed jar build.
 */
export const libInput = async (
	libSrc: boolean,
	extra: string[] = [],
): Promise<string | undefined> => {
	if (libSrc) return undefined
	const lib = await ensureLibJar(extra)
	if (!lib.ok) process.exit(1)
	return lib.jar
}
