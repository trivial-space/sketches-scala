# Sketch dev build — a fast lane for live coding

**Status: phases 1–3 done 2026-11-29 (§5.1, dev log §9); only a settled warm
host timing for phase 3 is left. Phase 4 (cloud sessions) is a proposal under
review.** Follow-up to the compile-time section of the ClojureScript port
research (§2 "Where the 10 seconds go" in that repo's
`documents/research/clojurescript-port-research.md`), which left two experiments
open: a prebuilt library artifact and `smallestmodules` with the dev linker.
Both were run for this plan (§2).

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
  in Claude Code cloud sessions. Its content-keyed jar (its §3.5) is done
  (§5.1); everything else it needs from the build lanes is phase 4.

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

Since 2026-11-29 the release lane uses the same jar too (phase 4.2, dev log §9);
`--lib-src` is the source path for both.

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
  `scripts/sketches.ts --stale`, and `--dev` (`bun run sketches:dev [path]`: one
  jar check, every sketch in the dev lane, then the URLs to open, for the
  checked-cast sweep). `.gitignore`: `dev-out`.
- **Replaced `--jar` (the §4.2 question):** `package -w` does not notice it. A
  re-run (Enter) picks up the new jar's classes, **but not reliably the code
  inlined from it**: after a change to a `private inline` helper
  (`setPrimitiveValue` in `trivalibs/src/utils/bufferdata.scala`), the re-run
  kept the old inlined body in `Columns.scala` (31 checked `$uF` casts stayed).
  Zinc compares library APIs, and private members are not in them. A jar under a
  **new path** is a new classpath entry, and zinc recompiles against it (31 →
  0). So the jar is named by its key, `dev-out/.lib/trivalibs-<key>.jar`, and on
  a trivalibs change the watch builds the new jar and **restarts** scala-cli on
  its path. bloop stays warm; the restart costs the linker's incremental state
  (re-run 9.8 s in the sandbox). Source inputs (`--lib-src`, the release lane)
  are not affected: within one project zinc did recompile the inline call sites.
  Verified in the scratch copy: edit, restart, 0 `$uF`, later sketch edits and
  Enter reach the new child.
- **Content-keyed jar** instead of the mtime check, as
  [cloud-dev-environment-plan.md](cloud-dev-environment-plan.md) §3.5 asks: the
  key is a sha256 of paths + contents of every `.scala` under `trivalibs/src`
  plus `project.scala`, and it names the jar. Hashing the files directly rather
  than git trees covers dirty and untracked files without a git call; 9 ms.
  `bun scripts/lib-key.ts` prints it. `ensureLibJar` copies
  `~/.cache/sketches/trivalibs-<key>.jar` when present (lookup only, nothing is
  written there), otherwise builds to `trivalibs-building.jar` and renames it to
  the key only if the sources did not change during the build. Older key jars
  are deleted. A save without a content change rebuilds nothing. `--stale` still
  compares mtimes.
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
- **First checked-cast find** (`rooms/columns`, in the browser):
  `ClassCastException: number(-213.68…) cannot be cast to java.lang.Float` in
  `setPrimitiveValue`, which cast every tuple element `Any` to `Float` (or
  `Short`, `Int`, …) before the DataView call. Fixed library-side: a private
  `NarrowingDataView` facade takes `Any`, so the value goes to DataView as-is in
  both linkers, and the `full` output is the same call. The doc comment that
  accepted the throw ("fast is diagnostics only") is gone.
- **Dev-lane build sweep:** all 22 sketches compile and link in the dev lane
  (sandbox, private bloop). Runtime under checked casts is **not tested** — the
  GPU half of phase 2 is open.

Sandbox timings (private bloop, `rooms/columns`; host timings are phase 3's open
half): `Pillars.scala` edit 4.0 s to "Wrote" on a barely warm bloop; jar rebuild
after a `painter.scala` edit 3–14 s, then the re-run 15–17 s (zinc recompiles
the sketch and `src/` against the changed API); one-shot `sketch:dev` of a
cached project 0.8–1.7 s.

First host timings (2026-11-29, `sketch:watch rooms/columns`, warm host bloop,
script clock from "Compiling project" to "Wrote", so without the file watcher or
the reload):

| Edit                                      | Runs | "Compiling" → "Wrote" |
| ----------------------------------------- | ---: | --------------------: |
| `Columns.scala`                           |    3 |           4.69–4.96 s |
| `Pillars.scala`                           |    2 |           1.07–1.29 s |
| first build on a new jar (full recompile) |    3 |           7.92–8.16 s |
| trivalibs edit: jar rebuild               |    3 |           3.16–3.84 s |

The sketch edits are slower than the sandbox numbers of §2.1–2.2 (3.63 / 0.74 s
end to end), with `Columns.scala` unchanged at 1031 lines. Not settled yet
whether that is a JIT still warming up after the restart or the host's real
cost. Repeat after ~10 edits, plus save → first frame.

A trivalibs edit costs ~11–12 s to "Wrote" (jar + restart + full recompile). A
second trivalibs save during the restarted compile is handled: one more jar, one
more restart, a single "Wrote" against the newest jar.

Results from the browser (2026-11-29, host):

- **Checked-cast sweep done:** all 22 sketches render and work from `dev-out/`
  under the dev linker. The only throw found was the `bufferdata` one above,
  fixed library-side.
- **`smallestmodules` costs nothing noticeable:** loading the ~90–290 modules
  per sketch shows no slowdown against the single `fewestmodules` file, and
  browser reload → finished picture is fast even for `rooms/columns`, the most
  elaborate sketch. The default of §8.3 stands; `smallmodulesfor` is not needed.

Open: the warm-bloop sketch-edit timing (above), to settle whether the host is
slower than §2's sandbox numbers.

### Phase 4 — the lanes in cloud sessions

**Status: proposal, for review.** What
[cloud-dev-environment-plan.md](cloud-dev-environment-plan.md) needs from the
build lanes. Environment, setup script, hooks, `.claude/` and git policy stay in
that plan; this phase covers only scripts, Vite and the agent loop. 4.1–4.3 can
be built and tested on the host now; the cloud checks wait for that plan's
phases 0–2.

What the cloud changes for the lanes:

- **Fresh clones.** Every file has the checkout time, so mtime checks say
  nothing. The jar key already handles this (§5.1); release staleness
  (`--stale`, the watch exit note) does not yet.
- **2-minute command limit** (10 on request, then background). One sketch is
  fine (41 s cold from source); `bun run sketches` after a trivalibs change is
  22 × ~40 s ≈ 15 min.
- **No browser for the user, no Metals, no sandbox.** scala-cli runs unsandboxed
  with one warm bloop, so `sketch:dev` is the compile check. Seeing the picture
  needs headless Chrome inside the VM.

#### 4.1 Release staleness by content key

- The release lane writes `sketches/<path>/main.js.key` next to `main.js`, only
  on success, and it is committed with it. Key: sha256 over the sketch's
  non-`.node.scala` sources, `src/**/*.scala` and `libKey()` (trivalibs +
  `project.scala`), the same hashing as `libKey`.
- `releaseStale` compares keys instead of mtimes; a missing key file means
  stale. `--stale` and the watch exit note use it unchanged.
- New `bun run sketches --check`: builds nothing; lists stale sketches and exits
  1 if there are any. This is the gate before a commit on the host and before a
  push in the cloud (§3.6 A there deploys the committed `main.js`).
- The first release build of every sketch writes the 22 key files: one
  `bun run sketches` after this lands.
- Alternative (§8.4): no key files, ask git whether sources changed since the
  last commit that touched `main.js`. That misses the case the check exists for:
  sources and a stale `main.js` committed together.

#### 4.2 Release lane on the jar — done 2026-11-29

Moved up from the old optional phase (now phase 6) because of the command limit,
then done ahead of the rest of phase 4 because waiting ~25 s per sketch after a
library change hurt on the host as well.

- Every lane (release, dev, the `*.node.scala` renderers) compiles against
  `ensureLibJar()`'s key-named jar; `--lib-src` on `sketch` / `sketches` is the
  source path for both lanes. One `packageArgs` in `scripts/build.ts` builds all
  argument lists; `libInput(libSrc)` picks the library input.
- **Gate, run in the sandbox on one trivalibs state:** all 22 sketches
  release-built from source and against the jar.

  |                     | Source (`trivalibs/src`) |                    Jar |
  | ------------------- | -----------------------: | ---------------------: |
  | all 22              |                    400 s |                  155 s |
  | per sketch, typical |                  14–25 s | 5–10 s (fresh project) |

  The jar was already built for that state (one build: ~4 s on the warm host
  bloop, ~40 s cold). Output: 16 of 22 `main.js` byte-identical; 4 differ only
  in minified property names and the order of two `defineProperty` calls; 2
  (`base-triangle`, `tests/texture-bake`) are ~430 bytes **smaller** on the jar.
  A clean source build reproduces the source variant, so it is not zinc state.
  Cause: the IR of library classes differs with the compile set. In the combined
  compile (library + `src/` + sketch) scalac emits a trait-initializer call
  (`$init$`) in `Quat$given_Vec4Mutable_Quat$`; compiled alone it does not.
  Without it the optimizer inlines the `Vec4Base` accessors in `quatMul`
  (`q.w * p.x` instead of `x$2.P(q) * x$2.Q(p)`) and the `Quat` fields keep
  their names. No semantic difference; the jar build is the leaner one.

- Release lane on the jar reproduces the comparison build byte for byte;
  `--lib-src` reproduces the clean source build.
- Concurrent jar builds (a watch plus `sketches --stale`): each process builds
  to its own `.building-<pid>.jar` and renames it to the key; verified with two
  parallel builds, one valid jar left.
- Consequence for `trivalibs/documents/runtime-performance-plan.md`: its §2.1
  findings and phase 0's link check come from links where trivalibs was compiled
  together with the consumer. Part of the given dispatch seen there can be this
  compile-order artifact rather than library design; measure on jar-compiled
  output, which is now what ships.

#### 4.3 `scripts/check-sketch.ts` — headless run and screenshot

This is how Claude sees the picture in the cloud (§3.6 B there), and a
repeatable version of phase 2's dev-linker sweep (§4.4), which was done by hand
in the browser on 2026-11-29. It runs on the host too.

- `bun run sketch:check <path…> | --all [--release] [--wait <ms>]`.
- Starts its own Vite through `createServer` with this repo's config on a free
  port, and closes it when done. This is not the user's dev server; `CLAUDE.md`
  gets that exception spelled out.
- **Lane chosen explicitly, not by newest-wins.** The plugin gets an option
  (`devSketchBuild({ lane: 'newest' | 'dev' | 'release' })`); the dev server
  keeps `newest`, the check passes `dev` (the default: checked casts) or
  `release`. Without it, a fresh release build in the cloud would win over the
  dev build that the check is meant to test.
- Drives Chrome through `puppeteer-core` (one dev dependency, §8.6) with
  `CHROME_PATH`, which the cloud sets; on the host from the env or a known
  install path. Flags: `--enable-unsafe-webgpu`, plus
  `--enable-unsafe-swiftshader` where there is no GPU.
- For each sketch: load the page, wait (default 3 s), collect `pageerror`,
  console errors and WebGPU `uncapturederror`s through an init script (the same
  hooks as `index.html`'s `?debug`, without loading eruda from the CDN). Save a
  screenshot to `dev-out/<path>/.check.png`, print a table, exit 1 on any error.
- Claude can read the PNG, so a session can check a change visually without the
  user. It only covers the first frames: interaction-driven states are not
  reached.
- **Unverified:** a WebGPU adapter on SwiftShader in headless Chrome (cloud),
  and Chrome inside the host's bwrap sandbox (may have to run unsandboxed: a
  local browser on a private port).

#### 4.4 Jar cache contract with the cloud setup

- Interface: `bun scripts/lib-key.ts` prints the key; a jar at
  `~/.cache/sketches/trivalibs-<key>.jar` is copied instead of building (done,
  §5.1). The cloud plan's §3.5 still describes a git-tree key; align its text to
  the content key.
- `.sjsir` / `.tasty` carry absolute source paths. A snapshot jar built at the
  clone path matches as long as sessions clone to the same path
  (**unverified**); otherwise only positions in stack traces and source maps are
  affected, not the output.

#### 4.5 Agent loop and docs

§6 gets a cloud column:

| Task                     | Host                                         | Cloud                                                 |
| ------------------------ | -------------------------------------------- | ----------------------------------------------------- |
| does this compile        | Metals `compile-file`                        | `bun run sketch:dev <path>` (warm, unsandboxed bloop) |
| see the picture          | user's browser; `sketch:check` for a sweep   | `bun run sketch:check <path>`, read the PNG           |
| before handing back      | `bun run sketch <path>`, `sketches --check`  | same, before the push                                 |
| long tuning run          | user's `sketch:watch`                        | `sketch:watch` as a background command                |
| check a trivalibs change | `bun run check` + `bun run test` (unchanged) | same                                                  |

- `sketch:watch` in the background: scala-cli's watch stops reacting when its
  stdin hits EOF (seen while testing phase 1). The script pipes stdin and keeps
  the pipe open, so this should work as is; verify in the cloud.
- The `-- --bloop-daemon-dir` passthrough is for the host sandbox only; cloud
  commands pass nothing.
- `CLAUDE.md` "Two build lanes": split the agent notes into host (sandbox
  passthrough, Metals) and cloud (above), so the cloud plan's "Cloud sessions"
  section can point at them. `README.md`: `sketch:check` and `sketches --check`.

**Exit:** `sketches --check` is clean after one release sweep; the release lane
decision (4.2) is made with its comparison noted here; `sketch:check --all` has
run on the host and, once the cloud environment exists, in the cloud, with
timings for both in a table here.

### Phase 5 — split one sketch, hand the rest to trivalibs

- Split `rooms/columns` or one room template along §4.6 and time the three edit
  kinds (tunable, shader body, wiring) in the dev lane.
- Repeat the §2.6 profile on the host with a warm bloop, to replace its cold-JIT
  milliseconds with real ones.
- The cost itself is library-side: cheaper expansion of `shade` / `layerShade` /
  `bind` is planned in `trivalibs/documents/runtime-performance-plan.md`
  (compile-time section). Nothing in this repo can shorten it except calling
  those less often per file.
- Exit: split-sketch timings here; the guideline's wording settled by them.

### Phase 6 — optional, after use

- (Release lane on the jar: moved to phase 4.2.)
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

Open, phase 4 (recommendation first):

4. **Release staleness** (4.1): a committed `main.js.key` per sketch, or a
   git-history check. Recommended: the key files. The git check misses sources
   committed together with a stale `main.js`.
5. ~~**Release lane on the jar** (4.2)~~ — decided 2026-11-29: switched, every
   lane compiles against the shared jar; the comparison passed (4.2).
6. **Browser driver for `sketch:check`** (4.3): `puppeteer-core` (one dev
   dependency), raw CDP over Bun's WebSocket (no dependency, more code), or
   Playwright (heavier, ships its own browsers). Recommended: `puppeteer-core`
   with the Chrome already present.

---

## 9. Dev log

Short dated entries for changes made while living with the lanes; the reasoning
stays in the sections they point to.

- **2026-11-28 — phases 1–3 built.** Scripts, Vite plugin, content-keyed jar,
  module pruning (§5.1).
- **2026-11-29 — first checked-cast find, fixed in trivalibs.**
  `setPrimitiveValue` (`trivalibs/src/utils/bufferdata.scala`) cast buffer
  values to `Float` & co.; the dev linker threw in `rooms/columns`. Values now
  go to DataView untyped (`NarrowingDataView`); `trivalibs/CLAUDE.md` no longer
  calls dev mode diagnostics-only. 712 trivalibs tests green (§5.1).
- **2026-11-29 — jar named by key, watch restarts on a library change.** An
  Enter re-run against a jar rebuilt in place kept stale `private inline` code;
  a new jar path forces the recompile (§5.1). Host: ~11–12 s from a trivalibs
  save to "Wrote".
- **2026-11-29 — `bun run sketches:dev [path] [-k]`.** Every sketch in the dev
  lane against one jar, then the URLs to open; used for the checked-cast sweep.
- **2026-11-29 — the watch reports saves without content change**
  (`trivalibs/src saved, content unchanged: jar up to date`), which looked like
  a missed edit before.
- **2026-11-29 — sweep and split style settled in the browser.** All 22 sketches
  run under the dev linker; ~290 modules per reload show no slowdown and
  `rooms/columns` reaches its picture fast. `smallestmodules` stays (§8.3,
  §5.1).
- **2026-11-29 — trivalibs examples: `examples:inspect`.** The examples bundle
  gets a per-class build for bundle-size analysis: `bun run examples:inspect`
  (and `examples:inspect:watch`) adds `--js-module-split-style smallestmodules`
  on the `full` link, and extra flags pass through bun
  (`bun run examples:inspect --js-mode dev` for checked casts). Public modules
  keep their `<name>.js` names, so the example shims and `examples:dev` work
  unchanged. `examples:build` now wipes `examples/out` first: the linker never
  deletes dropped modules, and the local `examples/out` had piled up 368 files
  against 90 for a clean `fewestmodules` build. `deploy` (→ `examples:dist` →
  `examples:build`) therefore always ships a clean `full` + `fewestmodules`
  build. Verified in the scratch copy: 353 per-class files, every shim target
  present, clean rebuild back to 90 files. Replaces the manual `project.scala`
  edit in `trivalibs/CLAUDE.md`, "Diagnosing bundle size". No jar or dev-lane
  machinery: examples compile `src` + `examples` as one project, where the
  stale-inline problem does not occur.
- **2026-11-29 — one trivalibs jar for every build.** Release lane, dev lane and
  the offline renderers (`pillars-png.ts`) all compile against the key-named
  jar; `--lib-src` is the single switch back to source, for both lanes. Gate
  (4.2): 22 sketches built both ways, 16 identical, 4 naming-only, 2 smaller on
  the jar because a combined compile emits spurious trait `$init$` calls. All 22
  in 155 s instead of 400 s (sandbox); per sketch after a library change ~5–10 s
  instead of ~25. Per-process temp jar for concurrent builds. Metals,
  `bun run test` and trivalibs' `check`/`test` stay on source. First release
  sweep afterwards rewrites the 22 committed `main.js` once.
