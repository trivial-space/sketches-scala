# A gallery library on top of the geometry

**Status: plan, 2026-12-27, adapted to the finished work in trivalibs
2026-12-30. Steps 1 and 2 are done.** Decided: the three packages and everything
in them. Names are looked at again once there is a working implementation in
use. What an older version of this plan wanted instead is kept in short notes,
_Earlier idea_. Builds on the geometry library in trivalibs, which is done:
`../../trivalibs/docs/guide/geometry.md`, plan in
`../../trivalibs/documents/done/geometry-core-plan.md`.

## Goal

A second DSL layer, for the domain: rooms, walls, ceilings, hung art. The code
of a sketch should read like a description of the space.

- **Every part works without the others.** A room is a shortcut, never a
  requirement. A sketch can replace one step and keep the rest.
- **No look decision.** Tints, noise, light and arrangement stay in the sketch.
- **Correct before compatible.** Breaking changes are fine.

## Three packages

| Package                     | Contains                                                                     | May use                            |
| --------------------------- | ---------------------------------------------------------------------------- | ---------------------------------- |
| `sketchlib.gallery.space`   | `Room`, `Block`, `Wall`, `Surface`, `Beam`, walking, passages: geometry only | trivalibs' math and geometry       |
| `sketchlib.gallery.shading` | edge fades, grime, baking a surface, atlases, `repeating`                    | `space`, the painter, `utils.bake` |
| `sketchlib.gallery.art`     | hung pieces and their shadows                                                | `space`, the painter, `utils.bake` |

- **`space` never uses the other two**, and never the painter or the shader DSL.
  So it can be tested without a GPU and used for tracing and physics.
- **`shading` and `art` do not know each other.** They meet in a panel: `art`
  draws shadows onto any panel, whoever made it.
- `TextureBaker`, bloom and the mirror are not about galleries. They stay in
  `sketchlib.utils`.

**Types only hold data, operations are extensions** (`trivalibs/CLAUDE.md`,
_Conventions_). The exceptions own a pipeline and live in `utils.bake`:
`TextureBaker` and `Compositor`.

- **Plain classes, no case classes.** In a release build of `hex-partitions`,
  turning the eight case classes of the room code into plain ones saves 25 of
  643 kB, 3 of 93 kB compressed. `val` or `var` makes no difference.
- **Changing a space in a running sketch is possible:** `Room` and `Block` have
  mutable fields. Walls, surfaces and beams are calculated from them once and do
  not follow. After a change they are calculated again, together with their
  forms and bakes.
- **Host code cannot read the fields by name**, because a release build shortens
  them. A sketch offers the host functions with plain numbers and strings, such
  as `setHeight(4.2)`.

---

## `space`: the room

```scala
val hexagon = Polygon.regular(center = Vec2(0.0, 0.0), radius = 5.5, corners = 6)

val room = Room(plan = hexagon, height = 5.18)
  .withBlock(
    Quad.rectFromCenterLine(start = Vec2(-3.7, -1.6), end = Vec2(-0.1, -1.6), width = 0.25),
    height = 2.5,
  )
  .withBlock(
    Quad.rectFromCenterLine(start = Vec2(0.1, 1.6), end = Vec2(3.7, 1.6), width = 0.25),
    height = 2.5,
  )

room.floor    // Surface, facing up
room.ceiling  // Surface, facing down, at the room's height
room.walls    // Arr[Wall], one per edge of the plan
room.allWalls // the same, followed by the walls of every block
room.wallsByRegion // Arr[Arr[Wall]], one list per outline and core

room.keepInside(cam.pos, margin = WallClearance)
```

This is the space of `hex-partitions`, without its beams.

### What a room holds

| Type    | Fields                     | What it is                                                              |
| ------- | -------------------------- | ----------------------------------------------------------------------- |
| `Room`  | `plan`, `height`, `blocks` | the plan is a list of regions, `Arr[Region[Vec2]]`                      |
| `Block` | `outline`, `height`        | anything solid that stands in the room: a partition, a column, a plinth |

Nothing else: no material, no beams, no art, no camera. `withBlock` returns a
new room and leaves the old one as it is.

**A room takes a polygon, a region or a list of regions.** The type decides what
happens:

```scala
Room(hexagon, height = 5.18)                              // a polygon: its inside
Room(outline.inside, height = 5.5)                        // a finished region
Room(Arr(outline.inside, core.outside), height = 5.5)     // with a hole
```

- **The polygon is a shortcut on purpose.** The geometry library has none,
  because a polygon has no side. A room does: it is always the space inside its
  outline. In the same way, a block always counts as `outside`.
- **A room always has walls around it.** So a plan without an `inside` region
  stops with an error, a single `outside` region too. Open space is never a
  room, see _Without a room_.
- **Three overloads, not one function that looks at the value.** In JS a polygon
  and a list are both arrays, so only the compiler can tell them apart. For the
  same reason the overloads need a `@targetName`.

**`height` ends where the ceiling begins.** With a flat ceiling that is the
ceiling, with beams it is their underside. Today the walls of a beam room end
below `RoomHeight`, and every sketch calculates `WallTopY` for that. With this
rule walls always reach the room's height, and a ceiling is whatever lies on top
of them.

**A hole in the plan is not a block.**

|                                 | Hole in the plan            | Block                          |
| ------------------------------- | --------------------------- | ------------------------------ |
| Example                         | the core in `l-room`, later | partition, column, plinth      |
| Height                          | always the full room        | its own, up to the full height |
| Beams                           | stop at it                  | run over it                    |
| Walking, dirt line on the floor | blocked, has a line         | blocked, has a line            |

**A block is never higher than the room.** One of full height ends at the
underside of the beams, so they lie on top of it, like on a column. What goes up
_through_ the ceiling is not a block but a hole in the plan. So the height of a
block never decides about the beams. Today it does, which is wrong for a column;
`columns` works around it.

`room.walkable` is the plan plus the `outside` regions of the blocks. It
replaces `floorBoundary`. `room.plan` replaces `ceilingBoundary`.

**Blocks may touch, overlap, or reach into a wall** (trivalibs' `geometry.md`,
_Several regions_). Two things to know:

- A partition that joins a wall should reach a little into it. If it ends
  exactly on the wall, two faces share one plane and flicker.
- The edges do not fade where it meets the wall, because there is no corner
  point. For that, the partition is drawn as part of the outline.

### Walls and surfaces

| Type      | Fields                                                                                                                             | What it is                                  |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `Wall`    | `edge`, `bottomY`, `topY`, for each end the normal of the neighbor wall and whether it is an outer corner, whether the top is free | one side, seen from the room, left to right |
| `Surface` | `frame`, `size`, `faces`                                                                                                           | anything flat that gets a texture           |

```scala
wall.surface                                        // everything flat ends up as a Surface
wall.pointAt(fromLeft = 1.2, heightAboveFloor = 1.55)

surface.texSize(texelsPerMeter = 64.0)              // replaces eight copies
surface.faces                                       // flat, in meters from the lower left corner
surface.inSpace                                     // the same faces with position and uv
surface.inSpace(v => WallVertex(v.position, v.uv, edges)) // or with own vertices
```

**Walls are made from whole regions**, because a wall knows its neighbors, and a
single edge does not:

```scala
wallsOf(room.plan, bottomY = 0.0, topY = room.height)
wallsOf(Arr(partition.outline.outside), bottomY = 0.0, topY = 2.5)
```

- `room.walls` and `block.walls` use this. The edges of a region face it, so
  every wall looks at the visitor.
- **A wall runs from left to right**, seen by the visitor: `edge.a` is left.
  That is decided here and not in the geometry, because it follows from how a
  plan lies in the room, with x to the right and its y along +Z.
- **The index of a wall follows the points as written**, never their direction.
  `room.walls` lists the regions one after the other, `room.wallsByRegion` keeps
  them apart. In an O-shaped room, facing walls have the same index:

  ```scala
  val outer = room.wallsByRegion(0)
  val core = room.wallsByRegion(1)
  for i <- 0 until 4 do
    hang(outer(i), core(i)) // two pieces that face each other
  ```

- **`wall.fromLeft(point)`** gives the place of a point along a wall. Facing
  walls have left and right swapped, because the visitor turns around between
  them. So a piece that is not centered finds its opposite place with
  `core(i).fromLeft(outer(i).pointAt(2.0, 1.5))`.
- A single wall is possible: `Wall(…)` with all fields, so its two ends are
  given by hand.
- A wall can start above the floor, a known gap (raised walls, tables).
  `heightAboveFloor` still counts from the floor of the room, not from the lower
  edge of the wall.

**Surfaces:**

- **Every surface is read the same way:** from the front, its frame starts at
  the lower left corner, x runs to the right, y up. `uv` covers it once, `v`
  runs down.
- **On the floor**, right is +X and up is −Z, so `v` runs along +Z. On the
  ceiling, right is +X and up is +Z. Both follow from the front looking into the
  room.
- **`faces` stay flat until the end:** `Quad[Vec2]` and `Triangle[Vec2]`, in
  meters on the surface. `inSpace` places them with `frame.at` and calculates
  the `uv` from the place on the surface. So a face is cut in meters, a new
  corner needs no interpolation, and neighbors share their corners exactly.
- **`inSpace` takes a function for own vertices**, a named tuple or a class
  (trivalibs' `geometry.md`, _Named tuple or class_). Values per wall, such as
  `edges`, go onto the vertices that way, without a second form.
- **`faces` can be less or more than one rectangle.** A door leaves out a part,
  an exact floor consists of several faces. `frame`, `size` and `uv` stay the
  same, so a bake does not change.
- **`room.floor` and `room.ceiling` are the rectangle around the plan**, as
  today; the walls hide what is too much. Exact ones come with
  `room-passages-plan.md`, which needs them. For plans with right angles,
  `toRects` (step 3a) already makes them, also with a core.

_Earlier idea:_ `faces` were finished faces in space, and their vertex type was
left open. Every later cut would have had to interpolate all fields, and own
fields would have meant building the faces again.

### Every face looks into the room

Today floors are built looking down and ceilings looking up, and the cull modes
hide it. Seen from above, the `uv` of a floor is mirrored too. Three of the six
sides of a hung piece look inward. For drawing it does not matter, for light and
physics it does. In the new packages every face looks to its visible side.

- Reading a repeating ground becomes `wp.xz / TileWorld`. `open-space` and
  `gradients` lose their `-wp.z`. `columns` already reads its slabs that way,
  which does not match today's bake.
- The floor's `CullMode.Front` becomes `Back`. Walls and everything else in the
  mirror keep `None`, because a reflection turns faces around, until the mirror
  itself corrects that (_Steps_).
- The normal is part of the noise, so the pattern on floors and ceilings changes
  once. That is accepted.

### Without a room

```scala
val partition = Block(Quad.rectFromCenterLine(start = …, end = …, width = 0.2), height = 3.0)
partition.walls
partition.keepOutside(cam.pos, margin = WallClearance)

Surface.floor(bounds, y = 0.0)
Surface.ceiling(bounds, y = 3.0)
Surface.ceiling(bounds, y = 6.0, overhang = 1.2) // wider on every side, in meters
```

- `open-space` and `gradients` are a `Block` and a floor, without a `Room`.
- `Arr[Block]` has `keepOutside` too, for several objects in the open. It is the
  geometry's `keepInside` for their `outside` regions.

**The floor of a room is at `y = 0`.** This is a convention of this layer, not
of the geometry. A `Surface` or `Wall` can be built at any height.

### Walking

`room.keepInside` and `block.keepOutside` both use the geometry's `keepInside`:
a room with its plan, a block with `outline.outside`. The versions here take a
camera position and leave its height alone. Today they also set the eye height,
which is only needed because the camera controller can fly. The controller
decides that instead, with a new parameter in trivalibs:

```scala
val controller =
  BasicFirstPersonCameraController(cam, input, speed = 1.0, fly = devMode)

// per frame
controller.update(tpf)
cam.pos = room.keepInside(cam.pos, margin = WallClearance)
```

Without `fly`, Space and Shift do nothing, and the camera keeps the height it
was created with.

### Beams

A beam lies on the walls: `bottomY` is normally `room.height`.

```scala
val grid = BeamGrid.square(spacing = 0.5)
val profile = Vec2(0.10, 0.32) // width, height

val outline = Quad.rectFromCenter(center = Vec2(0.0, 0.0), size = Vec2(6.5, 10.0))
val room =
  Room(outline.inside.snapTo(grid, beamWidth = profile.x), height = 5.18)

val beams =
  grid.beamsOver(room.plan, profile, bottomY = room.height, stagger = 0.0006)
```

**A grid is a value of its own**, an `Arr[BeamFamily]`. Plan, beams and shader
read the same one.

- `BeamFamily(dir, spacing, through)` is a set of parallel lines. One of them
  goes through the point `through`, by default the origin.
- `BeamGrid.square(spacing)` has two directions, `BeamGrid.triangular(spacing)`
  three. Any other list works as well.
- `stagger` puts each family a little lower than the one before. Otherwise the
  undersides share one plane at every crossing and flicker. The value has to
  grow with the size of the space.

**Two ways to get a beam along every wall:**

|                  | `plan.snapTo(grid, beamWidth)`                                 | `beamsAlong(plan, profile, bottomY)` |
| ---------------- | -------------------------------------------------------------- | ------------------------------------ |
| What it does     | moves each wall to the nearest beam, by half a spacing at most | adds one beam along each wall        |
| Size of the room | changes a little                                               | exactly as written                   |
| Which plans      | moves only walls parallel to a family, leaves others           | any                                  |
| Shown in         | `grid-canvases`, `l-room`                                      | `hex-partitions`                     |

- **`snapTo` is an extension of this package** on `Region[Vec2]` and on lists of
  them. The geometry library knows nothing about beams. It returns new regions
  with the same number of points.
- It replaces `snapHalfExtent` and `snapWall` with its `inwardSign`: the edges
  of a region already face the room.
- A wall that would vanish or turn around stops with an error.

**Everything returns an `Arr[Beam]`.** A sketch can add its own beams, or build
the whole list itself. The functions take a plan, not a room. `columns` needs
that: the half columns in its walls are part of the outline, but its beams run
over them. It passes a plain rectangle.

### The light plane

An ordinary ceiling, higher up and wider than the room:

```scala
val lightY = room.height + profile.y + CofferDepth
val light = Surface.ceiling(
  room.plan.bounds,
  y = lightY,
  overhang = grid.overhangAt(lightY, profile, bottomY = room.height),
)
```

Its border must never be visible. How far it has to extend depends on what
limits the view:

| Above the walls | Function                               | Limit                                                                                                    |
| --------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| open ceiling    | `room.overhangAt(y, eyeY)`             | the top of the wall, seen from the other end of the room: `(y − height) / (height − eyeY) × longer side` |
| a beam grid     | `grid.overhangAt(y, profile, bottomY)` | one opening: `(y − top of the beams) × width of the opening / height of the beams`                       |

- The longer side is that of the surrounding rectangle.
- Behind a grid neither the size of the room nor the height of the eye matters.
  It needs two directions. Along parallel beams the view is open, and the
  function for the open ceiling applies.
- `columns` gains most: about 43 m instead of 168 m. Its far plane follows from
  this value, so the depth gets more precise as well.

### Do the existing rooms fit?

| Sketch           | Plan                      | Blocks           | What gets simpler                                      |
| ---------------- | ------------------------- | ---------------- | ------------------------------------------------------ |
| `grid-canvases`  | rectangle                 | none             | `WallTopY`, `snapHalfExtent`                           |
| `l-room`         | six points, later a core  | none             | `WallTopY`, `snapWall`                                 |
| `hex-partitions` | `Polygon.regular`         | two partitions   | separate wall lists, `Facing`                          |
| `open-space`     | no room                   | one, on its own  | `Facing`                                               |
| `columns`        | outline with half columns | the free columns | `ringFaces`: a wall knows its outer corners; far plane |

This is a comparison on paper, not a prototype.

### Checked

**Compiled and run**, with a stand-in for `Surface`: `inSpace` with and without
own vertices. The floor of an L with a core, from `toRects`, has the exact area,
faces up, and its `uv` covers the surrounding rectangle once.

With numbers only:

- `snapTo` gives the same walls as today for 20,000 boxes and 20,000 L-shapes,
  the L in both directions. A hexagon can snap too: 5.77 m instead of 5.50 m,
  and a beam of the grid touches all six walls.
- The overhang is enough. Open ceiling: a box, a hexagon, an L and a rotated
  box. Grid: 1 to 3 million free lines of sight, `grid-canvases` needs 1.15 m
  and gets 1.25 m, `hex-partitions` 0.97 m and about 1.6 m. `columns` is only
  calculated.

---

## `shading`: surfaces and ambience

What a room looks like stays in the sketch: `roomNoise`, the tints and all
numbers. The package only takes over what is the same everywhere.

**Rule: a helper shortens exactly one step, returns an ordinary painter object,
and its doc comment shows the longer version it replaces.** So every line of a
sketch can be replaced on its own, and nothing has to be looked up in the
library first.

### A wall, step by step

```scala
val Fades: EdgeFades = (floor = 0.08, ceiling = 0.08, corner = 0.08, arris = 0.03)

// 1. what the wall texture looks like; the uniforms belong to the sketch
type WallU = (edges: FragmentUniform[Vec4], tint: FragmentUniform[Vec3])

val wallBaker = TextureBaker[WallU](p): ctx =>
  val wp = ctx.in.worldPos
  val edge = edgeFade(ctx.in.uv, ctx.bindings.edges)
  Block(
    ctx.out.color := vec4(
      ctx.bindings.tint * roomNoise(wp, ctx.in.normal, edge) * grime(wp.y, wp),
      1.0,
    ),
  )

// 2. how a finished texture is drawn; or your own p.shade[…]
val wallShade = defaultSurfaceShade(p)

for wall <- room.allWalls do
  val form = wall.surface.form(p)

  // 3. render the texture once
  val wallTex =
    wallBaker.bakeWith(form, wall.surface.texSize(TexelsPerMeter)): shape =>
      shape.bind("edges" := wall.edgeScale(Fades), "tint" := WallTint)

  // 4. put the wall into the scene
  shapes.push(
    p.shape(form, wallShade, cullMode = CullMode.None)
      .bind("samp" := sampler, "tex" := wallTex),
  )
```

A room without uniforms of its own replaces part 1 by the ready-made baker:

```scala
val wallBaker = EdgeFadeBaker(p): (wp, normal, edge) =>
  vec4(vec3(WallTint) * roomNoise(wp, normal, edge) * grime(wp.y, wp), 1.0)
```

It is part 1 with `(edges: FragmentUniform[Vec4])` as its only uniform, and
returns an ordinary `TextureBaker`. In part 3 only the `tint` is no longer
bound, the rest stays the same.

Floors use `TextureBaker` directly, with the distance to the plan:

```scala
val floorBaker = TextureBaker(p): (wp, normal, _) =>
  val dist = edgeDist(wp.xz, room.walkable)
  val edge = dist.smoothstep(0.0, Fades.floor)
  vec4(vec3(FloorTint) * roomNoise(wp, normal, edge) * grime(dist, wp), 1.0)

val floorForm = room.floor.form(p)
val floorTex = floorBaker.bake(floorForm, room.floor.texSize(TexelsPerMeter))
```

| New                          | What it does                                                                                             |
| ---------------------------- | -------------------------------------------------------------------------------------------------------- |
| `edgeFade(uv, edges)`        | shader function: 0 at the four sides of a rectangle, 1 away from them                                    |
| `wall.edgeScale(Fades)`      | the `Vec4` for it: length ÷ fade width, for left, right, bottom, top                                     |
| `EdgeFadeBaker`              | a `TextureBaker` whose shader gets `edge` directly                                                       |
| `defaultSurfaceShade(p)`     | an ordinary `Shade` that only shows a texture, bound as `samp` and `tex`; `vp` comes from the panel      |
| `surface.form(p)`            | the `Form` of `surface.inSpace` with its normals; here and not in `space`, which knows no painter        |
| `edgeDist(xz, plan)`         | meters to the nearest edge of a plan; today's `edgeSetDist`                                              |
| `signedEdgeDist(xz, plan)`   | the same, negative outside the plan; for a baked distance, see below                                     |
| `grimeExp`, `grimeSmooth`    | move here from `shaders.room`                                                                            |
| `baker.bake(form, size)`     | in `TextureBaker`, for a baker without uniforms: renders and returns the panel; replaces `baker(…)`      |
| `baker.bakeWith(form, size)` | in `TextureBaker`, for a baker with uniforms: prepares, lets the sketch bind, renders, returns the panel |

- **A form with own vertices is written out**, with the functions of trivalibs.
  `surface.form(p)` cannot take a vertex function, because a function for any
  vertex type does not compile there. The bake accepts this form as well, it
  ignores further fields:

  ```scala
  p.form(geometry = facesToBufferedGeometryWithNormal(
    wall.surface.inSpace(v => WallVertex(v.position, v.uv, wall.edgeScale(Fades))),
  ))
  ```

- **A bake is 8-bit by default** and cuts off everything above 1. What glows,
  such as the light plane, is baked with `format = TextureFormat.Rgba16Float`.
- **One value per side instead of a fixed set of uniforms.** `edgeFade` only
  needs length ÷ fade width. So it needs a single `Vec4`, and the sketch decides
  what the uniform is called and what else it binds.
- **A wall fades towards its own four sides.** It knows what each one is: floor,
  ceiling, inside corner, outer edge. Today `edgeFade` searches all corners of
  the plan for every texel, and the sketch passes the height and the kind of the
  upper edge by hand. `topY`, `topFade`, `withTop` and `cornerDist` are not
  needed anymore.
- **An open top uses `arris`**, because it is an outer edge like any other.
- **Where two fades meet, the smaller value counts**, baked and live. Only
  `columns` multiplies them today.
- **`bake` and `bakeWith` are the normal way.** `prepare` stays for special
  cases, such as layers on top of the bake before it is rendered. Two names,
  because Scala does not allow two versions of one name that both have default
  parameters (`format`, `mips`, `clearColor`). `bake` does not exist on a baker
  with uniforms. A single uniform that is left out in `bakeWith` is not noticed
  by the compiler.
- **A texture that is too large stops with an error.** Today nothing is drawn,
  and only the browser console says why. The check sits in `TextureBaker`, so
  every bake has it.
- **`edgeFade` needs a `uv` that covers the wall once.** `columns` puts several
  walls into one texture; `SurfaceAtlas` gives them a second one, `surfaceUv`.
- **`edgeDist` works for every list of regions**, not only for plans. On a wall,
  in meters, it gives the distance to a door (`room-passages-plan.md`).

### What to replace for what

| To change                                 | Replace                                            |
| ----------------------------------------- | -------------------------------------------------- |
| how the texture looks                     | the shader in part 1                               |
| the fade of one wall                      | the `Vec4` bound to `edges`                        |
| how a wall is drawn, e.g. fading far away | `defaultSurfaceShade(p)` by a `p.shade[…]`         |
| what is on the wall, e.g. shadows of art  | the panel bound to `tex`                           |
| hard or soft outer edges by viewpoint     | the bake and the shade, see _Fading while drawing_ |

The default shade only asks for `position` and `uv` and draws any form that has
them, so the form of the bake is used again (`form-attributes-plan.md`). The
three room templates, `canvases` and `base` contain this shade today
(`texturedShade`). `open-space`, `gradients` and `columns` need more and keep
their own.

### Ceilings and beams

**A flat ceiling needs nothing new:** `room.ceiling`, `TextureBaker` and
`edgeDist` to the plan. Glowing strips are part of its shader. The same goes for
the light plane, whatever it shows; both use `defaultSurfaceShade`. If they
glow, the bake needs a float format, see above.

**All beams share one texture**, a `SurfaceAtlas` (next section). What it looks
like stays in the sketch:

```scala
val atlas = SurfaceAtlas(
  beamStrips(beams, room.plan),
  texelsPerMeter = Vec2(TexelsPerMeter, BeamCrossTexScale),
)
val beamForm = atlas.form(p)

val beamBaker = TextureBaker(p): (wp, normal, uv) =>
  val fromEdge = beamFromEdge(atlas.across(uv), profile)
  val joint = beamJoints(wp.xz, grid, room.plan, profile.x, ArrisSoften)

  val underside =
    1.0 - fromEdge.smoothstep(ArrisSoften * (joint - 1.0), ArrisSoften)
  val towardsLight = (fromEdge / profile.y).clamp01
  val tint = vec3(WallTint)
    .lerp(BeamSideTopTint, towardsLight)
    .lerp(CeilTint, underside)

  val edge = (fromEdge.abs.min(profile.y - fromEdge) * (1.0 - underside))
    .smoothstep(0.0, BeamEdgeFade)
  val noise = roomNoise(wp, normal, edge)
  val lit = noise + (1.0 - noise) * (towardsLight * BeamTopGlow)
  vec4(tint * lit, 1.0)

val beamTex = beamBaker.bake(
  beamForm,
  atlas.texSize,
  clearColor = (CeilTint.x, CeilTint.y, CeilTint.z, 1.0),
)
```

| New                             | What it does                                                                                                      |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `beamFromEdge(across, profile)` | meters from the lower edge of the beam: positive up the side, negative across the underside                       |
| `beamJoints(xz, grid, plan, …)` | 1 where a crossing beam or the wall continues the underside, 0 in the open                                        |
| `family.centerDist(xz)`         | meters to the nearest center line of a family; also for patterns on the grid, such as the light pools in `l-room` |

- **One distance instead of two.** `beamFromEdge` replaces `soffitCenterDist`
  and `crossEdgeDist`. Underside, brightness towards the light and the edge fade
  all follow from it. `columns` uses it while drawing.
- **`beamJoints` is about correctness, not look:** without it bright lines
  appear across every crossing and along every wall. Darker crossings, as in
  `hex-partitions`, stay in the sketch and use `centerDist`.
- **A side that points out of the plan is left out**, as today.
- **All beams of an atlas have the same profile.** Other profiles get an atlas
  of their own.

### Several surfaces in one texture

`SurfaceAtlas` replaces `BeamAtlas` and the wall strips of `columns`. Both do
the same: they unroll neighboring surfaces and put them into one texture. For a
beam these are side, underside and side, for `columns` several walls in a row.

```scala
val beamAtlas =
  SurfaceAtlas(beamStrips(beams, room.plan), texelsPerMeter = Vec2(64.0, 128.0))
val wallAtlas =
  SurfaceAtlas(wallStrips(room.walls), texelsPerMeter = Vec2(16.0, 16.0))

val beamForm = beamAtlas.form(p) // the same form for the bake and the scene

// with own values on the vertices
class WallVertex(
    val position: Vec3,
    val uv: Vec2,
    val surfaceUv: Vec2,
    val edges: Vec4,
)
val wallForm = p.form(geometry = facesToBufferedGeometryWithNormal(
  wallAtlas.inSpace((wall, v) =>
    WallVertex(v.position, v.uv, v.surfaceUv, wall.edgeScale(Fades)),
  ),
))
```

- **A strip is a list of surfaces that touch each other.** They stay neighbors
  in the texture, so there is no seam at their common edge.
- **`uv` is the place in the texture**, so bakes and `defaultSurfaceShade` work
  unchanged. Every vertex also has `surfaceUv`, which covers each surface once.
- **`inSpace` takes a function for own vertices**, as for a `Surface`. It also
  gets what the strip was made of, here the wall. So a shade can call
  `edgeFade(surfaceUv, edges)`, and the values of `view-dependent-arris-plan.md`
  are two more fields. Beams need none, their fade comes from `beamFromEdge`.

  _Earlier idea:_ `wallStrips(walls, Fades)` put `edges` on every vertex by
  itself. That made walls and beams two cases inside the atlas, and every
  further value would have changed the library.

- **`atlas.across(uv)`**: meters across the strip. All strips of an atlas have
  the same width.
- **Only some surfaces** can go into a form, chosen by a second parameter of
  `form` and `inSpace`. `columns` needs it: walls with a painting are drawn one
  by one.
- **Several strips fit in one row.** `BeamAtlas` uses a row per beam, and above
  8192 texels the grid disappears:

| Hexagon, radius  | Beams | One row per beam       | `SurfaceAtlas` |
| ---------------- | ----- | ---------------------- | -------------- |
| 5.5 m (template) | 57    | 704 × 5415             | 1728 × 1710    |
| 11 m             | 111   | 1408 × 10545, too tall | 3456 × 3420    |
| 20 m             | 195   | 2560 × 18525, too tall | 6144 × 6175    |

Between strips that do not touch there has to be a small gap in the color of the
surroundings, otherwise they mix in the smaller mip levels.

### Distance to the walls in large spaces

`edgeDist` tests every edge of the plan. In a bake that is fine, per pixel in
the scene it is too slow for `columns`, which uses `latticeDist` instead: fast,
but only for a regular grid of columns.

**A baked distance works for any plan** and stays sharp at a low resolution,
because a distance changes evenly. It needs `signedEdgeDist(xz, plan)`, negative
behind a wall; the rest is an ordinary bake into a float texture. One channel is
enough (`TextureFormat.R16Float`), a quarter of the default. At 16 texels per
meter, 99 % of the points near a wall are off by less than 2 mm, and at the
corners of columns by less than 13 mm. The fades of `columns` are 30 cm wide.

### Open spaces

- **Repeating textures:** `snapScale` moves to `gallery.shading` as
  `repeating(wantedScale, tileSize)`. It returns the scale and the period with
  which a noise repeats without a seam:
  `period = (tileSize * wantedScale).round.toInt.max(1)`,
  `scale = period / tileSize`. In 2D the extended noise needs an even period
  along y. It is not in trivalibs, because only baked surfaces need it.
  Materials stay in the sketch.
- **Fading into the distance stays in the sketch.** It is a look decision and a
  few lines. Hung pieces can fade as well, because their shade is in the sketch.
- **Light that depends on the place stays in the sketch**, as a function like
  `light(wp, normal)`, multiplied into the material while drawing. A bake holds
  no light, unless the light never moves. A dark space with single lights is
  planned as a template (`../rooms/open-work.md`).

### Floors

**The library has no finished floor shade.** The plain floor of today is not a
result yet. Later floors get materials such as wood or marble, and noise that
scatters the reflection; `columns` with its stone slabs is a first step. So the
shade of a floor is always written in the sketch.

It has three separate inputs:

| Input      | What it is                                      | Comes from                                       |
| ---------- | ----------------------------------------------- | ------------------------------------------------ |
| ambience   | noise, dirt along the walls                     | a bake of `room.floor`, like any other `Surface` |
| material   | slabs, wood, marble                             | the sketch, usually a repeating texture          |
| reflection | color, and in alpha the distance from the floor | the mirror                                       |

- **The bake never contains the material.** Then a material can be added without
  touching anything else, and has its own resolution.
- **The mirror keeps returning the distance** along with the color. Scattering
  needs it: the displacement has to grow with it, see `../rooms/open-work.md`.

### Fading while drawing

`edgeFade` is not tied to baking. In the shade of the scene it takes one more
value per side, how visible the neighbor face is:

```scala
edgeFade(uv, edges)             // fixed widths
edgeFade(uv, edges, visibility) // = edgeFade(uv, edges / visibility)
```

|                     | While baking             | While drawing                                                |
| ------------------- | ------------------------ | ------------------------------------------------------------ |
| The texture holds   | the finished color       | two brightness values: open wall and at an edge              |
| `edges` is bound on | the shape of the bake    | the shape in the scene                                       |
| Shade in the scene  | `defaultSurfaceShade(p)` | the sketch's own                                             |
| Also needed         | nothing                  | `eye`, `wall.outerSides`, `wall.neighbors`, `edgeVisibility` |

A sketch decides this per wall. `view-dependent-arris-plan.md` has the details.

### Keeping traced light and physics possible

Nothing here is built now.

- **Traced light fits into the same bake.** `TextureBaker` already gives a
  shader the position and normal of every texel, and that is where a light ray
  would start. So traced light could later replace or multiply the noise,
  without touching the rest of a room.
- **So `uv` covers every surface once.** Then each point of a wall has its own
  texel, and the light can be stored where the ambience is baked today.
- **A whole room can be written into a shader** as constant data, for a loop
  that traces rays through its faces. WebGPU accepts a constant array of 200
  structs with four vectors each, read by a loop index; the speed on a real GPU
  is not measured. The shader DSL has loops, but no custom structs and no
  constant arrays yet.
- **Rooms are built only as far as a visitor can see.** Partitions and beams are
  open at the top. Light traced from above would fall into them, and for physics
  they are no solid bodies.

### Checked

- **Numbers**, 4,000 points per wall: a box, a hexagon with two partitions and
  an L in both directions give exactly the fade of today. The only difference is
  a partition that stands almost at a wall. Today it leaves a mark in the noise
  of that wall, which is wrong.
- **Compiled** against the real library, with simple stand-ins for `Wall` and
  `Surface` and without `roomNoise` and `grime`: the four parts for a wall,
  `EdgeFadeBaker`, `bake`, `bakeWith` and the fade while drawing. A wrong name
  or type in `bind` is a compile error.
- **Beams:** the shader above compiles too, without `roomNoise`. `beamFromEdge`
  gives the same distances as today. `underside` as one line is the same in the
  open and at a joint; in the short transition between them it differs by up to
  0.1.
- **Atlas and baked distance:** the sizes and errors are calculated. A shade
  with `surfaceUv` and `edges` compiles, and so does `repeating`. Vertices from
  a function, for a surface and for an atlas of walls, compile with stand-ins:
  the same form goes into a `TextureBaker` and into two shades that read
  different fields. How the strips are packed has no prototype yet.
- **Not rendered yet.**

---

## `art`: hung pieces

There is no `Hanging` class anymore. It owned the shade of the pieces, so a
sketch could not change it, and it kept piece and shadow together through two
values that had to be converted. Now a piece is data, and everything else is an
ordinary painter object.

### A piece, step by step

```scala
// once
val pieceShade = defaultPieceShade(p)
val shadowShade = defaultShadowShade(
  p,
  ShadowFade(sides = 0.10, top = 0.07, bottom = 0.27, drop = 0.025),
)
val composite = Compositor(p)

// 1. what hangs where, in meters
val piece = Piece(
  wall,
  size = Vec2(1.0, 1.3),
  depth = 0.08,
  centerFromLeft = 2.0,
  centerHeight = 1.55,
)
val model = p.binding(piece.pose)

// 2. draw it
val shape = p
  .shape(piece.form(p), pieceShade)
  .bind("model" := model, "samp" := p.samplerLinear, "tex" := image)

// 3. its shadow: one layer per wall, one entry per piece
val shadows = p
  .layer(shadowShade, blendState = BlendState.Multiply)
  .bind("wall" := wall.surface.uvToWorld)
shadows.instances.add("model" := model, "size" := piece.size, "strength" := 0.4)

// 4. on top of the baked wall
val wallTex = composite(ambience, Arr(shadows))
```

| New                           | Package      | What it is                                                                                        |
| ----------------------------- | ------------ | ------------------------------------------------------------------------------------------------- |
| `Piece`                       | `art`        | wall, size, depth and position; the position can be changed                                       |
| `piece.pose`                  | `art`        | the `Mat4` that places it in front of its wall                                                    |
| `piece.faces`                 | `art`        | the box as a list of faces, the image wrapped around the sides (`sideStretch`)                    |
| `piece.form(p)`               | `art`        | the `Form` of these faces: `position`, `uv` and `normal`                                          |
| `defaultPieceShade(p)`        | `art`        | an ordinary `Shade` that shows a texture, bound as `samp` and `tex`, moved by `model`             |
| `defaultShadowShade(p, fade)` | `art`        | an ordinary layer shade that darkens; `shadowMask` is its shader function                         |
| `surface.uvToWorld`           | `space`      | the `Mat4` from the `uv` of a surface to the room                                                 |
| `Compositor(p)`               | `utils.bake` | `composite(base, layers)`: a new panel with a copy of `base` and any layers on top, rendered once |

- **Piece and shadow read the same `model`**, so they cannot drift apart. The
  shadow shade calculates where a texel of the wall lies relative to the piece.
- **Any position parallel to the wall works**, also a crooked one:
  `model.set(piece.pose * rotation)`. The shadow does not get softer with the
  distance from the wall, and a piece turned away from the wall gets a wrong
  one.
- **Moving a piece:**

  ```scala
  piece.centerHeight = 1.55 + 0.15 * (time / 1000.0).sin
  model.set(piece.pose)
  p.paint(wallTex) // the noise is not calculated again
  ```

- **A piece has a `normal`**, although the default shade does not read it. Side
  shading (`canvas-frames-plan.md`) and the surface pass
  (`room-surface-pass-plan.md`) use it.
- **`Compositor` renders into an 8-bit panel by default**, with a parameter
  `format`. Panels are float otherwise, which would double the memory of every
  wall with art. Too much texture memory crashes mobile devices.
- **`strength` is set per piece.** Next to a light piece the same shadow looks
  stronger than next to a dark one.
- **All values of `ShadowFade` are in meters.** Today the upper edge is
  calculated with the wrong scale and depends on the shape of the wall: 8 cm on
  a 6.6 m wall, 5 cm on a 10 m wall, 10 cm intended. It gets a value of its own.
- **`composite` takes any layers.** Light spots on a dimmed wall are planned
  (`../rooms/open-work.md`, _ambience module stack_). `base` has a fixed size,
  as every bake has.
- **A wall without pieces** uses its ambience directly.

### Frames

A frame is another shape with the same `model`, and its shadow gets the outer
size of the frame. Nothing here needs to know about it. See
`canvas-frames-plan.md`.

### Art painted on a wall

`columns` paints on the wall instead of hanging something. Its two small shader
functions move here, the painting stays in the sketch:

- `rectUv(pos, min, max)`: from meters on the wall to the `uv` of a rectangle on
  it, given by two corners like `bounds`.
- `insideUnit(uv)`: 1 inside, 0 outside. Without it the border of the texture
  smears over the wall.

### Placing many pieces

Stays in the sketch, there is no layout function. This is curating.

### Needed in trivalibs

Both are done:

- **`transpose` for matrices in the shader DSL.**
- **`panel.width` and `panel.height`**, readable. They return the size the panel
  has **the next time it is painted**: the size it was given, else that of its
  source, else the current one of the canvas. So they are right before the first
  paint and directly after the canvas was resized.

### Checked

- **Compiled** against the real library, with stand-ins for `Wall`, `transpose`
  and `Compositor`: all four steps and moving a piece. Not `piece.faces` and
  `rectUv`.
- **Numbers:** with the upper edge as it is today, the new shadow is the same at
  400,000 random points, on walls in any direction.
- **Not rendered yet.**

## Steps

**The new packages are built next to `utils/room`**, which stays as it is until
the last sketch has left it. So every sketch changes once, all others keep
working, and tests can compare old and new code directly.

| #   | Step                                                                                                                                                                            | Check                                                                                                                                                                 |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Done.** trivalibs: all of `geometry-core-plan.md`                                                                                                                             | see there                                                                                                                                                             |
| 2   | **Done.** trivalibs: steps 1 to 3 of `form-attributes-plan.md`, and the small additions below                                                                                   | see there; the additions have tests; after `panelFormat`, a look at every sketch                                                                                      |
| 3a  | trivalibs: `toRects` for regions, see below                                                                                                                                     | areas, shared corners, a wall with several openings, an L with a core, errors; `geometry.md` in the same change                                                       |
| 3   | `gallery.space` with tests                                                                                                                                                      | the five rooms of the table above: the same walls, beams and walking as `utils/room`, apart from the corrections; every face looks into the room, no `uv` is mirrored |
| 4   | `gallery.shading`, `gallery.art`; `bake`, `bakeWith` and the size check in `TextureBaker`; `Compositor`                                                                         | tests for everything without a GPU; the snippets of this plan compile; a small sketch in `sketches/tests/` for `SurfaceAtlas`                                         |
| 5   | The sketches, one at a time: `grid-canvases`, `l-room`, `hex-partitions`, `open-space`, `gradients`, `columns`                                                                  | each looks the same as before, apart from the noise on floors and ceilings and the shadow edge above hung pieces                                                      |
| 6   | `l-room` gets a core, see below                                                                                                                                                 | walk around it; look at its corners, the split beams and the dirt line                                                                                                |
| 7   | `utils/room` and the old functions of `TextureBaker` are removed; the remaining `Mesh(faces)` in `canvases`, `base`, `grid-ceiling`, `texture-bake` and `PillarsPng.node.scala` | all sketches compile; the to-do in trivalibs is completed                                                                                                             |
| 8   | Docs: `usage-guide.md`, `design-rationale.md`, `open-work.md`, the `src/` section of `CLAUDE.md`                                                                                | snippets of the guide compile                                                                                                                                         |
| –   | The mirror, see below. Independent of the others, at any time after step 2                                                                                                      | reflections look the same                                                                                                                                             |

**Small additions in trivalibs** (step 2), all done:

| Addition                                                     | For                                        |
| ------------------------------------------------------------ | ------------------------------------------ |
| `panelFormat` and `TextureFormat.Surface`                    | float panels by default, chosen per sketch |
| `fly` in the camera controller                               | walking without changing the height        |
| `transpose` in the shader DSL, `panel.width`, `panel.height` | hung pieces and their shadows              |
| `screenUv(clip)`                                             | the mirror                                 |

**Regions as rectangles** (step 3a). A flat drawing with right angles is divided
at every corner into the rectangles that lie in it:

```scala
val wall = Quad.rectFromCenter(center = Vec2(3.0, 2.0), size = Vec2(6.0, 4.0))
val door = Quad.rectFromCenter(center = Vec2(1.7, 1.3), size = Vec2(1.6, 2.6))

Arr(wall.inside, door.outside).toRects // Arr[Quad[Vec2]], everything but the door
```

- **It cuts openings into walls and makes exact floors**, with one operation. It
  knows nothing about either, so it belongs to trivalibs' geometry.
- **Every edge has to run along x or y.** Anything else is an error, as is a
  list without an end. A wall always fits, because it is drawn on its own
  `frame`. Slanted plans need triangles, see `room-passages-plan.md`.
- **Neighbors share their corners exactly**, so no background shows through. The
  price is a few more faces than necessary.
- A prototype of ten lines, made of `Grid` and `plan.contains`: a wall with a
  door and a window gives 16 faces, an L with a core 14, both with the exact
  area.

**Wall numbers change where a builder replaces written points** (step 5).
`Quad.rectFromCenter` starts at the wall with the smallest x, `grid-canvases`
today at the one with the smallest z. So its wall 0 is today's wall 3, and
`curate(wall, i)` has to follow. Written outlines (`l-room`) and
`Polygon.regular` (`hex-partitions`) keep their numbers. The two partitions of
`hex-partitions` are checked as well.

### `l-room` gets a core

A room with a hole in its plan exists only in tests so far. `l-room` becomes the
template for all irregular plans with right angles, instead of a new template.

- **The outline changes too**, so there is space for the core: wider legs, and
  the core where they meet. For example 12 × 12 m with legs of 7 m and a core of
  2 × 2 m, which leaves 2.5 m to walk on every side. The final size is tuned in
  the sketch.
- **What it shows then:**
  - the protruding corner in the outline, and the four of the core
  - `Arr(outline.inside, core.outside)`, and `snapTo` for both regions
  - beams that end at the core and go on behind it. An L alone never splits a
    beam. In the example, 8 of 48 lines are split
  - walking around something, and a dirt line around it
- **A step of its own**, after the move to the new packages. Otherwise it is not
  clear whether a difference comes from the new code or from the new shape.
- `hex-partitions` keeps showing the other case, blocks that beams run over.
- Its `PLAN.md` explains why an L never splits a beam; that section changes.

### Render loop and mirror

**The render loop stays in the sketch:** update the camera, draw mirror, scene
and bloom, show. There is no object for it, because later effects have to go in
between (`room-surface-pass-plan.md`). What is bound to a whole panel is called
`vp` (view-projection) and `eye` (camera position) everywhere.

**The mirror** stays in `utils.mirror` and gets simpler to use:

- **`screenUv(clip)`** in trivalibs instead of `fragCoord / res`: the vertex
  shader passes its position on, the fragment shader calculates the place on the
  screen from it. The uniform `res` and the binding `canvasRes` disappear, and
  the scene panel can have any size.
- **Front stays front.** A reflection turns every face around, so everything
  reflected needs `CullMode.None` today. Drawn flipped left to right and flipped
  back when cropping, the faces are right again, and `CullMode.Back` works.
- **`vpName` gets the default `"vp"`** and can still be changed.
- **`alphaScale` becomes `fullBlurAt`**: the distance from the mirror plane, in
  meters, where the blur is strongest.
- **`MirrorReflection` is removed.** Only `base` and `grid-ceiling` use it. They
  will look slightly different, so both need a look.

`screenUv` compiles in a floor shade; the flip is checked with numbers only.

### `Room` and the design rationale

`design-rationale.md` argues against a room object and a builder today. Its
reason stays valid: a sketch must be able to replace one step. `Room` keeps that
promise, because it only holds data and every part can be built without it.

## Relation to other plans

- **`geometry-core-plan.md`** is step 1 and done, **`form-attributes-plan.md`**
  part of step 2.
- **`room-passages-plan.md`** builds on `Room`, `Wall` and `Surface`, so it
  comes after step 5.
- **`canvas-frames-plan.md`** comes after step 5: a frame shares the `model` of
  its piece.
- **`view-dependent-arris-plan.md`** comes after step 5: the same `edgeFade`
  with a visibility per side. Its data per wall end belongs to `Wall`.
- **`room-surface-pass-plan.md`** comes after step 5: it reads the `normal` that
  every form here has.
