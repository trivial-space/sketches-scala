# One form for many shades

**Status, 2026-12-29: steps 1 to 3 are done, which is everything in trivalibs;
steps 4 and 5 are open.** A change to the painter in trivalibs. Steps 1 to 3 are
part of step 2 of `gallery-api-plan.md`. Steps 4 and 5 happen there, when the
sketches move to the gallery library. When finished, it is archived in
`trivalibs/documents/done/`.

It replaces the to-do "Type `Form` by its vertex attribute schema" of
`trivalibs/documents/independent-todos.md`. That one only wanted the check, and
compared layouts without names, so that `pos` would fit `position`. Here names
count, because attributes are matched by them. No sketch or example needed a
rename for it.

## Goal

A form holds all attributes of its geometry. Every shade takes the ones it needs
**by name**: the order does not matter, and further attributes are ignored. The
compiler checks that a form fits.

```scala
type WallVertex = (position: Vec3, uv: Vec2, normal: Vec3, edgeInfo: Vec4)
val form: Form[WallVertex] = p.form(geometry = …)

p.shape(form, bakeShade)  // needs position, uv, normal
p.shape(form, wallShade)  // needs uv, position
p.shape(form, colorShade) // needs color: compile error
```

**One buffer, uploaded once.** Baking, the scene, the mirror and further passes
all read from it. Before, a second set of attributes meant a second buffer that
repeated most of the data.

## Before

The byte layout of the vertices came from the attribute type of the shade, and
the form did not know its own. So a shade had to list exactly the attributes of
the form, in the same order. Nothing checked this: a shade with a smaller vertex
drew garbage, one with a larger vertex also read past the end of the buffer.

| Place                              | What follows from it                                                                             |
| ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| room templates, `canvases`, `base` | the shades for the scene and the floor list `normal` without using it, because the bake needs it |
| `columns`                          | two vertex types for the same walls, `bakeVertex` and `renderVertex`                             |
| `view-dependent-arris-plan.md`     | walls get values per vertex that the bake does not know                                          |
| `room-surface-pass-plan.md`        | one shade reads only `position` from all forms; its question 2 for trivalibs                     |
| `canvas-frames-plan.md`            | frames get up to six more attributes; not every shade needs all of them                          |

## How it works

In WebGPU the shader only says that `uv` is at location 1. Where location 1 sits
in the buffer is part of the **pipeline**. So the shader stays as it is and is
compiled once. The painter needs one pipeline per pair of shade and form layout.

- **The form keeps its layout:** name, format and offset of every attribute,
  derived from its vertex type.
- **The shade keeps what it needs:** name, format and location. No stride and no
  offsets anymore.
- **The painter joins both** when it creates the pipeline. The cache key of a
  pipeline gets the number of the form's layout. Equal layouts share a number,
  so a draw costs nothing more than a slightly longer key.

A new pair is one more pipeline for the driver to prepare, at the first draw as
today.

### Types

| Before        | Now              |
| ------------- | ---------------- |
| `Form`        | `Form[A]`        |
| `Shade[U, P]` | `Shade[A, U, P]` |
| `Shape[U, P]` | unchanged        |

- `A` in front, as in `p.shade[A, V, U, P]`. For a layer it is `EmptyTuple`.
- `p.shape` checks the pair. After that nobody needs `A`, so `Shape`,
  `AnyShape`, instances and `bind` stay as they are.
- **Generic code has to know its vertex type** at the call of `p.shape`. A
  function for any form is `inline`, as `TextureBaker.prepare` is already, or
  takes the finished shape. Code that creates forms of any type takes
  `[A: VertexFields]`.
- **`p.form` is not `inline`.** It gets the attributes of `A` from the type
  class `VertexFields`. As an `inline` function it did not compile with an
  annotated result: in `val f: Form[BakeVertex] = p.form(geometry = …)` the
  compiler no longer resolved the generated normal (`WithNormal`).
- **The vertex type is inferred from any known geometry**: faces, meshes, single
  polygons, raw vertices, one or several, also in a helper without a result
  type. Only a form created empty names it.

### Rules

- **The same name means the same thing.** A second set of texture coordinates
  gets its own name, such as `wallUv`. There is no renaming when a shape is
  made.
- **The format counts, not the Scala type:** `Float` and `Double` are the same
  on the GPU.
- **The default names are `position`, `uv` and `normal`.** Geometry made of bare
  vectors gets the field `position` when it goes into a buffer, so a mesh of
  `Vec3` with a generated normal is `(position: Vec3, normal: Vec3)`.
- **Vertices without names fit by order**, and then have to match exactly. Only
  plain tuples are left without names.
- **A form keeps its layout.** `form.set` takes new geometry of the same type
  only.
- **An empty form names its type:** `p.form[LineAttribs](topology = …)`, as
  needed in `tile-strokes` and `one-line`. Without it: a compile error.

### Not part of it

- **Several buffers per form.** They would help if some attributes change in
  every frame and others never do. No sketch does that so far.
- **Different geometry still needs its own form.** In `columns` the bake draws a
  whole strip of walls at once and the scene draws each bay. Both can use the
  same vertex type then, but stay two forms.

## Checked

- **On the GPU**, headless tests: two shades read different attributes of one
  form, in another order; forms with the same layout share a pipeline, others do
  not.
- **In the compiler**, `VertexFit.test.scala`: fewer attributes, another order,
  `Float` against `Double`, vertices without names, and everything that must not
  compile. The two messages one meets most:
  - `The shade needs the attribute "color", the form does not have it`
  - `The attribute "uv" has another type in the form than in the shade`
- **Bundle size** of `hex-partitions`, release build: 643,045 → 647,039 bytes,
  0.6 KB more when compressed.
- **All sketches, examples and the first room of the usage guide compile**, and
  the example `shared_form` draws both boxes.
- **The sketches look the same** as before, compared by eye.

## Steps

| #   | Step                                                                                                                                                                                                              | Check                                                                                                                                                              |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | trivalibs: `Form[A]`, `Shade[A, U, P]`, matching by name, the check in `p.shape`                                                                                                                                  | tests: layouts and offsets, everything that must not compile; a headless test that draws one form with two shades; two forms with the same layout share a pipeline |
| 2   | trivalibs: an example, one form drawn by two shades with different attributes; `sketch-authoring-guide.md` and `shader-dsl-guide.md`                                                                              | the example runs; snippets compile                                                                                                                                 |
| 3   | All sketches and `src/` compile again, first only with the new types                                                                                                                                              | the same images; bundle size of `hex-partitions` before and after                                                                                                  |
| 4   | Shades list only what they read: scene and floor shades of the rooms without `normal`, `columns` with one vertex type: a class, from `SurfaceAtlas.inSpace` in `gallery-api-plan.md`. The bake keeps `BakeVertex` | the same images                                                                                                                                                    |
| 5   | `../rooms/usage-guide.md`: which attributes a wall needs                                                                                                                                                          | snippets compile                                                                                                                                                   |

## Relation to other plans

- **`gallery-api-plan.md`**: `defaultSurfaceShade` only asks for `position` and
  `uv`, and draws any form that has them.
- **`view-dependent-arris-plan.md`**: with several walls in one shape, the
  values per side are further attributes on the same form.
- **`room-surface-pass-plan.md`**: answers its question about the vertex layout.
  The `normal` that baking needs now serves that pass too.
- **`canvas-frames-plan.md`**: one form per frame for the scene and for that
  pass.
- **`vertex-lerp-plan.md`** (done, in `trivalibs/documents/done/`): a vertex can
  also be a plain class. Its form has the named tuple of its fields.
- **`geometry-core-plan.md`** (done, in `trivalibs/documents/done/`):
  independent. Its functions that turn faces into geometry already keep the
  vertex type.
