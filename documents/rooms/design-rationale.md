# Room design rationale

The decisions every room in this repo rests on. Each is stated as it holds now;
the derivations are in `../feature-plans/grid-ceiling-rooms-plan.md`.

## A stage for many exhibitions

The rooms are not one scene. They are a **stage** for many exhibitions, each
showing its own procedurally generated content and each re-tuned around it —
dimensions, tints, light, against the content's palette, aspect and density.
What is fixed is the **vocabulary** (the noise field, the edge treatment, the
coffer/raster construction, the grime line), never its values.

Consequence: every exhibition-tunable lives in **one demarcated block at the
head of the sketch**, and nothing tunable hides further down.

## Stage vs. curation

The stage provides **affordances, not policy**. Everything about the exhibition
is the curator's call — and that is wider than image content.

| The stage provides                                        | The exhibition decides                                |
| --------------------------------------------------------- | ----------------------------------------------------- |
| a wall's frame (`Wall`: center, width, height, normal)    | how many pieces, where, how big                       |
| `Hanging.hang(wall, spec, centerFromLeft, centerHeight)`  | content panels and how they are made                  |
| the shadow compositing path                               | whether anything moves, and its rhythm                |
| an HDR light plane behind the raster, bloom wired to it   | what the light plane emits                            |
| a wall / floor surface that accepts its own artwork input | whether a surface carries artwork, at what resolution |

**One pattern, every surface:** the stage owns the geometry, the ambience field
and the compositing mechanism. What a surface _shows_ is supplied as its own
panel, at its own resolution and update rate, **sampled by a shade the sketch
writes**. More inputs to a shade you write, never more parameters on a shade you
are handed. There is no shared wall shade on purpose — the default one is a
five-line pass-through.

A wall has three independent axes: **ambience** (mandatory; owns
`AmbienceTexScale`, the bake and the shadows), **surface artwork** (optional;
own resolution and repaint schedule — never composited into the ambience bake)
and **hung pieces** (optional; own geometry, shadows in the ambience composite).

## Templates + a thin function library — not a rooms engine

The shared baseline is **a family of readable template sketches** that are
copied and tuned, plus a thin layer of functions in `src/` for the parts nobody
wants to re-read.

- **Sorting rule: extract what contains no look decision.** Geometry and
  behavior are either right or wrong, so they are shared. Taste (noise tuning,
  tints, raster shading, beam profile, light shader) is re-tuned per room, so it
  stays duplicated in each template. A shared function that must be
  re-parameterized on every re-tune is worse than a copy.
- **Granularity over layering.** The test for shared code is not "can this be
  configured?" but **"can a sketch replace this one step inline and keep
  everything downstream?"** Hence small free functions over plain data
  (`Arr[Ring]`, `Arr[Edge]`, `Arr[Beam]`, `Wall`), no builder, no `RoomStyle`
  config object, no `Ceiling` trait. A variation that seems to need a new flag
  on a shared type means the seam is in the wrong place.
- **Plan data is headless.** `Wall` and `Beam` carry no `Form`; nothing in the
  plan layer touches a `Painter`. That keeps it inspectable and is what makes it
  unit-testable (`test/room/`, `bun run test`).
- **Variants are new templates, not options.** A different structure or an extra
  effect becomes a new template kept alongside; existing ones keep working.
- **Only templates carry documentation.** Comments beside the code and a sibling
  `PLAN.md`. Exhibitions copied from a template are outcomes and stay lean
  (`CLAUDE.md`, _Comments in sketches_).
- **Code headed for `src/` is written to library discipline from the start**:
  `Arr`, `while` on per-frame paths, no Scala collections, opaque types instead
  of `enum`.

## Imitation, not simulation

Nothing in a room is a light model. The world-space noise, the normal-varied
noise, the wall tint gradient, the grime line and the drop shadows are **shader
tricks that reproduce an observed impression**, tuned by eye. The noise is the
core of the illusion: a world-space FBM modulating brightness plus a second
noise varied by surface normal.

- **World space is load-bearing.** Surfaces are baked separately at different
  resolutions with no shared coordinate; sampling every field (noise, grime) in
  world space is what makes them agree at every junction.
- **Do not derive a constant that could be a constant.** Physical reasoning
  explains the _shape_ of a term, never the number in it. Correctness bounds are
  the exception and are derived on purpose (`snapHalfExtent`, `LightOverhang`,
  open-space's far plane).

## No ambient occlusion by default

**Nothing darkens an edge, corner or junction** — not where walls meet, not
where the raster meets a wall, not at 90° beam crossings. A real exhibition
space is lit by a huge diffuse source bounced around a white interior; a
right-angled wedge admits most of the hemisphere. Occlusion there reads as a
game engine, not as realism.

- **The one darkening is the grime line** at the floor junction — dirt, not
  light, which is why it belongs only there.
- **Occlusion is a module asked for by name**, with its own constants, in the
  one room whose geometry argues for it: `hex-partitions` darkens its 60°
  triple-point junctions, side faces only, bounded as a fraction of the gap to
  the soffit's brightness. Never a reuse of a fade tuned for something else.

## Edge fades: kinds of edge, not one radius

The normal-varied noise term fades out at every geometry edge so the edge reads
uniform across both faces — corners look slightly rounded. **It is a fade, not a
darkening.** The radius depends on the kind of edge:

| Kind     | Where                                             | Wants                                              |
| -------- | ------------------------------------------------- | -------------------------------------------------- |
| `plane`  | floor ↔ wall junction                            | wide blend, one number for both sides              |
| `top`    | a surface's top rim — not derivable from the ring | wide where a plane continues, tight at an open rim |
| `corner` | vertical edge whose faces wrap toward the room    | wide blend: both faces are seen meeting            |
| `arris`  | vertical edge whose faces turn away               | tight rounding: one face seen at a time            |

`corner` vs `arris` is derived from the ring itself (`Edge.arrisAtA`, one dot
product per vertex) — no per-wall flag. The arris case has a further refinement,
**view-dependence** (the blend only where both faces are actually visible),
built in `rooms/columns` and planned for the shared code:
`../feature-plans/view-dependent-arris-plan.md`.

## Geometry conventions

- **Meters throughout.** Eye height 1.7 m (locked; free vertical is a dev-only
  tool), wall clearance 0.5 m.
- **`u` / `v` / `uv` are normalized `[0,1]` texture coordinates only.** Meters
  get names saying what they measure from (`centerFromLeft`, `centerHeight`).
- **Winding is free, point order is not.** `Facing` is an absolute claim about
  which side the room is on; `Boundary` cancels winding with the shoelace sign.
  Point order fixes edge order and therefore wall index.
- **Author for the locked eye plane.** No top caps on anything taller than 1.7
  m; flying in dev mode shows open tops, which is expected.
- **The region outside the plan is never visible.** Floor and light plane are
  bounding-box quads; every ring edge carries an opaque wall. No triangulation
  anywhere.
- **Light layout: UV for counts, meters for spacings.** "Six halos across" is
  UV; "a pool every k cells" is meters — and on a non-rectangular plan only
  meters are perceptible (the bounding box is not a room).
- **Tiling is a response to size, not a style.** Small surfaces bake uniquely; a
  huge ground repeats a periodic noise volume (`open-space`).
