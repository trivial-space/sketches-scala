# A shared geometry core under the rooms library

**Status: plan, 2026-12-26. Nothing built.** What belongs to the core and what
to the rooms is still open: it is settled while reviewing the usage guide, see
_What goes where_. Passages between rooms are the follow-up,
`room-passages-plan.md`.

## Goal

The room code contains plain geometry that has nothing to do with rooms:
rectangles, segments, distances, clipping. This moves into a small general
library on top of trivalibs' own types. The rooms library is then built on it
and keeps only what is about rooms.

- **Integrated with trivalibs.** The core uses `Vec2`, `Quad` and `Arr`, and
  adds no type where trivalibs has one. What trivalibs can already do is used,
  not wrapped.
- **Starts here, can move later.** It lives in this repo first and is written so
  that moving it to trivalibs only changes an import.
- **No new features.** After this plan every room looks as before, apart from
  the noise on floors and ceilings (_Faces must look into the room_).

### Goals of the library beyond this plan

1. **Seamless integration with the painter.** What the core builds goes into a
   `Form` without conversion, with any vertex type.
2. **One set of primitives for several uses:** building meshes, tracing rays,
   and physics, such as collisions. A model is described once and used for all
   of them.
3. **Distant: the same concepts on the GPU**, written in the painter's shader
   DSL, with as few changes as possible.

This plan builds only what the rooms need, which is mostly mesh construction and
2D queries. _Keeping the other uses possible_ lists what the rest asks of the
code now.

## Where it lives

`src/geometry/`, package `sketchlib.geometry`. Two rules keep it movable:

- It imports only trivalibs, and not the `Painter` itself: its results are quads
  and triangles, which trivalibs already turns into geometry for a `Form`.
  Shader code only for _One name on both sides_.
- It knows no room words: no wall, floor, room side or height above ground. Its
  2D code says `x` and `y`. That `y` is world Z is known only to the rooms.

Everything is an extension or a plain function. `Quad.rect` can be added from
outside trivalibs too.

## Living documentation

The library gets its own living document, `documents/geometry.md`, kept current
in the same change as the code, like the rooms guide.

- **One document, no split** into rationale and usage guide. The library is
  general and has no typical use case to explain at length.
- **Content:** the goals above, the few rules behind the design, and the
  operations by topic, each with a short example. What exists in trivalibs
  already is part of it, so that nobody rebuilds it.
- **Only what exists.** Ray tracing, physics and the GPU appear as goals until
  there is code. Gaps go into a short list at the end.
- **It moves with the code**, to `trivalibs/docs/guide/`, where geometry has no
  guide yet.

The rooms guide then links to it and explains only what is about rooms.

---

## What goes where

### Already in trivalibs

| Today in the room code          | Use instead                                                       |
| ------------------------------- | ----------------------------------------------------------------- |
| `Wall.quad`, corner by corner   | `Quad.fromDimensionsCenter` with a tangent: same corners and `uv` |
| `form(faces)` in every template | `facesToBufferedGeometry`, once it can write face normals         |

The second needs an addition in trivalibs itself, see _Face lists without a
`Mesh`_.

### Into the core

| Today in the room code               | In the core                                | What it does                                                     |
| ------------------------------------ | ------------------------------------------ | ---------------------------------------------------------------- |
| `Ring.rect`                          | `Quad.rect(center, dir, length, width)`    | a rectangle in 2D, as a `Quad[Vec2]`                             |
| `perp`                               | `v.perp`, `v.cross(w)`                     | `line2d.scala` in trivalibs has private versions of both         |
| `Boundary.signedArea2`               | `points.signedArea`                        | area; the sign tells the winding                                 |
| `Footprint.bounds`                   | `points.bounds: (min: Vec2, max: Vec2)`    | surrounding rectangle; replaces `minX`, `minZ`, …                |
| `Edge`, `Beam` both have `a` and `b` | `class Segment(a, b)`                      | everything below works on any `Arr` of segments                  |
| `nearest`                            | `segments.closest(p)`                      | index, point and distance. The room looks up the edge's normal   |
| `contains`                           | `segments.containsPoint(p)`                | inside test. `contains` is taken: arrays already have one        |
| `clipLine`                           | `segments.clipLine(origin, dir)`           | the parts of a line that lie inside                              |
| `familyBeams`, the line part         | `segments.hatchLines(dir, spacing, phase)` | parallel lines across an outline. The room makes beams from them |
| `edgeSetDist`, one edge of it        | `segmentDist(p, a, b)`                     | one name for CPU and shader                                      |

`Boundary` keeps its methods where they add something about rooms, and calls the
core inside.

`Ring.rect` disappears. A quad already is a list of four points, so it is a ring
without conversion:

```scala
val partition = Ring(
  Quad.rect(center, dir, length = 2.6, width = 0.25),
  Facing.Outward,
  height = 2.5,
)
```

### Stays in the rooms

`Facing`, `Ring`, `Footprint`, `Edge`, `Boundary` and its rule of closed
outlines, `Wall`, `planeQuad`, `edgeFade`, `BeamAtlas`, `perimeterBeams`,
`Hanging`.

### To decide in the review

These could go either way. The test: would someone who draws something else than
rooms look for it, and can it be named without a room word?

| Candidate                                        | For the core                                                     | Against                                        | Suggestion                                              |
| ------------------------------------------------ | ---------------------------------------------------------------- | ---------------------------------------------- | ------------------------------------------------------- |
| `confine`, `clearOf`                             | "keep a point inside / outside an outline" is plain 2D           | carries the eye height                         | split: the 2D part into the core, the camera part stays |
| `Ring` and `Boundary`: outlines that know inside | an area with holes, each edge with a normal, is general          | `height`, `Facing` and arrises are about rooms | stays; look again when a second use appears             |
| `Wall`: a flat rectangle in space, in meters     | `pointAt` and size fit any flat surface; rays need the same data | nothing but walls uses it today                | stays; ray tracing and physics may bring it back        |
| `cornerDist`                                     | distance to a set of points                                      | one line, one use                              | stays                                                   |
| `BeamAtlas`: many boxes in one texture           | unwrapping boxes is a general task                               | its layout follows the beam's look             | stays                                                   |
| `PaintingSpec.form`                              | a box                                                            | `uv` layout is special                         | stays, `canvas-frames-plan.md` replaces it              |
| `latticeDist`, `stripsOf`, `perimeterRing`       | general shapes                                                   | only `columns` uses them                       | stay in the sketch                                      |

---

## Three corrections on the way

### Edges run from left to right

Seen from the room, `a` is left and `b` is right. Today that depends on the
order in which the points were written, so whoever uses an edge has to find out
which end is which (`ringFaces` in `columns` does). The _order_ of the walls
stays the order of the points, so tuned lists per wall keep working.

### A wall is made from its edge

`Wall(edge, bottomY, topY)`. Center, width and normal are calculated from it.

- A wall can start above the floor, a known gap (raised walls, tables).
- `pointAt(fromLeft, height)` keeps measuring from the floor of the room, not
  from the lower edge of the wall.
- A wall knows its edge, and so whether its ends are outer corners.
  `view-dependent-arris-plan.md` and the passages both need that.

### Faces must look into the room

Floors are built looking down and ceilings looking up. `planeQuad` itself is
right, but every call asks for the wrong side, and the cull modes hide it. Three
of the six sides of a hung piece look inward too. For drawing it does not
matter, for light it does.

- The calls change: floors `faceUp = true`, ceilings and light planes `false`.
  `uv` stays the same.
- The floor's `CullMode.Front` becomes `Back`. Walls and everything else in the
  mirror keep `None`, because a reflection turns faces around.
- The normal is part of the noise, so the pattern on floors and ceilings changes
  once. That is accepted: a correct geometric model comes before keeping a look.

---

## Face lists without a `Mesh`

This takes over the to-do _Face-list geometry with face normals, without a
`Mesh`_ from `trivalibs/documents/independent-todos.md`, completely. It is done
in trivalibs directly, not in `src/geometry/`.

**Problem.** Rooms are lists of faces. To get face normals, they are wrapped in
a `Mesh` today, which looks up every corner to find shared positions. Nothing
uses the result. `facesToBufferedGeometry(faces)` skips the `Mesh`, but cannot
write normals.

**Change in trivalibs**

- A second function, `facesToBufferedGeometryWithNormal(faces)`: the same, plus
  a `normal` per vertex, calculated from the corners of each face. The vertex
  type needs a `Position`.
- A separate function instead of a flag, because the result has a different
  vertex type.
- The data is the same as from `MeshBufferType.FaceVerticesWithFaceNormal`.
- **Docs:** face lists become the default for plain faces. `Mesh` is for shared
  positions: smooth normals, compact vertices, `map` / `flatMap`, sections. This
  concerns the comments in `buffers.scala`,
  `docs/guide/sketch-authoring-guide.md` and
  `docs/skills/write-sketch/SKILL.md`.
- The boxes in `examples/geometry3d_scene` use the new function.

**Every `Mesh(faces)` around a plain list is replaced**, not only in the rooms:

| Layout            | Where                                                                                         |
| ----------------- | --------------------------------------------------------------------------------------------- |
| with face normals | the four templates, `columns` (2×), `gradients`, `canvases`, `base`, `texture-bake`           |
| without normals   | `Hanging`, `columns` (painting), `PillarsPng.node.scala`, `canvases` (pieces), `grid-ceiling` |

The comment in `Bake.scala` that recommends a `Mesh` changes too. Afterwards the
to-do moves to _Completed_ in trivalibs. `FaceWriter`, the to-do after it, is
not part of this plan.

---

## Helping the linker: `@noinline` and `@inline`

The Scala.js linker tries to replace every `Vec2`, tuple and `Arr` literal by
plain local variables. If the value has to exist after all, because it is stored
or returned, the linker rolls back and starts that part again. After 256
rollbacks in one method it gives up: the whole method is linked without these
optimizations. That method is often the one large setup function of a sketch. A
function with a vector, tuple or lambda as argument is inlined into its caller
and spends the caller's rollbacks, unless it is `@noinline`. trivalibs' polygon
builders are marked for this reason (`polygon.scala`).

The same rule decides for every function of the core: **is the result kept, or
used up at once?**

| Kind of function                      | Annotation  | Which ones                                                                                                                                                       |
| ------------------------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| builds something that is kept         | `@noinline` | `Quad.rect`, `points.bounds`, `clipLine`, `hatchLines`; later `gridAt`, `cutOut`, triangles. In the rooms: `wallsFrom`, `Wall.quad`, `planeQuad`, beam functions |
| small arithmetic, result used at once | `@inline`   | `perp`, `cross`, `segmentDist` on the CPU                                                                                                                        |
| loops over many elements              | `@noinline` | `closest`, `containsPoint`, `signedArea`. One call costs little, a copy of the loop at every call site is only size                                              |

- **The boundary goes around the whole builder**, not only around the innermost
  `Quad(…)`. Otherwise its arithmetic is still copied into the caller.
- **`@inline` is not `inline`.** `@inline` is a request to the linker and costs
  no compile time. Scala's `inline` copies the code during compilation and is
  only for what needs it, such as vertex layouts.
- **Inside loops, remember numbers, not vectors.** A `Vec2` in a `var` that is
  replaced on the way is created as an object in every round. Keep the index and
  the position `t`, and build the point once at the end.
- **`Segment` is a base class, not a trait.** With a trait, every `s.a` in a
  loop becomes a method call; with a class it is a plain field. `Edge` and
  `Beam` extend it, as plain classes: a `case class` would store `a` and `b`
  twice.

**Checked** in a `full` link:

- Without the annotation, three calls of `Quad.rect` copy its whole body into
  the caller three times. With it, the caller contains three calls.
- `closest` with the best point in a `Vec2` variable was the slowest version on
  Node. With numbers it was about 1.5 times as fast. On Bun the difference was
  smaller.
- Trait or class: the class was about 1.3 times as fast on Node, but up to 1.25
  times slower on Bun. The emitted code is simpler with the class, so the plan
  uses it. Measure again in step 1.
- All versions are in the range of today's `nearest`: 0.1 to 0.4 µs for 24
  edges. For one camera per frame this does not matter, for physics with many
  objects it would.

---

## Keeping the other uses possible

Nothing here is built now. These rules keep it open:

| Rule                                                      | Why                                                                      | Today                                                          |
| --------------------------------------------------------- | ------------------------------------------------------------------------ | -------------------------------------------------------------- |
| The model is a list of faces, before it becomes a `Form`  | drawing and tracing both start from it                                   | already so, except hung pieces: `form` returns a `Form`        |
| Faces are flat triangles and quads                        | simple to intersect, on both sides                                       | already so                                                     |
| Normals point to the visible side                         | light depends on it                                                      | corrected in this plan                                         |
| Operations work on any vertex type with a `position`      | the same model can carry `uv` for drawing, or only positions for tracing | how trivalibs' quads already work                              |
| Queries that may run every frame create few or no objects | physics and tracing ask many times per frame                             | `closest` returns one result with one point, as `nearest` does |
| `uv` covers a surface once                                | traced light can be stored where the ambience is baked today             | already so                                                     |

`TextureBaker` already gives a shader the position and normal of every texel.
That is where a light ray would start. So traced light could later replace or
multiply the noise in the same bake, without touching the rest of a room.

One thing to know: rooms are built only as far as a visitor can see. Partitions
and beams are open at the top. Light traced from above would fall into them, and
for physics they are no solid bodies.

**Physics has a first small case already:** `confine` and `clearOf` keep a
circle inside or outside an outline. That is collision in 2D, and one more
reason to move their 2D part into the core.

### One name on both sides

Shared CPU and shader math is the wish. What works today:

- **The same formula for both is possible**, written with single numbers. But a
  shader expression is text, and every reuse of a value repeats its text. The
  shared distance to a segment came out about twelve times as long as the
  hand-written one.
- **Vector operators are not shared.** Only the basics are (`x`, `y`, `dot`,
  `length`); the CPU vectors do not implement the shared operator trait.

So the core follows trivalibs' noise library: **one name, one body per side, and
a test for both.** `segmentDist` is the first case, since it already exists
twice. Rays against planes and quads would follow the same way.

---

## What the prototype showed

The functions of the core table were written once and compared with today's
code, on an L-shape in both windings, a hexagon and a room with a rotated
partition:

- `closest`, `containsPoint` and `hatchLines` (with `clipLine` inside) give the
  same results: 80,000 random points, 48 beam grids.
- `Quad.fromDimensionsCenter` gives exactly today's walls, corners and `uv`.
- `Quad.rect` gives the corners of `Ring.rect`, and works as a ring directly.
- `Edge` and `Beam` only need to extend `Segment`.

Speed and the linker's output: see _Helping the linker_.

## Steps

After every step, all sketches on the rooms library compile: the four templates,
`columns`, `gradients`. Step 5 also touches `canvases`, `base`, `grid-ceiling`
and `texture-bake`.

| #   | Step                                                                                                                                                                                           | Check                                                                                                                                                                                        |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0   | Review of the usage guide: settle _What goes where_                                                                                                                                            | this plan is updated                                                                                                                                                                         |
| 1   | `src/geometry/` with tests; `documents/geometry.md` with goals and first operations                                                                                                            | unit tests, and a comparison with the old functions before those are removed; in a `full` link, builders stay calls and loops create no objects per round                                    |
| 2   | Room code uses the core; `Ring.rect`, `perp`, `signedArea2` and the old `bounds` are gone, also in the sketches                                                                                | room tests pass; rooms look the same                                                                                                                                                         |
| 3   | Edges left to right; `Wall(edge, bottomY, topY)`; `ringFaces` in `columns` gets simpler                                                                                                        | tests for both windings and both facings; same walls in the same order                                                                                                                       |
| 4   | Faces look into the room                                                                                                                                                                       | a test for the direction of every face; rooms look the same, apart from the noise on floors and ceilings                                                                                     |
| 5   | _Face lists without a `Mesh`_: trivalibs function, its docs and example, then every place in the table                                                                                         | trivalibs tests: same data as through a `Mesh`, for quads, triangles and both mixed; `bun run check` and `bun run test`; all sketches in the table compile; the to-do is marked as completed |
| 6   | Docs: `geometry.md` complete, `documents/README.md`, `usage-guide.md` links to it, `design-rationale.md` (the layers), `open-work.md`, `CLAUDE.md` (`sketchlib.geometry`, the living document) | snippets of both guides compile                                                                                                                                                              |
| 7   | Decide what moves to trivalibs                                                                                                                                                                 | separate decision, best after the passages have used the core                                                                                                                                |

## Relation to other plans

- **`room-passages-plan.md`** builds on this and adds the quad operations for
  cutting openings.
- **`view-dependent-arris-plan.md`**: do step 3 first. Its `WallSides` list is
  then not needed, its data can sit on the edge.
- **`canvas-frames-plan.md`** replaces the shape of a hung piece. If it comes
  first, step 4 has less to do.
