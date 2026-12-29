# Passages between rooms

**Status: plan, 2026-12-26; cutting walls and floors simplified 2026-12-30.
Nothing built.** Builds on `gallery-api-plan.md` and on the geometry library in
trivalibs, which is done: `../../trivalibs/docs/guide/geometry.md`, plan in
`../../trivalibs/documents/done/geometry-core-plan.md`. The core ideas were
tried in a throwaway prototype, see _What the prototypes showed_.

## Goal

Two or more rooms are connected by openings in their walls. A passage has two
side walls, a flat ceiling, usually lower than the rooms, and a floor. It can be
as thin as a door frame or as long as a tunnel.

## The idea

- **A wall stays one wall.** It keeps its size, its `uv`, its texture and its
  hung pieces. Only the faces that are drawn change: the flat wall is divided at
  the edges of the opening, and the piece in the opening is left out.
- **The side walls of a passage are ordinary `Wall`s.** They take grime, noise
  and hung art like any other wall.
- **Rooms stay separate.** Each keeps its own plan, height, ceiling and
  materials. Only what crosses the doorway sees them together: walking, and the
  dirt line on the floor.

```
┌────┬───────┬────┐
│    │       │    │   the wall is divided at every edge of the opening;
├────┼───────┼────┤   five pieces are drawn, the opening is left out
│    │       │    │
│    │  out  │    │
└────┴───────┴────┘
```

## Usage

```scala
val hall = Room(…, height = 4.0)
val cabinet = Room(…, height = 3.4)

val door = passageBetween(
  from = hallWall,
  to = cabinetWall,
  centerFromLeft = 3.0,
  width = 1.6,
  height = 2.6,
)

// one walkable plan over everything
val walkable = join(Arr(hall.walkable, cabinet.walkable), Arr(door))

hallWall.surface.without(Arr(door.a)) // the same surface, with fewer faces
door.sides                            // two Walls
door.outline                          // outline, for its floor and ceiling
```

| New                                                       | What it is                                                                                       |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `Opening(wall, fromLeft, width, height)`                  | a rectangle in a wall, standing on the floor, in meters                                          |
| `Passage(a, b)`                                           | two openings facing each other; `sides`, `outline`                                               |
| `passageBetween(from, to, centerFromLeft, width, height)` | the usual way to make one: runs straight out of `from` until it meets `to`                       |
| `join(plans, passages)`                                   | one plan: the outlines of all parts, opened at the passages and connected by the passages' sides |
| `opening.region`                                          | the opening on the flat wall, in meters: the `outside` region of its rectangle                   |
| `surface.without(openings)`                               | the surface without the openings; `frame`, `size` and `uv` stay                                  |

- **Flat walls, right angles.** The two walls are flat and face each other, and
  the passage meets both at a right angle. So its outline is always a rectangle,
  and both openings have the same size. The rooms themselves can have any angle
  and stand rotated in the plan.
- **Several openings per wall** work the same way.
- **A door in a partition** is the same thing: both openings belong to the two
  long sides of one outline.
- **Errors are thrown while building**, for example if the two walls do not face
  each other, or the passage misses the second wall or is higher than it. Wrong
  geometry would be hard to find.

`join` relies on two things from the core plan: edges run from left to right, so
opening an outline is simply connecting ends, and a wall knows its edge.

## Cutting a wall

A wall with a door is a list of regions on the flat wall, in meters. Nothing new
is needed for it besides `toRects`, which comes with `gallery-api-plan.md` (step
3a):

```scala
val whole = Quad.rectFromCenter(center = wall.surface.size * 0.5, size = wall.surface.size)

Arr(whole.inside, door.a.region).toRects // the faces of the surface
```

- **The wall is cut before it is placed in space.** `surface.inSpace` then
  calculates position and `uv` from the place on the wall. So no vertex is
  interpolated, whatever fields it has, and neighbors share their corners
  exactly: no background can show through.
- **It divides along the full width and height.** That gives a few more faces
  than necessary.
- **A ray tracer never has to know about holes:** what is left are flat quads.
- **The same regions give the shader the distance to the opening:** `edgeDist`
  with the place on the wall, in meters from its lower left corner. `uv` runs
  down, so its `y` has to be turned around first.

Triangles are only needed for slanted floors, see _Floors_.

_Earlier idea:_ cutting the finished quad in space, with three new operations in
trivalibs: `quad.at(u, v)`, `quad.gridAt(us, vs)` into a `Grid`, and
`quad.cutOut(rects)` with `uv` rectangles, used by `wall.quadsAround(openings)`.
Every new corner would have been interpolated, which is why this plan once
waited for `Lerp`. They stay an option for faces that are not flat or not built
from a `Surface`. For the shader there was an own function, `openingDist`.

## How each part of a room sees a passage

| Part                      | Uses                                                                                |
| ------------------------- | ----------------------------------------------------------------------------------- |
| walking (`keepInside`)    | the joined plan; no change in the function                                          |
| floor dirt, noise fade    | the joined plan: the line turns into the passage by itself                          |
| wall bake                 | its own four sides, and a fade around the opening from `edgeDist`; the smaller one  |
| side walls of the passage | the joined plan, with the passage height as top                                     |
| passage ceiling           | the edges of `door.outline`: it meets a side wall or an open edge on all four sides |
| room ceiling, beams       | the room's own plan. An opening ends below the ceiling, so nothing changes          |
| hung art and shadows      | unchanged, the wall's texture still covers the whole wall                           |

- **Bake the whole wall, draw the cut one.** Both use the same `uv`. If the cut
  faces are baked too, the empty area of the texture bleeds into the edge of the
  opening as a thin line.
- **The edges of an opening are outer edges** (`Fades.arris`). The joined plan
  classifies the vertical ones correctly without extra code. The room wall must
  not use those corners, though: they would also fade the wall above the
  opening. That is why it uses the distance to the opening itself.
- **Minimum width.** The visitor keeps `WallClearance` to both sides, so a
  narrower passage than twice that cannot be entered. The same rule as for
  partitions.

### Floors: when a rectangle is not enough

A floor is one rectangle around the plan, and the walls hide what is too much.
With several rooms this only works while the rectangles do not overlap. Next to
an L-shaped or hexagonal room, the hidden part of its floor can lie in the
passage or in the next room, where the two floors flicker.

So floors and flat ceilings get the exact shape of the room. Their `uv` still
comes from the surrounding rectangle, so bakes and texture sizes do not change.
Rectangular rooms do not need it.

| Plan                                          | Faces from                                          |
| --------------------------------------------- | --------------------------------------------------- |
| right angles, along x and z, also with a core | `toRects`, as for walls                             |
| anything slanted: a hexagon, a rotated room   | the outline divided into triangles, new in the core |

**Triangles always face the front of the surface.** The front of a mapped
polygon depends on the order of its points, so a floor could face down. A region
knows its side, whichever way the points run. With a core in a slanted plan, the
hole first has to be connected to the outline. `toRects` has neither problem.

_Earlier idea:_ triangles for every exact floor, as `region.faces(frame)`.

### The light plane reaches into the neighbor

The light plane above a beam grid is larger than its room (`LightOverhang`). In
a single room nobody sees that. With a neighbor it can lie above or inside the
other room.

| Situation                                       | Solution                                                                          |
| ----------------------------------------------- | --------------------------------------------------------------------------------- |
| both rooms have the same ceiling                | one light plane over both                                                         |
| the neighbor has a flat ceiling below the light | nothing to do, its ceiling hides the plane                                        |
| anything else                                   | walls from the beams up to the light plane, which then ends at the room's outline |

The last one uses `Wall` with a `bottomY`. It also changes the look: near a wall
you see that upper wall instead of light. It is an option for the room that
needs it, not a new default.

## Not included

- **Anything curved.** Curved walls, most likely free-standing ones first, and
  rounded passages get their own plan.
- **Passages at an angle**, or between walls that are not parallel.
- **Windows.** The cut already works at any height, but what lies behind has to
  be built, and the plan does not know about it.
- **Different floor heights**, steps and ramps: the floor is one mirror plane at
  `y = 0`.

## What the prototypes showed

**Cutting as regions**, with the finished geometry library: a wall with a door
and a window, rotated in the plan, and an L-shaped floor with a core. Both have
the exact area, every corner exists once, all faces look to the front. A class
with position, `uv` and `edges` went into a buffer without a `Lerp`. Not
rendered.

**The older one**, before the geometry library: two rooms of different size and
height, wound in opposite directions, with a passage 1.2 m long, plus a
partition with a door:

- The joined plan has a valid outline: every corner starts exactly one edge. The
  four corners of the openings are recognized as outer edges.
- `confine` works unchanged. Walking through is smooth, also at an angle, and in
  a passage barely wider than twice the clearance. A narrower one stops the
  visitor without shaking.
- The partition with a door needed no extra code.
- No gaps between faces, checked against a bright background color.
- Noise and dirt line continue through the passage.
- The derived `Lerp` for vertices works.

The images were rendered headless with trivalibs' `PixelImage` target. Not
tried: rooms rotated in the plan, beam grids, the mirror, triangulated floors,
and how it looks in motion.

## Steps

| #   | Step                                                                                                                                                                 | Check                                                                                                                             |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `toRects` in trivalibs. Comes with `gallery-api-plan.md`, step 3a                                                                                                    | see there                                                                                                                         |
| 2   | `Opening`, `Passage`, `join`, `surface.without`                                                                                                                      | unit tests: rotated rooms, walls that do not face each other throw, door in a partition, three rooms in a circle, walking through |
| 3   | New template `templates/rooms/connected-rooms`: a room with beam grid, one with a flat ceiling, a tunnel with a piece in it, a partition with a thin door            | walk through; look at the opening's edges and through the beams near the neighbor                                                 |
| 4   | Exact floors and flat ceilings with `toRects`; the template's second room becomes an L-shape                                                                         | its floor does not flicker next to the passage                                                                                    |
| –   | Core: slanted outlines to triangles. Only when a slanted room gets a passage                                                                                         | a hexagon next to a passage                                                                                                       |
| 5   | Docs: `usage-guide.md` (a chapter on passages, _API overview_), `design-rationale.md` ("no triangulation"), `../glossary.md` (passage, jamb, lintel), `open-work.md` | snippets of the guide compile                                                                                                     |

## Relation to other plans

- **`geometry-core-plan.md`** came first and is done, see the top.
- **`gallery-api-plan.md`**: `Room`, `Wall`, the flat `faces` of a `Surface`,
  and `toRects`. This plan comes after its step 5.
- **`vertex-lerp-plan.md`** (done, in `trivalibs/documents/done/`) is no longer
  needed here, see _Cutting a wall_.
- **`view-dependent-arris-plan.md`**: an opening adds outer edges in the middle
  of a wall, which that plan does not cover yet. Their neighbor is the passage's
  side wall.
- **`room-surface-pass-plan.md`**, **`canvas-frames-plan.md`**: no conflict.
