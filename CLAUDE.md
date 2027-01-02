# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with
code in this repository.

This repo is the **sketch / experiment playground**. It is a consumer of the
`trivalibs` library (included as a git submodule under `trivalibs/`). The
graphics / math / shader-DSL / painter code lives in trivalibs. Sketches stand
on their own and are more complex than `trivalibs/examples/`, which are reduced
renderings demonstrating a single painter feature in isolation.

For library development, optimization, and the full architecture reference, see
`trivalibs/CLAUDE.md`.

## Build & Dev Commands

```bash
bun run sketch <path>        # Release build of one sketch → sketches/<path>/main.js (committed)
bun run sketches [path] --stale  # Release-build every sketch whose sources are newer than its main.js
bun run sketch:watch <path>  # Dev lane, rebuild on change → dev-out/<path>/ (never main.js)
bun run sketch:dev <path>    # Dev lane, once → dev-out/<path>/
bun run sketches:dev [path] [-k]  # Dev lane, once, every sketch (or a subtree); prints the URLs
bun run dev                  # Vite dev server (root: sketches/, port 3000)
bun run build                # Vite static build → dist/
bun run ide:reset [-n] [-f]  # Compile-check, then stop Metals/BSP/bloop, wipe .metals/.bsp/.scala-build here + trivalibs/, re-run setup-ide (-n dry run, -f skip check)
```

Each sketch builds in isolation via `scripts/sketch.ts`, which passes only that
sketch dir + `trivalibs/src` + `project.scala` to scala-cli — never a bare `.`.
Never use sbt.

`*.node.scala` files in a sketch dir are offline renderers, left out of the
browser `main.js`. A sibling `*.ts` script compiles the whole dir with
`nodePackageArgs` and drives it headless via node-webgpu (see
`trivalibs/docs/guide/painter-setup-guide.md`), e.g.
`bun sketches/rooms/columns/pillars-png.ts`. Wrap their code in an `object`: a
dotted file name breaks the top-level package object.

### Two build lanes

Every build compiles against **one prebuilt trivalibs jar**,
`dev-out/.lib/trivalibs-<key>.jar`, named by a content hash of `trivalibs/src` +
`project.scala`. It is built once per library state instead of once per sketch,
and dev and release use the same compiled library. A jar is never rewritten in
place: a new path is what makes zinc recompile code inlined from the library
(see `libJarFor` in `scripts/build.ts`). `--lib-src` on any script compiles
trivalibs from source instead, for sessions that mostly edit the library. Metals
and the tests always compile from source.

- **Release** (`sketch`, `sketches`): `jsMode full`, `fewestmodules`, writes the
  committed `sketches/<path>/main.js`. Settings come from `project.scala`. This
  is what ships; it is a deliberate call, never a side effect of watching.
- **Dev** (`sketch:watch`, `sketch:dev`, `sketches:dev`): `dev` link, one module
  per class, output in the git-ignored `dev-out/<path>/`. On a trivalibs edit
  during a watch the script builds the new jar and restarts the watch on it.
  `--full`: full link, still split. The split style is one constant,
  `devSplitArgs` in `scripts/build.ts`.

The Vite dev server serves `dev-out/<path>/main.js` in place of the committed
one while its `.built` stamp is newer, and reloads the page once per finished
build. The dev linker checks casts at runtime where `full` erases them (see
`trivalibs/CLAUDE.md`, "Diagnosing bundle size"); a `ClassCastException` in the
dev lane is a real narrowing cast to fix, not a dev-lane bug.

A dev session leaves `main.js` stale — `sketch:watch` says so on exit. Release
build before committing: `bun run sketch <path>` or `bun run sketches --stale`.

Everything after `--` goes to scala-cli unchanged; a sandboxed agent passes its
private bloop there: `bun run sketch:dev <path> -- --bloop-daemon-dir <dir>`.

Assume the Vite dev server (`bun run dev`, port 3000) is **already running** —
don't launch it yourself as part of a checkpoint/verification. To show a change
in the running browser, `bun run sketch:dev <path>` is the cheap build; the
release build (`bun run sketch <path>`) is the final check before handing a
sketch back, since it is what ships. If the server isn't up, ask to have it
started rather than starting it.

For a plain "does this compile", use Metals (next section).

## Navigating Scala code: Metals first

**The Metals MCP (`mcp__metals__*`) is the default tool for every question about
Scala code** — sketches, `src/` and `trivalibs/` — not `grep` / `rg` / `find`.
Tool table and rules: `trivalibs/CLAUDE.md`, "Navigating Scala code: Metals
first". Here the build target is every sketch + `src/` + `trivalibs/src`, so one
broken sketch empties trivalibs symbols too: empty results mean `compile-full`
and fix, not grep.

## Sketches

Sketches live under `sketches/` — each is a self-contained directory. They can
be nested in arbitrary category folders (e.g. `sketches/geometry/voronoi/`);
`<path>` arguments to the scripts are relative to `sketches/`.

```
sketches/<path>/
├── <Name>.scala     # the sketch source
├── index.html       # imports ./main.js and calls sketch(canvas)
└── main.js          # scala-cli output (checked into git, for deployment)
```

`sketches/base-triangle/` is the minimal starter — `cp -r` it to seed a new
sketch. The Scala `package` should mirror the path (e.g.
`package sketches.geometry.voronoi`).

### Sketch entry point: `@JSExportTopLevel("sketch")`, never `@main`

A sketch exports one function that **takes the canvas element** and does not
touch the DOM to find it:

```scala
@JSExportTopLevel("sketch")
def mySketch(canvas: HTMLCanvasElement): Unit =
  Painter.init(canvas): p =>
    ...
```

The export name is the literal `"sketch"` in every sketch, so the glue is
identical everywhere and copies with the directory; the Scala `def` keeps a
descriptive name. `index.html` provides the host glue:

```html
<script type="module">
  import { sketch } from './main.js'
  sketch(document.getElementById('canvas'))
</script>
```

The point is that the sketch never assumes a browser host. Getting the canvas
from `document`, or running on import via `@main`, ties the code to the DOM;
passing the canvas in lets the same bundle be driven by
[NativeScript Canvas](https://canvas.nativescript.org/canvas/installation),
where the canvas comes from the native view tree and there is no `document`.

That reasoning extends past the entry point: **DOM access anywhere in a sketch
is a portability cost**, so keep it out of the sketch where a trivalibs / `src/`
abstraction can carry it (input handling, resize, fullscreen). Where a sketch
genuinely needs the browser today (`sketches/tests/bloom/` listens on `document`
for keys), that is fine — it is just the part that will need a host abstraction
later.

### Always register a sketch in `sketches/index.html`

`sketches/index.html` is the navigation entry point for everything in this repo
— it is what the dev server opens at `/`, and it is how any sketch is actually
reached. **Every sketch gets an entry there, without exception**: experiments,
tests, templates, work in progress and finished sketches alike. A sketch that
runs but is not linked is a sketch nobody finds.

This is part of creating or moving a sketch, not a follow-up chore:

- **New sketch** → add its link in the same change that creates the directory,
  under the matching `<div class="category">` (add the category if it is the
  first of its kind). Categories mirror the folder structure.
- **Moved or renamed sketch** → update the `href` and heading in the same
  change. A dead link here is as much a breakage as a broken build.
- **Deleted sketch** → remove its entry.
- **Changed controls or subject** → update the `<p>` description. It carries
  whatever a visitor needs to know before clicking: the interaction
  (`WASD / arrows to move · Space / Shift up·down · drag to look`) or a one-line
  description of what is on screen. One short line, no prose.

Keep the entries in the same order as the plan or roadmap that produced them, so
a template family reads top to bottom in the order it was built.

### Kinds of sketch

Three folders are reserved by purpose; everything else keeps a domain folder.

| Kind             | Where                                                  | What it is                                                                                                                                                                 |
| ---------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Template**     | `sketches/templates/`                                  | Documented starting point. Enables a whole situation, meant to be read and copied.                                                                                         |
| **Test**         | `sketches/tests/`                                      | Single-feature check of a `src/` util that has real machinery and renders something on its own — `bloom`, `texture-bake`. Minimal and focused, like `trivalibs/examples/`. |
| **Experiment**   | `sketches/experiments/`                                | Unfinished or failed attempt at an idea, effect or scene. Kept as proof of concept, **not** intended to be continued.                                                      |
| _Regular sketch_ | domain folder (`rooms/`, `textures/`, `paintings/`, …) | Everything else — finished results and work in progress alike.                                                                                                             |

A regular sketch is **finished** (`rooms/canvases`, `rooms/base`, the
`textures/` and `paintings/` sketches) or **in progress** (`rooms/columns`). One
that turns out to be a tried-but-incomplete attempt moves to `experiments/`
rather than being deleted or left to look unfinished — individual aspects of it
stay extractable later.

Add a test sketch whenever a `src/` util grows past a small function into
something with its own rendering behavior; that is what makes it checkable at
all.

**Only templates carry documentation.** The shared baseline in this repo is
carried mostly by a few readable template sketches that get copied and tuned,
not by a framework — shared utilities under `src/` are a thin layer for the
parts nobody wants to re-read or re-derive.

- **Templates** live under **`sketches/templates/`** and are meant to be opened
  cold, by humans and by AI agents, and copied. They explain non-obvious
  decisions in comments beside the code, make clear which constants are tunable
  and which are structural, and record deliberate _non_-decisions — why an
  effect was left out — where an editor will hit them. The longer "why" goes in
  a sibling `PLAN.md`. Say so in the file header too.

  **A comment never repeats a tunable value, or a number computed from one** —
  the next small tweak makes it wrong. It documents the range instead: which
  scale of values makes sense, and what happens when the value leaves it at
  either end. Where a limit depends on other constants, name them or give the
  formula, not the result. Fixed numbers are fine where nothing tunes them: a
  platform limit, `0` = off, `1` = full.

  They work like `trivalibs/examples/` one scale up: an example exercises a
  single library feature, a template enables a whole **situation** and shows the
  relevant features in idiomatic interconnection, each with an account of what
  it tunes. As with examples, **templates are additive** — a variant setup
  (different structure, an extra effect) becomes a **new template kept
  alongside**, not a flag on an existing one, and existing templates keep
  working. `sketches/base-triangle/` is the trivial one; a room-template family
  is being built deliberately (see `documents/rooms/`).

  **Templates are the most up-to-date starting point for new sketches, and are
  kept so.** Whenever code is extracted to `src/`, every template that carried
  it migrates to the shared version in the same change — no template keeps a
  private copy of something `src/` now provides. Findings from sketches and
  experiments (as `rooms/columns` produced for the rooms) flow back into the
  templates once they generalize. **A sketch, once copied and worked on, stands
  on its own**: whether it adopts later utils is decided case by case while
  working on it. Templates carry as few curatorial decisions as possible —
  placeholders that prove each affordance, not content to imitate.

  **Variants are welcome where approaches genuinely trade off** — several valid
  ways with different costs that suit different sketches. Each lives in a
  template (a new one, or kept in an existing one) whose `PLAN.md` names the
  tradeoff and the alternative. But consistency is the goal: no more than one
  way per tradeoff, and never a second way to reach the same result for the same
  cost.

- **Everything else** — regular sketches, experiments, tests — does **not**.
  This is most of `sketches/`, including `rooms/canvases/`. See
  [Comments in sketches](#comments-in-sketches-structure-never-explanation)
  below for what is left. A multi-line prose justification attached to code that
  is obvious to its author is exactly the noise trivalibs is designed to
  eliminate: the whole library exists to keep the signal-to-noise ratio of
  graphics prototyping high, and explanatory ballast works directly against
  that. Their constants also change constantly while tuning, so prose about them
  goes stale quickly.

Do not turn a regular sketch into a template by commenting it. If it turns out
to be worth reusing, that is the moment to make a deliberate template out of it,
with all sketch specific details removed.

### Comments in sketches: structure, never explanation

There is a widespread convention that a comment restating what the code does is
a useful second copy of the intent — a safety net for spotting where code and
intent diverge. **We deliberately reject that convention outside
`sketches/templates/`.** Sketches are read by people who understand every line
of them, and are hacked constantly and fast. A comment describing behavior is
read by nobody, is dimmed to invisibility in the editor, and rots on the first
tuning pass. It does not catch divergence; it manufactures it.

That is not hypothetical. `sketches/experiments/strokes/study1` carried
`// The line crosses itself constantly, so overlaps keep the highest alpha seen rather than compounding it.`
above a blend state that had since been swapped while tuning and no longer did
that at all. The comment survived precisely because a human tuning a visual
effect swaps a blend function and never reads the paragraph above it. The AI
agent that wrote the comment created a lie with a long shelf life. The whole
comment is gone now — not just the false half. The true half was not worth
keeping either.

So, in every sketch that is not a template:

- **Comments structure code; they do not describe it.** Section markers
  (`// ---- shades ----`, `// ---- panels ----`) are the main legitimate use,
  and they are worth having.
- **A short note on the _context_ a piece of code operates in can be fine, and
  the bar is high.** The reader has the rendered canvas open beside the source,
  so anything the running sketch shows them is not context either — "the stroke
  crosses itself constantly" is visible at a glance and does not survive the
  test. What can earn a line is a constraint arriving from outside the sketch
  and outside the picture: a library default that had to be overridden, a
  platform limit, a value another sketch depends on. Never what the code does
  about it.
- **Tunables may carry one brief line.** A constant that drives a critical
  property of the sketch can say what turning it changes, what it is measured
  in, or what range is meaningful — that is knowledge the reader cannot derive
  from `val WidthMax = 1.0 / 4.0`. Never repeat the current value, or a number
  computed from it. Keep it to a line or two, and only for constants that are
  actually knobs. Implementation code gets no such licence.
- **Implementation and logic carry no prose at all.** Encode it in names
  instead: descriptive `val`s for intermediate values, and a named function
  wherever a sketch-specific algorithm or behavior would otherwise want
  explaining. If you feel the need to write a paragraph, that paragraph is
  telling you the code needs a better name or a function boundary.
- **Scaladoc is for code that does not live in the sketch.** Its job is to let a
  sketch use something from `src/` or `trivalibs/` without jumping into foreign
  source to look it up — the explanation arrives on hover, at the call site.
  Those shared names stay concise and put their meaning in the doc comment.
  Being copied into a sketch does not earn a name a Scaladoc; being defined
  outside it does.
- **Nothing inside a sketch gets a doc comment unless the human asks for it.**
  That holds across the whole sketch, however many files it spans — a helper in
  a second file of the same sketch is still sketch-local code, read by someone
  who has the definition one keystroke away. Write the name well instead. Add a
  doc comment only on explicit request, never on your own initiative and never
  "while you are in there".
- **Complex behavior and algorithms go in a sibling `PLAN.md`.** That is the
  channel for specifying and communicating intent between humans and agents, and
  it exists exactly so the code does not have to carry it. Strip it out of the
  source.

**For AI agents specifically:** do not add explanatory comments to sketches, and
do not preserve or extend the ones already there. When you touch a region whose
comment describes behavior, delete the comment — including ones written in an
earlier session by an agent. When you feel the pull to explain something in the
source, rename something, extract a named function, or write it in `PLAN.md`
instead. Only `sketches/templates/` inverts this, and only because being read
cold is a template's whole purpose.

### Sketch code is user code

Sketches are **user code**: Scala convenience shorthands (`for`-comprehensions,
string interpolation, etc.) are fine in one-off sketch code under `sketches/` —
readability wins, and the bundle cost is local to one sketch. The strict
bundle-size discipline applies to library code in `trivalibs/` (see
`trivalibs/CLAUDE.md`) — and to shared sketch utilities under `src/` (see
below), but not to individual sketches.

Two qualifications to that latitude:

- **No `enum`, even in sketch code.** A Scala `enum` compiles to a class
  hierarchy plus `$values` / `ordinal` / `fromOrdinal` machinery — that is
  runtime weight for something that wants to be a constant, not a readability
  convenience. Use the opaque-type pattern instead
  (`trivalibs/src/graphics/painter/enums.scala`), aliasing whatever type the
  value is actually _used_ as: `String` when it crosses into WebGPU, `Double`
  when it is arithmetic, `Int` when it indexes.

  ```scala
  opaque type Facing = Double
  object Facing:
    val Inward: Facing = 1.0
    val Outward: Facing = -1.0
    extension (f: Facing) inline def sign: Double = f
  ```

- **Code you already know is headed for `src/` should be written to library
  discipline from the start**, even while it still lives in a sketch. Sketch
  latitude is for one-off code; when a plan explicitly names a cluster as a
  future extraction candidate, that cluster is library code that has not moved
  yet. Applying the discipline up front costs nothing and avoids a rewrite at
  extraction time. This is a per-region judgement, not a per-file one — the same
  sketch can hold a disciplined core and convenient one-off code around it.

### Splitting a sketch into files speeds up its edit loop (optional)

scalac recompiles only the edited file (plus dependents when a signature
changes), and painter wiring (`p.shade`, `p.layerShade`, `.bind`) is the
expensive code to recompile. So a large sketch file rebuilds slowly whichever
line changed, and splitting it lets a tweak recompile only its own small file.

An option for when a sketch's rebuilds get slow enough to hurt, not a default:
single-file sketches are fine, and nothing gets split pre-emptively or "while
you are in there".

If a sketch is split:

- **Tunables in their own small file**, as plain `val`s. Not `inline val` /
  `final val`: those are folded into their users, which then recompile too.
- **Shader bodies, painter wiring, scene/geometry code in separate files**, so
  an edit pays only for its own kind.
- A second file of the same sketch is still sketch-local code (see
  [Comments in sketches](#comments-in-sketches-structure-never-explanation)).

## Shared sketch utilities (`src/`)

Reusable helpers shared across multiple sketches live under `src/` in the
`sketchlib.*` namespace (the package mirrors the path below `src/`). `src/` is a
scala-cli build input for every sketch (`scripts/sketch.ts`), so any sketch can
import `sketchlib.*` with no build change. Two subnamespaces:

- `sketchlib.utils.*` (`src/utils/`) — larger painter-level building blocks,
  each a small class/trait constructed from the `Painter` (e.g.
  `src/utils/bloom/Bloom.scala` → `sketchlib.utils.bloom`, `src/utils/mirror/`,
  `src/utils/bake/`).
- `sketchlib.shaders.*` (`src/shaders/`) — reusable shader-DSL blocks:
  build-time helpers that assemble WGSL expressions from trivalibs primitives
  (e.g. `Uv.aspectPreserving`, `Shapes.roundedRect`). Noise is not here: it
  lives in trivalibs (`p.simplexFbm`, `p.extendedFbmValue(tilingPeriod = …)`,
  `p.worleyNoise` — shared CPU/GPU extensions from the painter prelude).

Unlike one-off sketch code, these are **shared infrastructure compiled into many
sketches**, so they follow the same **bundle-size discipline as the trivalibs
library** (see `trivalibs/CLAUDE.md`): prefer `Arr`/`Dict`/`Maybe`/`Opt` and
native JS over the Scala stdlib, `while` over `for`-comprehensions, and avoid
`enum`/`Option`/collection traits in any runtime path. Keep them lightweight and
performant. The same design default applies too: plain data types, with type
class instances and extensions (`trivalibs/CLAUDE.md`, "Conventions").

### Don't extract unasked

**Every extraction into `src/` is a deliberate decision of its own, planned
outside the work on any one sketch** — never done in passing because something
got reused. Everything in `src/` today got there that way. Propose it; don't do
it.

This goes double for anything that carries a look — a weave, a grain, a
background field, a stroke shade. Those are one option out of many not yet
explored, and exploring them is the work. Keep them local to the sketch and copy
them into the next one; a local copy is free to diverge, a shared one quietly
becomes the house style before anyone decided it should be.

## Documents

- `documents/feature-plans/` — one plan per milestone. Moved to
  `feature-plans/done/` when finished; archived plans are not updated. A plan
  about trivalibs is archived in `trivalibs/documents/done/` instead, also if it
  was written here.
- `documents/rooms/` — **living guide** to the room family: design rationale
  (principles, for evolving the library), usage guide (shared API in `src/` and
  copy-and-adjust template code), pitfalls, and the single list of open work.
  Update it in the same change whenever a room util, a room template or a
  load-bearing decision changes, and keep `src/` scaladoc and template comments
  consistent with it — a disagreement is a bug. Every gap found goes into
  `open-work.md`. Add a sibling folder when another area needs a living guide.
  The rooms library is work in progress: breaking changes are fine, and a
  correct geometric model comes before keeping an API or a look.
- `documents/glossary.md` — words that were unclear to the author, for this repo
  and `trivalibs`, in plain English with a German translation. When a word turns
  out to be unclear, add it there in the format of the existing entries.
- `documents/old-sketches/` — reference material from the Rust predecessor.

## Using trivalibs

Sketches import from the `trivalibs.*` namespace:

- `trivalibs.graphics.math` — Vec2–4, Mat2–4
- `trivalibs.graphics.shader` / `.shader.dsl` / `.shader.lib.*` — shader DSL
- `trivalibs.graphics.buffers` — f32 buffer data: vertex arrays, uniform arrays
- `trivalibs.graphics.geometry` / `.scene` — geometry + scene graph
- `trivalibs.graphics.painter` — the Painter abstraction (incl. WebGPU facades)
- `trivalibs.utils.*` — JS helpers, numeric extensions, `animate`, bufferdata
- `trivalibs.preact` — type-safe Preact bindings for the interactive DOM layer

Prefer the trivalibs helpers (`Arr`, `Dict`, `Opt`, `Obj.literal`, `maybe()`)
over raw `js.*` / Scala stdlib even in sketch code — they keep the API
consistent and they compile to native JS.

When writing new shader code, prefer the Scala shader DSL over raw WGSL strings.

If a sketch needs a trivalibs feature that doesn't exist yet, add it in the
`trivalibs/` submodule (see `trivalibs/CLAUDE.md`).

## project.scala

`project.scala` is this repo's only scala-cli config. It pulls in
`trivalibs/src` and excludes the submodule's own standalone-workspace files so
Metals only loads one config:

```scala
//> using exclude trivalibs/project.scala
//> using exclude trivalibs/test/**
//> using exclude trivalibs/examples/**
//> using exclude trivalibs/bench/**
```

It also sets `//> using option -Yexplicit-nulls`, which must stay: trivalibs'
`Opt` operations (`get` / `getOr` / `orElse`) only stay off non-nullable values,
and off `js.Dynamic` / `Selectable` members of the same name, when `Null` is not
a subtype of every reference type. Nullable values are typed `Opt[…]`; test them
with `x == null` / `x != null` (see `trivalibs/CLAUDE.md`, "No `Option`").

## Scala Conventions

- make use of named tuples @trivalibs/documents/scala-reference/named-tuples.md
- use new given syntax: @trivalibs/documents/scala-reference/given-syntax.md
- never put multiple statements on the same line, even if they are short. We
  don't want semicolons anywhere in Scala.
- the same one-statement-per-line rule applies to WGSL bodies in shader strings
  (`WgslFn.raw` bodies, `ShaderDef` bodies, etc.). Each statement gets its own
  line — no collapsing pairs of statements onto a single line.
- when working with typeclasses, use [T: Typeclass] notation instead of
  [T](using Typeclass[T]) where possible
- Floating point math goes through trivalibs' NumExt extensions, never `Math.*`
  / `math.*` / `js.Math.*`: `x.sin` instead of `math.sin(x)`, `x.round` instead
  of `Math.round(x)`, `a.max(b)` instead of `Math.max(a, b)`. NumExt picks the
  JS-native form; `java.lang.Math.round(Double)`, for one, returns a `Long` and
  runs through emulated 64-bit integers. If an op is missing, add it to NumExt
  (see `trivalibs/CLAUDE.md`).
- **`u` / `v` / `uv` mean normalized `[0,1]` texture coordinates — nothing
  else.** A parameter carrying world units (meters) gets an explicit name saying
  what it measures and from where: `centerHeight`, `centerFromLeft`,
  `heightAboveFloor`. The two conventions routinely meet inside one function
  body — a hang position in meters next to a genuinely normalized rect — and
  reusing `u`/`v` for both is how that becomes a bug rather than a style
  quibble. The same rule catches texture coordinates scaled by world distance:
  if `u` can exceed 1, it is not a UV.
- in sketches and shader dsl, don't use Float type, literals with `f` suffix or
  .toFloat conversions. Just use Double and let the shader DSL and painter lib
  handle the conversions. In JS context all numbers are doubles, and all
  trivalibs maths/graphics APIs are optimized for that.
- **Shader DSL: never reach for type-ascription casts as a first move.** Write
  expressions naturally — `0.5`, `(1.0 - uv.y)`, `band * vec3(...)` — without
  `: FloatExpr` or `: Vec3Expr` annotations. If a natural-looking expression
  doesn't compile, treat that as a missing library overload / conversion in
  `trivalibs/` and check with me before settling for the annotation. Adding the
  overload library-side is preferred; the annotation is the fallback.
- **Always use US spelling "color", never "colour"** — everywhere in the project
  (Scala identifiers, comments, scaladoc, markdown docs, plan files, commit
  messages, PRs). Both `graphics/` and the `trivalibs/` submodule. The codebase
  has been swept; any new "colour" is a regression and should be rewritten in
  the same touch. The same goes for other US/UK spelling pairs: "center" not
  "centre", "meter" not "metre", "gray" not "grey", etc. Prefer US spelling in
  prose too, for consistency with the codebase.
- **Per-frame `update` methods take `tpf`** (milliseconds since the last frame,
  as `animate` provides) — not an absolute timestamp. E.g. `input.update(tpf)`,
  `controller.update(tpf)`. This keeps stepping consistent, pauses/resumes
  cleanly with the render loop, and avoids wall-clock coupling. Time-since-event
  _queries_ are the exception (e.g. `keyHeldMs`, `pointerDownMs`): they take an
  optional `now = js.Date.now()` because they measure real elapsed time. animate
  should pause increating
