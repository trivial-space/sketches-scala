import { readdirSync, statSync } from 'node:fs'
import { basename, dirname, join, relative, resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'

const sketchesDir = resolve(import.meta.dirname, 'sketches')
const devOutDir = resolve(import.meta.dirname, 'dev-out')

// Walks `sketches/` recursively. Every directory containing an `index.html`
// is treated as a sketch and added as a build input. The root nav page is
// included under the "index" key.
const sketchInputs = () => {
  const inputs: Record<string, string> = {}
  const walk = (dir: string) => {
    const html = join(dir, 'index.html')
    try {
      if (statSync(html).isFile()) {
        const rel = relative(sketchesDir, dir)
        const key = rel === '' ? 'index' : rel.replaceAll('/', '_')
        inputs[key] = html
      }
    } catch {}
    for (const entry of readdirSync(dir)) {
      if (entry.startsWith('.') || entry === 'node_modules') continue
      const sub = join(dir, entry)
      if (statSync(sub).isDirectory()) walk(sub)
    }
  }
  walk(sketchesDir)
  return inputs
}

const mtime = (file: string) =>
  statSync(file, { throwIfNoEntry: false })?.mtimeMs ?? 0

/** Sketch path below `root` for a file in it, or undefined outside it. */
const sketchPathIn = (root: string, file: string) => {
  const rel = relative(root, dirname(file.split('?')[0]))
  return rel === '' || rel.startsWith('..') ? undefined : rel
}

// Dev-lane builds (`bun run sketch:watch` / `sketch:dev`) land in
// dev-out/<path>/, never in the committed main.js. In `vite` (not
// `vite build`) a sketch's `./main.js` import resolves to that build while its
// `.built` stamp is newer than the committed main.js; otherwise, or without a
// dev build, the committed file is served. Reloads follow the stamp, which
// scripts/sketch.ts writes after the linker is done, not the module writes.
// See documents/sketch-dev-build-plan.md §4.3.
const devSketchBuild = (): Plugin => ({
  name: 'dev-sketch-build',
  apply: 'serve',
  enforce: 'pre',
  resolveId(source, importer) {
    if (source !== './main.js' || !importer) return
    const sketch = sketchPathIn(sketchesDir, importer)
    if (!sketch) return
    const stamp = mtime(join(devOutDir, sketch, '.built'))
    if (stamp === 0 || stamp < mtime(join(sketchesDir, sketch, 'main.js')))
      return
    return join(devOutDir, sketch, 'main.js')
  },
  configureServer(server) {
    server.watcher.add(devOutDir)
  },
  hotUpdate({ file, server }) {
    if (this.environment.name !== 'client') return
    const inDevOut = file.startsWith(devOutDir + '/')
    const sketch = sketchPathIn(inDevOut ? devOutDir : sketchesDir, file)
    const trigger = inDevOut ? '.built' : 'main.js'
    if (!sketch || basename(file) !== trigger) return inDevOut ? [] : undefined
    const lane = inDevOut ? 'dev build' : 'main.js'
    server.config.logger.info(`${lane} → reload /${sketch}/`, {
      timestamp: true,
    })
    this.environment.moduleGraph.invalidateAll()
    this.environment.hot.send({
      type: 'full-reload',
      path: `/${sketch}/index.html`,
    })
    return []
  },
})

export default defineConfig({
  root: 'sketches',
  plugins: [devSketchBuild()],
  server: {
    port: 3000,
  },
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rolldownOptions: {
      input: sketchInputs(),
    },
  },
})
