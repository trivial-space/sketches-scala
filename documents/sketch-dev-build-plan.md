# Sketch dev build — a fast lane for live coding

**Status: phases 1–3 implemented 2026-11-28 (§5.1), except the GPU sweep of
phase 2 and the host timings of phase 3, which need the browser.** Follow-up to
the compile-time section of the ClojureScript port research (§2 "Where the 10
seconds go" in that repo's `documents/research/clojurescript-port-research.md`),
which left two experiments open: a prebuilt library artifact and
`smallestmodules` with the dev linker. Both were run for this plan (§2).

**Scope.** The target is one loop: a human or an agent edits a sketch while
`sketch:watch` runs and the sketch is open in the browser. Everything measured
and designed here serves the time from saving a file to seeing the new picture.
One-shot builds (`bun run sketch`, `bun run sketches`, the deployment) stay as
they are. The one secondary target is what a coding agent runs repeatedly in a
session (§6).

## Companion documents

- `trivalibs/documents/runtime-performance-plan.md` — the second block of work
  taken over from the same research (inline math ops, F32 buffers, lean output).
  It uses the per-class dev build from this plan as its inspection tool, which
  is why this plan goes first.
- [done/repo-reorg-plan.md](done/repo-reorg-plan.md) — how `scripts/sketch.ts`
  and the isolated per-sketch inputs came about.
- [cloud-dev-environment-plan.md](cloud-dev-environment-plan.md) — the dev lane
  in Claude Code cloud sessions; asks phase 1 for a content-keyed jar instead of
  the mtime check (its §3.5).

---

## 1. Context

Today there is one build lane. `scripts/build.ts` hands scala-cli the sketch
dir, `src`, `trivalibs/src` and `project.scala`; `project.scala` fixes
`jsMode full` + `fewestmodules`; the output is `sketches/<path>/main.js`, which
is committed. The same file serves three purposes:

1. **the dev artifact** — Vite serves it and reloads the page when it changes;
2. **the release artifact** — Cloudflare runs `vite build` over the committed
   files on every push, with no Scala toolchain;
3. **the build check** — "it compiled" for humans and agents.

Purposes 1 and 2 want opposite things. Release wants the optimized single
module. Dev wants the shortest path from save to reload and output that can be
read.

---

## 2. Measurements

`rooms/columns` (`Columns.scala` 1031 lines, `Pillars.scala` 195 lines) on a
scratch copy, Scala 3.9.0, Scala.js 1.22.0, scala-cli 1.18.0, i7-1165G7.
Sandboxed with a private bloop; each configuration ran in `package -w` and was
edited by a script. Times run from the file write to scala-cli's "Wrote" line,
split at its "Compiling" / "Compiled" lines. Medians of 7 edits after a warm-up
(a fresh bloop needs about 8 compiles before its JIT settles: the first edit
took 14 s, the eighth 2.5 s). Run-to-run noise is about ±0.3 s; single compiles
occasionally spike to 4–5 s.

### 2.1 Watch mode, one constant edited in `Columns.scala`

| Lib input      | Link mode | Split                       | Total | scalac | Link |
| -------------- | --------- | --------------------------- | ----: | -----: | ---: |
| source (today) | full      | fewest                      |  5.57 |   3.52 | 1.75 |
| source         | dev       | smallest                    |  4.36 |   2.88 | 1.25 |
| jar            | full      | fewest                      |  4.19 |   2.79 | 1.21 |
| jar            | dev       | fewest                      |  3.36 |   2.83 | 0.37 |
| jar            | dev       | smallest                    |  3.63 |   3.06 | 0.38 |
| jar            | dev       | smallest, linker on the JVM |  4.69 |   4.16 | 0.38 |

Unwarmed runs of the remaining variants (4 edits each): jar / dev /
`smallmodulesfor sketches` linked in 0.34–0.47 s, jar / full / smallest in
1.3–1.9 s.

### 2.2 The same edit in a small file

| Edited file                                    | Total | scalac | Link |
| ---------------------------------------------- | ----: | -----: | ---: |
| `Columns.scala` (1031 lines)                   |  3.63 |   3.06 | 0.38 |
| `Pillars.scala` (195 lines)                    |  0.74 |   0.30 | 0.26 |
| a 3-line tunables file read by `Columns.scala` |  0.58 |   0.17 | 0.26 |
| same tunables file, today's lane               |  2.32 |   0.26 | 1.81 |

(jar / dev / smallest unless noted.)

### 2.3 Re-running with nothing changed

Pressing Enter in the watch (no compile, link only): 1.1–1.2 s in `full`, 0.3 s
in `dev`.

### 2.4 One-shot builds

| Step                                                        |   Time |
| ----------------------------------------------------------- | -----: |
| cold `package`, everything from source                      | 41.6 s |
| `package --library` of `src` + `trivalibs/src` (warm bloop) | 11.5 s |
| first `package` of the sketch against that jar              |  3.9 s |
| edit + `package`, source inputs, full (warm)                |  4.5 s |
| edit + `package`, jar, full (warm)                          |  3.7 s |
| edit + `package`, jar, dev, freshly started bloop           | 22.9 s |
| edit + `package`, source, full, freshly started bloop       | 23.0 s |

### 2.5 Output

| Build                            | Files |    Size |
| -------------------------------- | ----: | ------: |
| full / fewest (`main.js`)        |     1 |  955 KB |
| dev / fewest                     |     1 | 1.73 MB |
| dev / smallest                   |   290 |  3.1 MB |
| dev / `smallmodulesfor sketches` |     9 |  2.1 MB |
| full / smallest                  |   290 |  2.2 MB |

`.scala-build/` holds one bloop project per sketch (33 dirs, 995 MB), because
the sketch dir is part of the input set. Each of them compiles all 30,000 lines
of `trivalibs/src` + `src` on its own.

The two "freshly started bloop" rows in §2.4 had their zinc state in place; the
23 s is bloop's start-up and cold JIT, which is what every sandboxed agent
command pays (§6). Building the trivalibs-only jar took 42 s on such a bloop.

### 2.6 Where scalac spends the time

One compile of the sketch and `src/` (17 files) with
`-Yprofile-enabled -Yprofile-trace`, on a bloop that was not warmed up, so the
absolute numbers are high and the shares are what counts.

| Phase, `Columns.scala` only      |    ms | Share |
| -------------------------------- | ----: | ----: |
| inlining                         | 4,163 |  68 % |
| typer                            |   968 |  16 % |
| erasure + transforms             |   530 |   9 % |
| backend (`genSJSIR`, `genBCode`) |   346 |   6 % |
| zinc API / dependency extraction |    90 |   1 % |

Inlining by entry point, all files (outermost `inline` call, inclusive):

| Call                           | Calls |    ms | ms per call |
| ------------------------------ | ----: | ----: | ----------: |
| `p.shade(…)`                   |     7 | 1,079 |         154 |
| `.bind(…)`                     |    21 |   523 |          25 |
| `p.layerShade(…)`              |    12 |   430 |          36 |
| `Arr(…)`                       |   154 |   445 |           3 |
| `bakeBlock` (`src/utils/bake`) |     2 |   311 |         155 |
| `binding.set(…)`               |    27 |   214 |           8 |
| `toBufferedGeometry`           |     4 |   105 |          26 |
| `p.binding[…]`                 |    21 |   103 |           5 |

Inside those, the time goes to trivalibs' recursive `inline` walks over
named-tuple schemas (`fieldNamesImpl` 336 expansions, `fieldBuiltinsImpl`,
`fieldWgslTypesImpl`, `checkFieldTypeImpl`, `bindGroupEntriesImpl`,
`setFields`). `Pillars.scala`, which has none of these calls, spends 29 ms in
inlining.

---

## 3. What the numbers say

1. **In the watch, scalac is the wait — not the linker.** The research measured
   one-shot `package` calls and found compile and link about equal. In watch
   mode scala-cli keeps the linker alive (`scalajsld --longRunning`), so the
   link is incremental: 1.2–1.7 s in `full`, 0.2–0.5 s in `dev`. What remains is
   2.5–3 s of scalac for one 1000-line shader-heavy file.
2. **scalac time follows the size of the edited file.** Zinc recompiles the
   changed file, and its dependents only when a signature changed. A constant in
   a 195-line file rebuilds in 0.74 s end to end; the same constant in
   `Columns.scala` takes 3.6 s. About 3 ms per line of shader-heavy code. **How
   a sketch is cut into files decides the loop time more than any build flag.**
3. **Two thirds of that scalac time is `inline` expansion of painter calls**
   (§2.6): `shade`, `layerShade`, `bind`. A file is slow to recompile in
   proportion to how many of those it holds, not to its line count. Typing the
   shader DSL itself is a sixth.
4. **The dev linker is 3–4× faster than `full` in the watch**, the opposite of
   the research's one-shot result. `full` re-runs its optimizer in a mode that
   costs over a second even when nothing changed (§2.3).
5. **The jar helps the link, not scalac.** With trivalibs and `src` as class
   directories the dev link takes 1.25 s; against a jar 0.38 s. The linker
   re-reads 870 IR files in the first case and one unchanged archive in the
   second. scalac time for the sketch file is the same either way.
6. **The jar helps every first build.** A sketch that was never built, or whose
   bloop project is stale after a trivalibs change, compiles 30,000 library
   lines before its own (41 s). Against a jar that is 4 s. The first
   `sketch:watch` of a session pays this, and so does every switch to another
   sketch after a library change.
7. **`smallestmodules` does not make the link faster** than `fewestmodules` in
   dev (0.37–0.38 s both). Its value is the output: one file per class, readable
   and attributable, and only changed files are rewritten. Running the linker on
   the JVM instead of as a native image changes nothing either.
8. **Floor.** File watcher 0.15–0.25 s + scalac + 0.3 s link, then Vite's reload
   and the sketch's own setup. For a small file that is 0.6–0.75 s to "Wrote",
   against 5.6 s for an edit in the main file today.

---

## 4. Design

### 4.1 Two lanes

|               | Release lane (unchanged)                    | Dev lane (new)                                                    |
| ------------- | ------------------------------------------- | ----------------------------------------------------------------- |
| command       | `bun run sketch <path>`, `bun run sketches` | `bun run sketch:watch <path>`                                     |
| link          | `full`, `fewestmodules`                     | `dev`, `smallestmodules`                                          |
| library input | `trivalibs/src` as source                   | `dev-out/.lib/trivalibs.jar`; `src/` stays source                 |
| output        | `sketches/<path>/main.js`, committed        | `dev-out/<path>/` (`main.js` + one module per class), git-ignored |
| consumer      | `vite build` → `dist/` → Cloudflare         | `vite` dev server                                                 |

`project.scala` stays the single configuration and keeps the release settings,
so the IDE, tests and release builds are untouched. The dev lane overrides on
the command line: `--js-mode dev --js-module-split-style smallestmodules`.

`sketch:watch` changes meaning: it no longer writes `main.js`. That is the one
behavior change of this plan (§4.5).

### 4.2 The trivalibs jar

```bash
scala-cli --power package --library trivalibs/src project.scala \
  -o dev-out/.lib/trivalibs.jar -f
```

A Scala.js library jar: `.sjsir` + `.tasty`, no linking. The sketch build then
takes `<sketch dir> src project.scala --jar dev-out/.lib/trivalibs.jar`.

- **Only trivalibs goes in the jar.** `src/` (3,700 lines) changes together with
  the sketches that use it — room utilities are edited in the same session as
  the room — so it stays a source input and keeps zinc's file-level
  incrementality. trivalibs (27,000 lines) is stable within most sessions. This
  split was built and linked once for this plan; the timings in §2 used a jar of
  both.
- **Staleness.** `scripts/build.ts` gets `ensureLibJar()`: rebuild when any file
  under `trivalibs/src` or `project.scala` is newer than the jar. Called at
  watch start (about 11 s on a warm bloop when stale, nothing otherwise).
  Implemented with a content key instead of mtimes (§5.1).
- **trivalibs edited during a watch.** The watch script also watches
  `trivalibs/src` and rebuilds the jar on change. Whether scala-cli's own
  watcher picks up a replaced `--jar` or the child has to be restarted is a
  phase 1 question.
- **`--lib-src`** switches the dev lane back to source inputs, for sessions that
  are mostly library work: one zinc project across library and sketch recompiles
  a library edit faster than repackaging, at the price of the slower link
  (finding 5).
- One jar serves every sketch, where today each sketch's bloop project compiles
  the library again.

### 4.3 Serving the dev build

`index.html` keeps importing `./main.js`; nothing in a sketch directory changes.
A Vite plugin, active in `serve` only, redirects that import:

```ts
const devSketchBuild = (): Plugin => ({
  name: 'dev-sketch-build',
  apply: 'serve',
  enforce: 'pre',
  resolveId(source, importer) {
    if (source !== './main.js' || !importer) return
    const rel = relative(sketchesDir, dirname(importer.split('?')[0]))
    if (rel.startsWith('..')) return
    const dev = join(devOutDir, rel, 'main.js')
    return existsSync(dev) ? dev : undefined
  },
})
```

Verified on a scratch copy: the page's inline module resolves to
`/@fs/…/dev-out/rooms/columns/main.js`, and that module's 289 siblings load from
the same directory. A sketch without a dev build falls through to its committed
`main.js`, so the nav page keeps working for everything.

Two rules on top:

- **Newest wins.** If `sketches/<path>/main.js` is newer than the dev build (an
  agent or the user ran `bun run sketch`), serve the committed file. Otherwise a
  stale dev build would hide a fresh release build.
- **Reload on a stamp, not on file writes.** The linker rewrites several module
  files per build; a reload triggered by the first write can load a half-written
  set. The watch script already parses scala-cli's "Wrote" line
  (`scripts/sketch.ts`, `annotate`); it touches `dev-out/<path>/.built` there.
  The plugin ignores other changes under `dev-out/` and sends `full-reload` when
  a stamp changes.

The page still reloads in full. That is deliberate (`devPreserve`, trivalibs
`dev.scala`): the painter cannot tear down GPU resources, so module-level HMR is
not on the table here.

### 4.4 Dev-linker compatibility

The dev linker checks `asInstanceOf` at runtime where `full` erases it;
`trivalibs/CLAUDE.md` calls dev a diagnostics-only mode for that reason
(`Double` cast to `Float` throws). trivalibs and `src/` hold 258 casts, most of
them harmless narrowing. Whether today's sketches run under dev was **not
tested** here — it needs a GPU.

- Phase 2 runs every sketch in the dev lane and collects what throws. Fixes go
  to trivalibs (its plan, phase 1) or `src/`.
- Until that is clean, `sketch:watch --full` keeps `full` + `smallestmodules`:
  readable per-class output, link 1.3–1.9 s instead of 0.3 s.
- Not available as a shortcut: scala-cli exposes no flag for unchecked casts in
  dev mode.

### 4.5 `main.js` and deployment

The deployment needs committed `main.js` files and no Scala toolchain. That
stays. What changes is that a watch session leaves `main.js` behind.

The alternative raised with this plan — a `dist/` folder that receives all
public artifacts and is the deployment target, with sources and build output
fully separated — amounts to one of two things:

- **`dist/` built on Cloudflare**: needs a JVM and scala-cli in the deployment
  build and compiles 23 sketches per push. Changes a one-shot path that works.
- **`dist/` committed**: the same contract as today (compiled output in git),
  with every artifact moved and Vite's bundling of `main.js` bypassed or
  repeated locally.

Neither shortens the dev loop, so this plan keeps `main.js` beside its source
and treats the move as a separate decision (§8). What the dev lane needs is only
that stale `main.js` files do not get committed unnoticed:

- on exit, `sketch:watch` prints that `main.js` was not rebuilt and the command
  that does it;
- `bun run sketches --stale` rebuilds every sketch whose sources (its dir,
  `src/`, `trivalibs/src`) are newer than its `main.js`. After a trivalibs
  change that is all of them, which is already today's practice.

### 4.6 Cutting sketches for the loop

Findings 2 and 3 are a convention, not a build feature:

- **Tunables live in their own small file.** A constant edited there recompiles
  that file alone, as long as its type does not change: 0.58 s in the dev lane
  (§2.2). Not `inline val` and not `final val`: those are folded into their
  users, which then recompile too.
- **Painter setup is the expensive code to recompile** (`p.shade`,
  `p.layerShade`, `.bind`: §2.6). A file holding seven shades costs seconds
  whichever line changed. Shader bodies as functions in one file, the
  `p.shade(…)` / `.bind(…)` wiring in another, scene and geometry code in a
  third: an edit then pays only for its own kind.
- `rooms/columns` already separates `Pillars.scala`; the room templates
  (1,300–1,650 lines in one file) are the slowest sketches to tune today.
- This fits the existing rules: a second file of the same sketch is still
  sketch-local code (`CLAUDE.md`, "Comments in sketches").

It becomes a `CLAUDE.md` guideline and a `write-sketch` skill note once phase 3
has confirmed the numbers on the host. Existing sketches are split only when
someone works on them.

---

## 5. Phases

### Phase 1 — dev lane in the scripts

- `scripts/build.ts`: `ensureLibJar()`, `devPackageArgs(sketchDir)`; release
  args unchanged.
- `scripts/sketch.ts`: `--watch` uses the dev lane, touches the stamp, prints
  the exit note; flags `--full`, `--lib-src`.
- `.gitignore`: `dev-out`.
- Resolve: does `package -w` notice a replaced `--jar` (§4.2)?
- Exit: `bun run sketch:watch rooms/columns` writes `dev-out/rooms/columns/`;
  `main.js` is untouched; an edit in `trivalibs/src` ends in a rebuilt sketch.

### Phase 2 — Vite plugin and dev-linker sweep

- `vite.config.ts`: the plugin of §4.3 with both rules.
- Open every sketch in the dev lane; fix or list what throws under checked casts
  (§4.4).
- Exit: all sketches run from `dev-out/`; a save reloads the page once, after
  the build.

### Phase 3 — measure on the host and settle defaults

- Repeat §2.1–2.2 on the host with the long-lived bloop, plus what the sandbox
  could not time: Vite's reload and the sketch's own setup, from save to first
  frame.
- Decide `smallestmodules` vs. `smallmodulesfor sketches sketchlib` as the dev
  default (290 requests per reload vs. 9; same link time).
- Look at bloop's JVM (`--bloop-java-opt`) only if single compiles keep spiking
  on the host: the profiled compile ran next to a 3.9 s concurrent ZGC cycle on
  a 790 MB heap.
- Exit: a table here; defaults fixed; `CLAUDE.md` / `README.md` build sections
  updated, including the file-split guideline (§4.6).

### 5.1 Implementation notes (phases 1–3)

What was built, and where it differs from §4:

- **Scripts.** `scripts/build.ts`: `devPackageArgs`, `ensureLibJar`,
  `devSplitArgs` (§8.3), `releaseStale`. `scripts/sketch.ts`: `--dev` (one-shot,
  `bun run sketch:dev`), `--watch`, `--full`, `--lib-src`; anything after `--`
  goes to scala-cli (sandboxed agents pass `--bloop-daemon-dir` there).
  `scripts/sketches.ts --stale`. `.gitignore`: `dev-out`.
- **Replaced `--jar` (the §4.2 question):** `package -w` does not notice it. It
  does pick the new jar up on a re-run, so the watch script rebuilds the jar and
  presses Enter in the watch (scala-cli's stdin is piped and the user's
  keystrokes forwarded). No restart; the linker stays warm. Verified: a string
  changed in `painter.scala` showed up in `dev-out/rooms/columns/` with no
  sketch edit.
- **Content-keyed jar** instead of the mtime check, as
  [cloud-dev-environment-plan.md](cloud-dev-environment-plan.md) §3.5 asks: the
  key is a sha256 of paths + contents of every `.scala` under `trivalibs/src`
  plus `project.scala`, stored in `dev-out/.lib/trivalibs.key`. Hashing the
  files directly rather than git trees covers dirty and untracked files without
  a git call; 9 ms. `bun scripts/lib-key.ts` prints it. `ensureLibJar` copies
  `~/.cache/sketches/trivalibs-<key>.jar` when present (lookup only, nothing is
  written there). A save without a content change rebuilds nothing. `--stale`
  still compares mtimes.
- **Pruning.** The linker rewrites changed modules but never deletes modules
  that dropped out (a removed class; switching between `dev` and `--full` left
  93 + 89 files mixed). After each build `pruneDevOut` walks the imports from
  `main.js` and deletes every module it no longer reaches, so `dev-out/<path>/`
  is exactly what runs. Then the stamp.
- **Vite plugin** (`vite.config.ts`) as §4.3, both rules. Two additions: on a
  stamp (or committed `main.js`) change it invalidates the module graph before
  the reload, otherwise the cached HTML proxy module keeps the old resolution;
  and the reload is sent for that sketch's page only. Verified with curl in the
  sandbox: dev build served, `touch main.js` flips to the committed file, a new
  stamp flips back (`?t=` cache-busted), module writes alone trigger nothing.
- **Dev-lane build sweep:** all 22 sketches compile and link in the dev lane
  (sandbox, private bloop). Runtime under checked casts is **not tested** — the
  GPU half of phase 2 is open.

Sandbox timings (private bloop, `rooms/columns`; host timings are phase 3's open
half): `Pillars.scala` edit 4.0 s to "Wrote" on a barely warm bloop; jar rebuild
after a `painter.scala` edit 3–14 s, then the re-run 15–17 s (zinc recompiles
the sketch and `src/` against the changed API); one-shot `sketch:dev` of a
cached project 0.8–1.7 s.

Open from phases 2–3:

- Open every sketch from `dev-out/` in the browser; list or fix what throws.
- Host timings for §2.1–2.2 plus Vite reload and first frame.
- `smallestmodules` stays the default by decision (§8.3); the request count per
  reload is the number to watch.

### Phase 4 — split one sketch, hand the rest to trivalibs

- Split `rooms/columns` or one room template along §4.6 and time the three edit
  kinds (tunable, shader body, wiring) in the dev lane.
- Repeat the §2.6 profile on the host with a warm bloop, to replace its cold-JIT
  milliseconds with real ones.
- The cost itself is library-side: cheaper expansion of `shade` / `layerShade` /
  `bind` is planned in `trivalibs/documents/runtime-performance-plan.md`
  (compile-time section). Nothing in this repo can shorten it except calling
  those less often per file.
- Exit: split-sketch timings here; the guideline's wording settled by them.

### Phase 5 — optional, after use

- Release lane on the jar too: `bun run sketches` then compiles the library once
  instead of once per sketch. One-shot builds are fine as they are, so only if
  the 23 × 40 s after a trivalibs change starts to hurt. The jar-linked
  `main.js` is the same size as the source-linked one but not byte-identical;
  compare before switching.
- Source maps in the dev lane (`--js-emit-source-maps`) behind a flag.

---

## 6. The agent loop

What an agent repeats in a session, and the cheapest correct tool for each:

| Task                                   | Today                                                                                          | With this plan                                                          |
| -------------------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| "does this file compile"               | sandboxed scala-cli, private bloop cold-started per command                                    | Metals MCP `compile-file`: the host's warm bloop, no link (works today) |
| build a sketch for the running browser | `bun run sketch <path>`: full lane, whole library from source when the project is stale (41 s) | `bun run sketch:dev <path>`: one-shot dev lane against the jar (4 s)    |
| check a trivalibs change               | `bun run check` (clean compile, by design) + `bun run test`                                    | unchanged; correctness gate                                             |

- `sketch:dev` is the dev lane without `-w`. It writes `dev-out/<path>/` and the
  stamp, so a running browser reloads.
- **A sandboxed scala-cli command costs about 23 s before it does anything**
  (§2.4): its private bloop starts cold every time, and neither the jar nor the
  dev linker changes that. So the compile check goes through Metals, and
  sandboxed scala-cli steps that belong together go in one command. The private
  `--bloop-daemon-dir` needs a short path (Unix socket limit).
- The release build (`bun run sketch`) stays the final check before a sketch is
  handed back, since it is what ships.

---

## 7. Not in this plan

- **Tunables without a compile.** Values supplied by the host (a JSON module
  under Vite HMR, a slider panel) would make scalar tweaks instant; structural
  edits keep the cost above. Research §6.6.
- **Keeping GPU resources across reloads** (a content-addressed resource
  registry). Same section; it is what would make module-level HMR meaningful.
- Sketch setup time after a reload (bakes). Phase 3 measures it; shortening it
  is sketch and library work.

---

## 8. Decisions

Settled 2026-11-28, all following the recommendations above.

1. **`main.js` stays beside its source** (§4.5). No `dist/` for release
   artifacts; Cloudflare keeps running `vite build` over the committed files.
2. **`sketch:watch` does not write `main.js`** (§4.1), and nothing writes it on
   watch exit either. The release build is a deliberate, separate call:
   `bun run sketch <path>`, or `bun run sketches --stale` for everything whose
   sources moved on. The exit note says so.
3. **The dev lane defaults to `smallestmodules`**: the point of the dev build is
   to see and inspect every contributing class in its own file. The choice sits
   in one constant, `devSplitArgs` in `scripts/build.ts`, which also holds the
   `smallmodulesfor` alternative, so it can be switched there if 290 requests
   per reload turn out to hurt.
