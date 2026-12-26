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

**The distant goal**, not part of this plan: build a model once, then either
draw it or trace rays against it to bake better light, on the CPU and in
shaders. _Keeping ray tracing possible_ lists what that asks of the code now.

## Where it lives

`src/geometry/`, package `sketchlib.geometry`. Two rules keep it movable:

- It imports only trivalibs. No painter; shader code only for _One name on both
  sides_.
- It knows no room words: no wall, floor, room side or height above ground. Its
  2D code says `x` and `y`. That `y` is world Z is known only to the rooms.

Everything is an extension or a plain function. `Quad.rect` can be added from
outside trivalibs too.

---

## What goes where

### Already in trivalibs

| Today in the room code          | Use instead                                                       |
| ------------------------------- | ----------------------------------------------------------------- |
| `Wall.quad`, corner by corner   | `Quad.fromDimensionsCenter` with a tangent: same corners and `uv` |
| `form(faces)` in every template | `facesToBufferedGeometry`, once it can write face normals         |

The second needs a small addition in trivalibs itself. It is already on its
to-do list (`trivalibs/documents/independent-todos.md`, _Face-list geometry_).

### Into the core

| Today in the room code               | In the core                                | What it does                                                     |
| ------------------------------------ | ------------------------------------------ | ---------------------------------------------------------------- |
| `Ring.rect`                          | `Quad.rect(center, dir, length, width)`    | a rectangle in 2D, as a `Quad[Vec2]`                             |
| `perp`                               | `v.perp`, `v.cross(w)`                     | `line2d.scala` in trivalibs has private versions of both         |
| `Boundary.signedArea2`               | `points.signedArea`                        | area; the sign tells the winding                                 |
| `Footprint.bounds`                   | `points.bounds: (min: Vec2, max: Vec2)`    | surrounding rectangle; replaces `minX`, `minZ`, …                |
| `Edge`, `Beam` both have `a` and `b` | `trait Segment`                            | everything below works on any `Arr` of segments                  |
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
| `Wall`: a flat rectangle in space, in meters     | `pointAt` and size fit any flat surface; rays need the same data | nothing but walls uses it today                | stays; _Keeping ray tracing possible_ may bring it back |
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

## Keeping ray tracing possible

Nothing here is built now. These rules keep it open:

| Rule                                                     | Why                                                                      | Today                                                   |
| -------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------- |
| The model is a list of faces, before it becomes a `Form` | drawing and tracing both start from it                                   | already so, except hung pieces: `form` returns a `Form` |
| Faces are flat triangles and quads                       | simple to intersect, on both sides                                       | already so                                              |
| Normals point to the visible side                        | light depends on it                                                      | corrected in this plan                                  |
| Operations work on any vertex type with a `position`     | the same model can carry `uv` for drawing, or only positions for tracing | how trivalibs' quads already work                       |
| `uv` covers a surface once                               | traced light can be stored where the ambience is baked today             | already so                                              |

`TextureBaker` already gives a shader the position and normal of every texel.
That is where a light ray would start. So traced light could later replace or
multiply the noise in the same bake, without touching the rest of a room.

One thing to know: rooms are built only as far as a visitor can see. Partitions
and beams are open at the top, and light traced from above would fall into them.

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
- `Edge` and `Beam` only need `extends Segment`.

Not tried: speed. `confine` runs every frame, so `closest` must not create more
objects than `nearest` does today.

## Steps

After every step, all sketches on the rooms library compile: the four templates,
`columns`, `gradients`.

| #   | Step                                                                                                            | Check                                                                                                    |
| --- | --------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 0   | Review of the usage guide: settle _What goes where_                                                             | this plan is updated                                                                                     |
| 1   | `src/geometry/` with tests                                                                                      | unit tests, and a comparison with the old functions before those are removed                             |
| 2   | Room code uses the core; `Ring.rect`, `perp`, `signedArea2` and the old `bounds` are gone, also in the sketches | room tests pass; rooms look the same                                                                     |
| 3   | Edges left to right; `Wall(edge, bottomY, topY)`; `ringFaces` in `columns` gets simpler                         | tests for both windings and both facings; same walls in the same order                                   |
| 4   | Faces look into the room                                                                                        | a test for the direction of every face; rooms look the same, apart from the noise on floors and ceilings |
| 5   | trivalibs: `facesToBufferedGeometry` with face normals; `form` in the templates uses it                         | trivalibs tests; same vertex data as before                                                              |
| 6   | Docs: `usage-guide.md`, `design-rationale.md` (the layers), `open-work.md`, `CLAUDE.md` (`sketchlib.geometry`)  | snippets of the guide compile                                                                            |
| 7   | Decide what moves to trivalibs                                                                                  | separate decision, best after the passages have used the core                                            |

## Relation to other plans

- **`room-passages-plan.md`** builds on this and adds the quad operations for
  cutting openings.
- **`view-dependent-arris-plan.md`**: do step 3 first. Its `WallSides` list is
  then not needed, its data can sit on the edge.
- **`canvas-frames-plan.md`** replaces the shape of a hung piece. If it comes
  first, step 4 has less to do.
