# A geometry library in trivalibs, under the rooms

**Status: plan, 2026-12-27. Nothing built.** The foundation is decided: one
polygon family for 2D and 3D, built directly in trivalibs. The layer above it, a
gallery library, is `gallery-api-plan.md`. Passages between rooms are a
follow-up, `room-passages-plan.md`.

## Goal

The room code contains plain geometry that has nothing to do with rooms:
rectangles, segments, distances, clipping. This becomes a consistent library in
trivalibs, on top of its math types.

- **It reads like a DSL.** Complex models are built from simple primitives, in a
  chain of operations with principled names. The code describes the model.
- **Placement is visible.** A name says which point is anchored
  (`rectFromCenter`), and there are no defaults for position or size.
- **Plain data, type classes, extensions.** Types only hold data, operations are
  extensions. This is the default for all library design, see
  `trivalibs/CLAUDE.md`, _Conventions_.
- **Correct before compatible.** A mistake in the model is fixed where it is,
  not worked around. Breaking changes are fine.

### Goals beyond this plan

1. **Seamless integration with the painter.** What the library builds goes into
   a `Form` without conversion, with any vertex type.
2. **One model for several uses:** building meshes, tracing rays, and physics,
   such as collisions.
3. **Distant: the same concepts in shaders.** See _Keeping the other uses
   possible_.

This plan builds only what the rooms need, which is mostly mesh construction and
2D queries.

## Where it lives

`trivalibs/src/graphics/geometry/`, next to `Quad` and `Triangle`. They become
subtypes of `Polygon`, which is only possible in the same file.

- It does not import the `Painter`. Its results are quads and triangles, which
  trivalibs already turns into geometry for a `Form`.
- It knows no room words: no wall, floor, room side or height above ground.

## Living documentation

`trivalibs/docs/guide/geometry.md`, kept current in the same change as the code.

- **One document:** the goals above, the rules behind the design, and the
  operations by topic, each with a short example. What exists in trivalibs
  already is part of it.
- **Only what exists.** Ray tracing, physics and shaders appear as goals until
  there is code. Gaps go into a short list at the end.

The rooms guide links to it and explains only what is about rooms.

---

## One family of polygons

| Type                     | What it is                                                                                              |
| ------------------------ | ------------------------------------------------------------------------------------------------------- |
| `Segment[T]`             | two vertices                                                                                            |
| `Polygon[T]`             | any number of vertices, a closed outline                                                                |
| `Triangle[T]`, `Quad[T]` | subtypes of `Polygon[T]`, with 3 and 4 vertices                                                         |
| `Region[T]`              | everything on one side of an outline: `outline.inside`, `core.outside`                                  |
| `Arr[Region[T]]`         | what several regions have in common, such as a floor plan with a core; a plain list, no type of its own |
| `Frame`                  | flat coordinates in space: an origin and two axes                                                       |

`T` is the vertex, as in `Quad` today: a vector, or a named tuple with more
fields.

### The vertex decides what is possible

| Vertex has            | Operations                                                                                                |
| --------------------- | --------------------------------------------------------------------------------------------------------- |
| anything              | `edges`, `mapVertices`, `flipped`                                                                         |
| a 2D or a 3D position | `center`, `bounds`, `length`, `closest(point)`, `cleaned`                                                 |
| a 2D position         | `inside`, `outside`, `signedArea`, `containsPoint`, `clipLine`, `hatchLines`, `keepInside`, `keepOutside` |
| a 3D position         | `normal`, `splitByPlane`                                                                                  |

An operation for both returns what the vertex has: `center` is a `Vec2` in 2D
and a `Vec3` in 3D. The compiler offers exactly the operations that fit. For
that to be always decidable, these rules hold:

- **A vertex has one position, 2D or 3D.** It is the vertex itself (`Vec2`,
  `Vec3`, tuples of two or three numbers) or its field named `position`. Other
  fields never count, so `(position: Vec3, uv: Vec2)` is 3D.
- **Without a position** (`Vec4`, `(uv: Vec2)`) only the first row is offered.
- **No mixed lists.** A polygon of `Vec2 | Vec3` has no dimension.
- **Generic code says what it needs:** `[T: Pos2d]`, `[T: Pos3d]`, or
  `[T: Position]` for both. A plain `[T]` gets the first row.
- **With `[T: Position]`, only operations without a vector in their signature
  are offered**, such as `length` and `cleaned`. `center` needs to know the
  dimension.
- **A shared name means the same in 2D and 3D.** What depends on the side one
  looks from, such as `signedArea`, exists in 2D only.

There are exactly two type classes and their union, no abstraction above them:

```scala
abstract class Pos2d[T]:
  extension (t: T) def pos: Vec2

abstract class Pos3d[T]:
  extension (t: T) def pos: Vec3

type Position[T] = Pos2d[T] | Pos3d[T]
```

- Today's `Position[T]` always gives a `Vec3`. Every `[T: Position]` in
  trivalibs (`Mesh`, `buffers.scala`, `shapes.scala`, `splitByPlane`) becomes
  `[T: Pos3d]`.
- **An operation with a vector in its signature has one body per dimension**,
  `center2d` and `center3d`. The shared name `center` is a `transparent inline`
  extension that picks one at compile time, like the CPU/GPU extensions in
  `graphics/lib`. Two plain extensions with the same name do not work: Scala
  does not choose between them by type class.
- **An operation without a vector has one body** and matches on the two classes.

`mapVertices` is not called `map`: a polygon is an array and inherits the
array's `map`, which returns a plain array.

### Building

```scala
Quad.rectFromCenter(center = Vec2(0.0, 0.0), size = Vec2(6.5, 9.5))
Quad.rectFromCorners(min = Vec2(0.0, 0.0), max = Vec2(6.5, 9.5))
Polygon.regular(center = Vec2(0.0, 0.0), radius = 5.0, corners = 6)

// a straight bar between two points
Quad.bar(from = Vec2(-1.3, -1.5), to = Vec2(1.3, -1.5), thickness = 0.25)
```

`size` is a `Vec2`, along x and along y. "Width" and "height" would be wrong
words for a floor plan.

`polygon.cleaned` removes repeated points and points in the middle of a straight
side. It is never called automatically. It is for outlines that are generated or
imported; the builders above are clean by construction.

### From 2D to 3D

A `Frame` converts coordinates. Placing a drawing in space is an ordinary
`mapVertices`:

```scala
val ground = Frame(origin = Vec3.zero, xAxis = Vec3.X, yAxis = Vec3.Z)

val ceilingFace: Polygon[Vec3] = outline.mapVertices(ground.at)
val floorFace = ceilingFace.flipped // the same points, seen from the other side

ground.coordsOf(point) // back to 2D, for example for a hit on a surface
```

The front of a frame is where `xAxis × yAxis` points. With X and Z on the ground
that is down, so a floor needs `flipped`.

A frame has unit axes at a right angle, so lengths stay in meters. It is plain
data, three vectors.

### Regions: one side of an outline

A `Region` is everything on one side of an outline. `inside` and `outside` make
one from a polygon:

```scala
val room = outline.inside // everything within the outline
val aroundCore = core.outside // everything around the core

aroundCore.containsPoint(p) // true around the core, false in it
aroundCore.keepInside(p, margin = 0.5) // stays around the core
aroundCore.edges // all face away from the core

val ceilingRegion = room.mapVertices(ground.at) // the same region in 3D
```

- **Everything a region offers refers to its side.** Nobody has to know how the
  points run, or whether the region was made with `inside` or `outside`.
- **The points are never reordered.** Edge `i` always runs between point `i` and
  the next one, exactly as written. So walls and the art on them can be
  addressed by index. If a room and its core are written in the same order, wall
  `i` of the core faces wall `i` of the room.
- **The side is always written down, and it cannot be wrong.** `inside` and
  `outside` work for points in either order. Where a region is needed, a plain
  polygon does not compile.
- **`edges` face the region:** `a` is left and `b` is right, seen from it. The
  index of an edge does not depend on that.

```scala
class Region[T] private[geometry] (val outline: Polygon[T], val reversed: Boolean)
```

`reversed` says that the region lies on the other side than the order of the
points suggests. `inside` and `outside` calculate it once. The constructor is
only visible in the library, so nobody can set it wrongly by hand. A region is
not a polygon itself; its points are in `outline`.

**This keeps what was decided for the room code**
(`done/grid-ceiling-rooms-plan.md`, _CPU side_;
`done/room-templates-implementation.md`, _What A7 settled_; scaladoc of `Ring`
in `src/utils/room/Plan.scala`):

| Decided then                                                                  | Here                                                                                             |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| the side is an absolute statement, whichever way the points run               | `inside`, `outside`                                                                              |
| the order of the points only decides the index of the walls, never the side   | the same; facing walls of an O-shaped room share an index                                        |
| edges come from closed rings only, never from a loose list                    | operations take regions, not edges                                                               |
| outer and inner corners are recognized while a ring is still a ring           | the same, for every region                                                                       |
| `confine` and `clearOf` are complements, not one function with a switch       | `keepInside`, `keepOutside`                                                                      |
| a point belongs to the plan if a ray crosses its edges an odd number of times | **changed:** it has to be in every region, see _Several regions_, so that partitions may overlap |
| the ring stores `Facing`                                                      | **changed:** it stores `reversed`, because in 3D there is no signed area to compare with         |
| it is called `Ring`                                                           | **changed:** a ring is only the line, a region is the side of it                                 |

- **`inside` and `outside` exist in 2D only.** In space there is no inside
  without a side to look from. A frame carries a region over.
- **`flipped` turns to the other side.** A region only changes `reversed` and
  keeps every index. A polygon has nothing but its points, so there it reverses
  their order. In 3D the order of a polygon says which side is the front.
- A function that mirrors, given to `mapVertices`, also swaps the sides. It
  needs a `flipped` afterwards. A `Frame` never mirrors.

### Plain polygons

A polygon has no side, so its operations mean what the outline encloses. The
order of the points does not matter for them:

| On a polygon                                   | The same as                             |
| ---------------------------------------------- | --------------------------------------- |
| `polygon.containsPoint(p)`                     | `polygon.inside.containsPoint(p)`       |
| `polygon.clipLine(…)`, `polygon.hatchLines(…)` | the same on `polygon.inside`            |
| `polygon.keepInside(p, margin)`                | `polygon.inside.keepInside(p, margin)`  |
| `polygon.keepOutside(p, margin)`               | `polygon.outside.keepInside(p, margin)` |

Only `edges` differs: on a polygon they face the side given by the order of the
points. `keepInside` and `keepOutside` share one body. It runs twice, as today,
so the margin also holds in a corner.

### Several regions

A floor plan is a list, `Arr[Region[T]]`. **It means what all its regions have
in common:** a point belongs to it if every region contains it.

```scala
val plan = Arr(outline.inside, core.outside) // in the room and not in the core
val walkable = plan.concat(Arr(partition.outside))
val open = Arr(columnA.outside, columnB.outside) // open space with two columns
```

- `containsPoint`, `clipLine`, `hatchLines`, `keepInside`, `closest`, `bounds`
  and `edges` exist for a list too.
- **The outlines have no restrictions.** They may touch, overlap, cross, or
  stick out of each other.
- **`closest` is right for every point of the plan.** Hidden parts of an edge
  lie outside the plan, so a visible edge is always nearer.
- **`keepOutside` does not exist for a list.** Outside the plan, the nearest
  edge can be a hidden one. To stay away from several objects, list their
  `outside` regions and use `keepInside`.
- **Two separate rooms are two plans**, because they have nothing in common.
  Connected rooms become one outline, see `room-passages-plan.md`.
- **Where two outlines cross, there is no corner point.** Whatever depends on
  corners, such as an edge fade, does not notice it. If that matters, the
  outline is drawn with the corner.
- To divide a plan with holes into triangles, each hole first has to be
  connected to the outline. Only `room-passages-plan.md` needs that.

---

## What goes where

| Today in the room code            | In the library                                                                 |
| --------------------------------- | ------------------------------------------------------------------------------ |
| `Ring.rect`                       | `Quad.bar`, `Quad.rectFromCenter`                                              |
| points of the hexagon             | `Polygon.regular`                                                              |
| `Ring`, `Facing`                  | `Region`, from `inside` and `outside`; heights belong to the gallery           |
| `Footprint`, `Boundary`, `Edge`   | `Arr[Region]` and its `edges`                                                  |
| `perp`                            | `v.perp`, `v.cross(w)` in the math types                                       |
| `signedArea2`, `bounds`           | `signedArea`, `bounds: (min, max)`                                             |
| `nearest`, `contains`, `clipLine` | `closest`, `containsPoint`, `clipLine`                                         |
| `confine`, `clearOf`              | `keepInside`, `keepOutside`; the gallery adds versions for a camera position   |
| `familyBeams`, the line part      | `hatchLines(dir, spacing, through)`: one line goes through the point `through` |
| `Wall.quad`, `Wall.pointAt`       | `Frame`, and `Quad.fromDimensionsCenter` with a tangent                        |
| `planeQuad`                       | `Quad.fromDimensionsCenter`                                                    |
| `edgeSetDist`, one edge of it     | `segmentDist(p, a, b)`, for CPU and shader                                     |
| `form(faces)` in every template   | `facesToBufferedGeometryWithNormal`                                            |

`containsPoint`, not `contains`: arrays already have one.

**Stays above the library:** everything with a height, a material or a look:
walls, beams, atlases, edge fades, hung art. That is `gallery-api-plan.md`.
`perimeterRing` stays in `columns`.

**Edges run from left to right**, seen from the region. Today that depends on
the order in which the points were written, so whoever uses an edge has to find
out which end is which (`ringFaces` in `columns` does).

---

## Face lists without a `Mesh`

This takes over the to-do _Face-list geometry with face normals, without a
`Mesh`_ from `trivalibs/documents/independent-todos.md`, completely.

**Problem.** Rooms are lists of faces. To get face normals, they are wrapped in
a `Mesh` today, which looks up every corner to find shared positions. Nothing
uses the result. `facesToBufferedGeometry(faces)` skips the `Mesh`, but cannot
write normals.

**Change in trivalibs**

- A second function, `facesToBufferedGeometryWithNormal(faces)`: the same, plus
  a `normal` per vertex, calculated from the corners of each face. The vertex
  type needs a 3D position.
- A separate function instead of a flag, because the result has a different
  vertex type.
- The data is the same as from `MeshBufferType.FaceVerticesWithFaceNormal`.
- **Docs:** face lists become the default for plain faces. `Mesh` is for shared
  positions: smooth normals, compact vertices, `map` / `flatMap`, sections. This
  concerns the comments in `buffers.scala`,
  `docs/guide/sketch-authoring-guide.md` and
  `docs/skills/write-sketch/SKILL.md`.
- The boxes in `examples/geometry3d_scene` use the new function.

**Every `Mesh(faces)` around a plain list is replaced**, not only in the rooms.
Sketches on the room library lose it when they move to the gallery library, the
others afterwards (`gallery-api-plan.md`, _Steps_):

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

The same rule decides for every function here: **is the result kept, or used up
at once?**

| Kind of function                      | Annotation  | Which ones                                                                                                                   |
| ------------------------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| builds something that is kept         | `@noinline` | `Quad.rectFromCenter`, `Quad.bar`, `Polygon.regular`, `mapVertices`, `inside`, `outside`, `bounds`, `clipLine`, `hatchLines` |
| small arithmetic, result used at once | `@inline`   | `perp`, `cross`, `frame.at`, `segmentDist` on the CPU                                                                        |
| loops over many elements              | `@noinline` | `closest`, `containsPoint`, `signedArea`. One call costs little, a copy at every call site is only size                      |

- **The boundary goes around the whole builder**, not only around the innermost
  `Quad(…)`. Otherwise its arithmetic is still copied into the caller.
- **`@inline` is not `inline`.** `@inline` is a request to the linker and costs
  no compile time. Scala's `inline` copies the code during compilation and is
  only for what needs it, such as vertex layouts.
- **Inside loops, remember numbers, not vectors.** A `Vec2` in a `var` that is
  replaced on the way is created as an object in every round. Keep the index and
  the position `t`, and build the point once at the end.
- **`Segment` is a class, not a trait.** With a trait, every `s.a` in a loop
  becomes a method call; with a class it is a plain field.

**Checked** in a `full` link, with `Vec2` only:

- Without the annotation, three calls of a rectangle builder copy its whole body
  into the caller three times. With it, the caller contains three calls.
- `closest` with the best point in a `Vec2` variable was the slowest version on
  Node. With numbers it was about 1.5 times as fast. On Bun the difference was
  smaller.
- Trait or class: the class was about 1.3 times as fast on Node, but up to 1.25
  times slower on Bun. The emitted code is simpler with the class.
- All versions are in the range of today's `nearest`: 0.1 to 0.4 µs for 24
  edges. For one camera per frame this does not matter, for physics with many
  objects it would.

**The two position classes**, in a `full` link: `polygon.center` is a direct
call of the 2D or 3D body. An operation for both costs one `instanceof` per
call.

**Not checked: the cost of reading a position.** It is one more call per vertex,
and today's instance for vectors creates a copy each time. Step 1 measures this
first. Instances for `Vec2` and `Vec3` that return the vertex itself would avoid
the copy; then no operation may change the vector it reads.

---

## Keeping the other uses possible

Nothing here is built now. These rules keep it open:

| Rule                                                        | Why                                                                      |
| ----------------------------------------------------------- | ------------------------------------------------------------------------ |
| The model is a list of faces, before it becomes a `Form`    | drawing and tracing both start from it                                   |
| Every polygon can be divided into triangles and quads       | they have a fixed size, and are simple to intersect                      |
| Every type is plain data: numbers and vectors, no functions | it can be written into a buffer or into shader code                      |
| Normals point to the visible side                           | light depends on it                                                      |
| Operations work on any vertex type with a position          | the same model can carry `uv` for drawing, or only positions for tracing |
| Queries that may run every frame create few or no objects   | physics and tracing ask many times per frame                             |
| `uv` covers a surface once                                  | traced light can be stored where the ambience is baked today             |

`TextureBaker` already gives a shader the position and normal of every texel.
That is where a light ray would start. So traced light could later replace or
multiply the noise in the same bake, without touching the rest of a room.

One thing to know: rooms are built only as far as a visitor can see. Partitions
and beams are open at the top. Light traced from above would fall into them, and
for physics they are no solid bodies.

### A static model inside a shader

The use case to keep open: a room is modeled on the CPU, then written into a
shader as constant data, and a ray tracing loop runs over its faces.

```wgsl
struct Face { origin: vec3f, right: vec3f, up: vec3f, normal: vec3f }
const faces = array<Face, 200>(…);
```

- **The model needs no change for this.** `mapVertices` reduces a vertex to the
  fields the shader needs. `Triangle`, `Quad` and `Frame` have a fixed size and
  fit a struct. `Polygon` has not, so it is divided first.
- **WebGPU accepts it:** a struct like this in a constant array of 200, read by
  a loop index, passes validation. Its speed on a real GPU is not measured.
- **What is missing is in the shader DSL**, which is work in progress itself: it
  has loops, but no custom structs and no constant arrays yet. Adding them is
  not part of this plan.

### One name on both sides

- **The same formula for CPU and shader is possible**, written with single
  numbers. But a shader expression is text, and every reuse of a value repeats
  its text. The shared distance to a segment came out about twelve times as long
  as the hand-written one.
- **Vector operators are not shared.** Only the basics are (`x`, `y`, `dot`,
  `length`); the CPU vectors do not implement the shared operator trait.

So the library follows trivalibs' noise: **one name, one body per side, and a
test for both.** `segmentDist` is the first case, since it already exists twice.

---

## What the prototypes showed

**The polygon family**, against trivalibs' real vector types:

- `Quad` as a subtype of `Polygon` compiles, and shared operations work on both.
- 2D or 3D was decided correctly for `Vec2`, `Vec3`, a tuple of two numbers, and
  named tuples with a 2D or a 3D `position`. `Vec4`, `(uv: Vec2)`, `Vec2 | Vec3`
  and an unbounded `T` got neither.
- Calling an operation of the other dimension does not compile.
- `Region` as above: `inside` and `outside` work for `Quad` too, `edges` and
  `mapVertices` exist for one region and for a list. A plain polygon in the list
  and `inside` in 3D do not compile. For a square room with a square core, wall
  `i` faces wall `i`; with the core written in the other order, its walls keep
  the written order and still look outward.

**The operations**, on an L-shape in both windings, a hexagon and a room with a
rotated partition:

- `closest`, `containsPoint` and `hatchLines` give the same results as today's
  code: 80,000 random points, 48 beam grids.
- `Quad.fromDimensionsCenter` gives exactly today's walls, corners and `uv`.
- **Several regions:** in 200,000 random plans each, for one outline with three
  obstacles, obstacles only, and two crossing outlines, the nearest edge of a
  point in the plan was never a hidden one.

## Steps

Only trivalibs changes here. No sketch is touched, and all of them still compile
after every step. The room code follows in `gallery-api-plan.md`, whose _Steps_
give the order across all plans.

| #   | Step                                                                                                                                                                                                                                   | Check                                                                                                                                                                                                                                                                                                                                 |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `Pos2d` / `Pos3d` / `Position`, the polygon family with `Region`, alone and in lists, `Frame`, `perp` and `cross` for `Vec2`; the methods of `Plane` become extensions; `docs/guide/geometry.md`. First the cost of reading a position | unit tests in 2D and 3D, plans with outlines that touch, cross and stick out, also for what must not compile; the tests of `test/room/` for rings, corners, `confine` and `clipLine` carried over; the index of every edge for both orders of the points; in a `full` link, builders stay calls and loops create no objects per round |
| 2   | _Face lists without a `Mesh`_: the function, its docs and example                                                                                                                                                                      | the same data as through a `Mesh`, for quads, triangles and both mixed; `bun run check` and `bun run test`                                                                                                                                                                                                                            |
| 3   | Docs: `geometry.md` complete, `CLAUDE.md` in trivalibs                                                                                                                                                                                 | snippets compile                                                                                                                                                                                                                                                                                                                      |

## Relation to other plans

- **`gallery-api-plan.md`** builds on this: rooms, surfaces, beams, hung art.
- **`room-passages-plan.md`** builds on this. A wall with a door is an
  `Arr[Region]`, so its own quad operations need another look.
- **`view-dependent-arris-plan.md`** comes after the gallery plan, which builds
  on this.
- **`form-attributes-plan.md`** is independent.
