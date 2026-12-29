# Room usage guide

How to build a virtual art space with what is in this repo: which options exist,
how they work and how they are meant to be used. It describes only what exists
in code today. What is missing or planned is in `open-work.md`; why things are
shaped the way they are is in `design-rationale.md`; unfamiliar words are in
`../glossary.md`.

**Work in progress: expect breaking changes.** Shared names and functions can
change at any time, and so can the look they produce. The templates and this
guide are updated in the same change. Your own sketch is not: it may need
adjusting the next time you build it. Its built `main.js` keeps working.

Chapter 1 is a complete small room. Chapters 2 to 8 each take one part of it and
show the options. Chapter 9 lists every shared name.

1. [A minimal room](#1-a-minimal-room)
2. [Floor plan and walls](#2-floor-plan-and-walls)
3. [Surfaces and ambience](#3-surfaces-and-ambience)
4. [Ceiling and light](#4-ceiling-and-light)
5. [Floor and mirror](#5-floor-and-mirror)
6. [Showing art](#6-showing-art)
7. [Camera, bloom and the frame](#7-camera-bloom-and-the-frame)
8. [Open and very large spaces](#8-open-and-very-large-spaces)
9. [API overview](#9-api-overview)

**Two kinds of code.** _Shared_ code is imported from `src/` (`sketchlib.*`): it
does geometry and mechanics and makes no decision about the look. _Template_
code is copied into your sketch and changed there: noise, tints, beam shading,
light shaders. Every number in a template block is yours to change; the few that
have a technical limit are marked in this guide.

**Shortest start:** copy the template closest to your idea and use this guide to
change it.

| Start from                       | For                                                            |
| -------------------------------- | -------------------------------------------------------------- |
| `templates/rooms/grid-canvases`  | a rectangular room with beam grid, light plane and hung pieces |
| `templates/rooms/l-room`         | a room with walls at right angles that is not a rectangle      |
| `templates/rooms/hex-partitions` | walls at other angles, a triangular beam grid, partitions      |
| `templates/open-space`           | no room at all: one free-standing wall on an endless ground    |

---

## 1. A minimal room

A complete sketch: a box with floor, ceiling and four walls, shaded by noise and
walkable. It has no mirror, no light source and no art yet. (Creating the
directory, `index.html` and the navigation entry is described in the repo's
`CLAUDE.md`.)

```scala
package sketches.rooms.myroom

import org.scalajs.dom.HTMLCanvasElement
import sketchlib.shaders.room.*
import sketchlib.utils.bake.*
import sketchlib.utils.room.*
import trivalibs.dev.*
import trivalibs.graphics.geometry.{*, given}
import trivalibs.graphics.scene.BasicFirstPersonCameraController
import trivalibs.graphics.scene.PerspectiveCamera
import trivalibs.prelude.core.{*, given}
import trivalibs.prelude.painter.{*, given}

import scala.scalajs.js.annotation.JSExportTopLevel

// ---- space, meters ----
val RoomWidth = 6.5
val RoomDepth = 9.5
val RoomHeight = 4.5
val EyeHeight = 1.7
val WallClearance = 0.5

// ---- material ----
val TexelsPerMeter = 64.0
val FloorTint = Vec3(0.80, 0.78, 0.75)
val WallTint = Vec3(0.97, 0.97, 0.96)
val CeilTint = Vec3(0.87, 0.87, 0.86)
val Fades: EdgeFades = (plane = 0.08, top = 0.08, corner = 0.08, arris = 0.03)

def roomNoise(wp: Vec3Expr, normal: Vec3Expr, edge: FloatExpr): FloatExpr =
  val warped = vec3(wp.x + wp.y * 0.2, wp.y * 0.3, wp.z * 0.8 + wp.y * 0.2)
  val world = (warped * 0.10)
    .simplexFbm(octaves = 3, lacunarity = 3.6, gain = 0.12, seed = 120.0)
  val orient = (warped.cross(normal) * 0.15)
    .simplexFbm(octaves = 3, lacunarity = 2.1, gain = 0.25, seed = 70.0)
  lerp(0.74, 1.0, ((world + orient * 0.3 * edge) / 1.3).fit1101)

def grime(dist: FloatExpr, wp: Vec3Expr): FloatExpr =
  grimeExp(
    dist,
    creep = (wp * 0.9).simplexFbm(octaves = 3, seed = 41.0),
    patch = (wp * 2.07).simplexFbm(octaves = 3, seed = 9.0).fit1101,
    width = 0.06,
    darken = 0.91,
    creepAmount = 0.03,
    patchiness = 0.3,
  )

@JSExportTopLevel("sketch")
def myRoom(canvas: HTMLCanvasElement): Unit =
  Painter.init(canvas): p =>
    // ---- plan ----
    val hw = RoomWidth / 2.0
    val hd = RoomDepth / 2.0
    val footprint = Footprint(
      Arr(
        Ring(
          Arr(Vec2(-hw, -hd), Vec2(hw, -hd), Vec2(hw, hd), Vec2(-hw, hd)),
          Facing.Inward,
          RoomHeight,
        ),
      ),
    )
    val floorBnd = footprint.floorBoundary
    val bounds = footprint.bounds

    def form(faces: Arr[Quad[RoomVertex]]): Form[BakeVertex] =
      p.form(geometry =
        toBufferedGeometry(
          Mesh(faces),
          MeshBufferType.FaceVerticesWithFaceNormal,
        ),
      )

    def texSize(widthM: Double, heightM: Double): (Int, Int) =
      ((widthM * TexelsPerMeter).toInt, (heightM * TexelsPerMeter).toInt)

    // ---- bakes ----
    val (planW, planH) =
      texSize(bounds.maxX - bounds.minX, bounds.maxZ - bounds.minZ)

    val floorForm = form(Arr(planeQuad(bounds, 0.0, faceUp = false)))
    val floorTex =
      TextureBaker.bake(p, floorForm, planW, planH): (wp, normal, _) =>
        val edge = edgeFade(wp, normal, floorBnd, RoomHeight, Fades)
        vec4(
          vec3(FloorTint) * roomNoise(wp, normal, edge)
            * grime(edgeSetDist(wp.xz, floorBnd), wp),
          1.0,
        )

    val ceilForm = form(Arr(planeQuad(bounds, RoomHeight, faceUp = true)))
    val ceilTex =
      TextureBaker.bake(p, ceilForm, planW, planH): (wp, normal, _) =>
        val edge = edgeFade(wp, normal, floorBnd, RoomHeight, Fades)
        vec4(vec3(CeilTint) * roomNoise(wp, normal, edge), 1.0)

    val wallBaker = TextureBaker(p): (wp, normal, _) =>
      val edge = edgeFade(wp, normal, floorBnd, RoomHeight, Fades)
      vec4(
        vec3(WallTint) * roomNoise(wp, normal, edge) * grime(wp.y, wp),
        1.0,
      )

    // ---- shapes ----
    type SurfaceUniforms = (
        vp: VertexUniform[Mat4],
        samp: FragmentUniform[Sampler],
    )
    type SurfacePanels = (tex: FragmentPanel)

    val surfaceShade =
      p.shade[BakeVertex, (uv: Vec2), SurfaceUniforms, SurfacePanels]:
        program =>
          program.vert: ctx =>
            Block(
              ctx.out.uv := ctx.in.uv,
              ctx.out.position := ctx.bindings.vp * vec4(ctx.in.position, 1.0),
            )
          program.frag: ctx =>
            ctx.out.color := ctx.textures.tex(ctx.in.uv, ctx.bindings.samp)

    def surface(f: Form[BakeVertex], tex: Panel) =
      p.shape(f, surfaceShade, cullMode = CullMode.None)
        .bind("samp" := p.samplerLinear, "tex" := tex)

    val shapes =
      Arr[AnyShape](surface(floorForm, floorTex), surface(ceilForm, ceilTex))
    for wall <- wallsFrom(floorBnd, RoomHeight) do
      val wallForm = form(Arr(wall.quad))
      val (w, h) = texSize(wall.width, wall.height)
      shapes.push(surface(wallForm, wallBaker(wallForm, w, h)))

    // ---- scene ----
    val sceneVp = p.binding[Mat4]
    val scenePanel = p
      .panel(
        clearColor = (0.5, 0.6, 0.7, 1.0),
        depthTest = true,
        multisample = true,
        shapes = shapes,
      )
      .bind("vp" := sceneVp)

    // ---- camera ----
    val cam = PerspectiveCamera(
      fov = 0.9,
      near = 0.1,
      far = 100.0,
      pos = Vec3(0.0, EyeHeight, 0.0),
    )
    devPreserve(cam)
    val input = p.input(dragGlideHalfLife = 90.0, dragGlideMinSpeed = 50.0)
    val controller =
      BasicFirstPersonCameraController(cam, input, sensitivity = 2.5, speed = 1.0)

    p.onResize: (w, h) =>
      cam.set(aspect = w / h)

    animate: tpf =>
      input.update(tpf)
      controller.update(tpf)
      cam.pos = floorBnd.confine(
        cam.pos,
        margin = WallClearance,
        eyeY = if devMode then cam.pos.y else EyeHeight,
      )
      sceneVp.set(cam.viewProjMat)
      p.paint(scenePanel)
      p.show(scenePanel)
```

What happens, step by step:

1. **Plan.** The room is a list of points on the ground. Everything else is
   derived from it: the walls, the size of floor and ceiling, the dirt line and
   the area the visitor can walk in.
2. **Bakes.** The noise is expensive, so every surface is shaded once at startup
   into its own texture.
3. **Shapes.** Each surface is a quad that shows its texture. The shade does
   nothing else. This is the place to add more inputs later.
4. **Frame.** Move the camera, keep it inside the plan, draw.

`form`, `texSize`, `surfaceShade` and `surface` are reused in the snippets
below.

```
Arr[Ring] ──► Footprint ──► floorBoundary ──► wallsFrom ──► Wall ──► wall.quad ──► Form
                 │               │                            └──► Hanging.hang ──► Painting
                 │               ├──► confine / clearOf            (camera, per frame)
                 │               └──► edgeSetDist / edgeFade       (bakes)
                 ├──► ceilingBoundary ──► familyBeams / perimeterBeams ──► Arr[Beam] ──► BeamAtlas
                 └──► bounds ──► planeQuad (floor, ceiling, light plane)
```

Every arrow is a plain function over plain data. You can replace any step with
data you build yourself, and everything after it still works.

### Conventions

- **Meters everywhere**, as a convention: it keeps the code readable and gives
  one consistent picture of the space.
- **The floor is at `y = 0`**, X and Z span the ground, Y is up. `Vec2` in a
  plan means `(x, z)`.
- **`u` / `v` / `uv` are texture coordinates in `[0,1]` and nothing else.** A
  length in meters has a name that says what it measures: `centerFromLeft`,
  `centerHeight`.
- **"Left" and "right" on a wall** are as seen by someone in the room who looks
  at it.

---

## 2. Floor plan and walls

A plan is a list of **rings**. A ring is one closed loop of points, a height,
and the side the room is on:

- `Facing.Inward`: the room is inside the loop. This is the outer wall.
- `Facing.Outward`: the room is around the loop. This is anything that stands in
  the room: a partition, a column, a plinth.

`Footprint(rings)` puts them together. The first ring is the outer one.

### Shapes

**Box.** Four points, as in chapter 1.

**L-shape and other shapes with right angles.** More points, nothing else
(`l-room`):

```scala
Ring(
  Arr(
    Vec2(x0, z0),
    Vec2(x1, z0),
    Vec2(x1, zm), // the notch starts here
    Vec2(xm, zm),
    Vec2(xm, z1),
    Vec2(x0, z1),
  ),
  Facing.Inward,
  RoomHeight,
)
```

**Hexagon and other angles** (`hex-partitions`). `HexRadius` is the distance
from the center to a corner:

```scala
val points = Arr[Vec2]()
for i <- 0 until 6 do
  val a = i / 6.0 * Tau
  points.push(Vec2(HexRadius * a.cos, HexRadius * a.sin))
Ring(points, Facing.Inward, RoomHeight)
```

**Partitions and free columns.** `Ring.rect` makes a closed rectangle from a
center, a direction, a length and a thickness:

```scala
val partition = Ring.rect(
  center = Vec2(0.0, -1.5),
  dir = Vec2(1.0, 0.0),
  length = 2.6,
  thickness = 0.25,
  facing = Facing.Outward,
  height = 2.5,
)
val footprint = Footprint(Arr(outer, partition))
```

All its sides are ordinary walls, so art can hang on each of them. Leave about
1.5 m of free floor around it: the visitor keeps `WallClearance` to both sides,
and a narrower gap cannot be entered.

**Pilasters and half columns in a wall.** Do not put a second ring over the
outer wall: rings must not overlap, because the area where they do counts as
outside. Draw the column as a notch in the outer ring instead (`rooms/columns`,
`perimeterRing`). Each stretch of wall between two columns then becomes a wall
of its own.

**A room around a core (O-shape)** is an `Outward` ring as high as the room. U-,
T- and O-shapes are supported by the plan code and covered by unit tests, but no
sketch uses them yet.

### Rules for points

- The direction of the points (clockwise or not) does not matter.
- The order does matter: it is the order of the walls.
- Do not repeat the first point at the end.
- Do not place a point in the middle of a straight wall. It counts as a corner
  and gets a visible fade.

### Boundaries: what counts where

A boundary is the set of edges that one part of the room cares about. Take the
one that fits:

| Boundary                                | Contains                  | Use it for                                 |
| --------------------------------------- | ------------------------- | ------------------------------------------ |
| `footprint.floorBoundary`               | all rings                 | floor and wall bakes, dirt line, walking   |
| `footprint.ceilingBoundary(RoomHeight)` | rings as high as the room | the beam grid, which runs above partitions |
| `ring.boundary`                         | one ring                  | the walls of that ring                     |

A full-height column also ends up in `ceilingBoundary` and cuts the beams. If
the beams should run on above it, pass your own rectangle instead, as `columns`
does (`balkClip`).

### From edges to walls

`wallsFrom(boundary, topY)` gives one `Wall` per edge: center, width, height and
the normal that points into the room. It has no geometry yet; `wall.quad`
creates that. The top height is your decision:

| Wall                            | `topY`                                    |
| ------------------------------- | ----------------------------------------- |
| under a flat ceiling            | the ceiling height                        |
| under a beam grid               | the underside of the beams, see chapter 4 |
| partition or free-standing wall | the height of its ring                    |

With walls of different heights, call it once per group:

```scala
for wall <- wallsFrom(outer.boundary, WallTopY) do ...
for wall <- wallsFrom(partition.boundary, partition.height) do ...
```

**Pick a wall by its geometry, not by its index.** The index changes when you
edit the points. `open-space` selects the front of its wall like this:

```scala
def isHangingFace(w: Wall): Boolean =
  w.width > WallThickness * 2.0 && w.inwardNormal.z > 0.5
```

### Floor and ceiling

`planeQuad(bounds, y, faceUp)` gives one rectangle around the whole plan. On an
L-shape it covers the missing corner too. That is fine: walls hide it, and the
dirt line follows the real edges, not the rectangle. You only see the extra part
when you fly around in dev mode.

---

## 3. Surfaces and ambience

There is no light calculation in these rooms. The impression of soft, indirect
light is painted, from three factors multiplied together:

```
color = tint · noise · grime
```

| Factor    | What it is                                                      | Where           |
| --------- | --------------------------------------------------------------- | --------------- |
| **tint**  | the color of the material                                       | one per surface |
| **noise** | large, slow brightness changes; slightly different on each side | every surface   |
| **grime** | a thin line of dirt where walls meet the floor                  | floor and walls |

Nothing else darkens an edge or a corner.

### Tint

Floor, ceiling, walls. In a room lit from the ceiling, the templates also change
the wall tint slightly towards the top:

```scala
val tint = vec3(WallTintLow).lerp(
  WallTintHigh,
  (WallTopY - wp.y).smoothstep(TopFadeDepth, 0.0),
)
```

This shows closeness to the _ceiling_. Measure it from the room's wall top even
on a low partition; measured from the partition's own top it looks like a shadow
without a reason. `open-space` has no ceiling and no such gradient.

### Noise

`roomNoise(wp, normal, edge)` adds two noise fields and maps the result to a
brightness between a darkest value and 1:

- **`world`** depends only on the position in space. It is the same on both
  sides of a corner, so surfaces fit together although each one is baked on its
  own.
- **`orient`** also depends on the direction the surface faces. It makes two
  walls that meet look a little different, as if they caught different light.
  `edge` fades it out near edges, see below.

`warped` stretches the noise along the height and tilts it a little.

| To change                    | Turn                                                            |
| ---------------------------- | --------------------------------------------------------------- |
| how dark it gets             | the first argument of `lerp` (`0.74`); 1.0 is no noise at all   |
| the size of the patches      | the factor on `warped` (`0.10`); smaller number, larger patches |
| how different the walls look | the weight of `orient` (`0.3`), also in the divisor `1.3`       |
| fine detail                  | `octaves` and `gain`                                            |
| another random pattern       | `seed`                                                          |

Two things to keep:

- **Sample in world position**, never in `uv`. Otherwise the pattern jumps at
  every corner.
- **Use `edge` only as a plain factor.** The variants that calculate the edge at
  runtime rely on it.

The noise only ever darkens the tint. On average the result is about halfway
between the darkest value and 1, so a surface never quite reaches its tint.

### Grime

`grimeExp(dist, …)` takes the distance to the dirty line in meters: for the
floor `edgeSetDist(wp.xz, floorBnd)`, for a wall its height `wp.y`.

| Parameter               | Meaning                                                          |
| ----------------------- | ---------------------------------------------------------------- |
| `darken`                | brightness directly at the line; 1 is no dirt                    |
| `width`                 | meters until almost nothing is left (about 5 %)                  |
| `creep` / `creepAmount` | noise in `[-1,1]` that moves the line, by up to this many meters |
| `patch` / `patchiness`  | noise in `[0,1]` that makes the dirt lighter in places           |

`grimeSmooth` has the same parameters and draws an even band with a clear end
instead of a line that thins out. Use the same noise for floor and walls,
sampled in world position, so both sides of the line match.

### Edge fades

At an edge, two surfaces with different `orient` noise meet, and you would see a
hard seam. `edgeFade` returns 0 at an edge and 1 away from it, and `roomNoise`
multiplies `orient` with it. So at the edge itself both sides show the same
value.

How wide the fade is depends on the kind of edge:

| `EdgeFades` | Edge                                        | In the templates                  |
| ----------- | ------------------------------------------- | --------------------------------- |
| `plane`     | floor and wall                              | 0.08 m                            |
| `corner`    | inside corner, both walls visible           | 0.08 m                            |
| `arris`     | outside corner, often only one side visible | 0.03 m                            |
| `top`       | top of a wall                               | 0.08 m; 0.03 m if the top is free |

Whether a vertical edge is a `corner` or an `arris` is read from the plan. The
top is not, because the plan does not know whether something continues above it.
A baked fade needs at least 2 texels, which is 0.03 m at 64 texels per meter;
below that the seam is visible again.

**Two ways to do it.** Both exist in the repo:

|            | Baked                                                   | View-dependent                                                                 |
| ---------- | ------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Where      | all templates                                           | `rooms/columns`                                                                |
| How        | `edgeFade` in the bake, fixed width                     | computed per pixel; an outside edge fades only while its other side is visible |
| Good for   | rooms with inside corners only; there it looks the same | columns, partitions, anything you walk around                                  |
| Weak spot  | at outside edges the width is a compromise              | more code in the sketch                                                        |
| Works with | any angle                                               | 90° corners                                                                    |

The view-dependent version needs to know, for each pixel, how far it is from the
left and right end of its wall. `columns` stores that per vertex
(`renderVertex`):

```scala
edgeInfo = Vec4(fromLeft, wallWidth, leftIsArris, rightIsArris) // the last two 0 or 1
tangent = Vec3.Y.cross(wall.inwardNormal) // points to the wall's right
```

```scala
def sideFade(dist: FloatExpr, isArris: FloatExpr, neighborFacing: FloatExpr): FloatExpr =
  val arrisRadius = neighborFacing.smoothstep(0.0, VisBand) * Fades.arris
  val radius = (arrisRadius - Fades.corner) * isArris + Fades.corner
  dist.smoothstep(0.0, radius.max(0.001))

def wallEdge(wp: Vec3Expr, info: Vec4Expr, tangent: Vec3Expr, toEye: Vec3Expr): FloatExpr =
  sideFade(info.x, info.z, toEye.dot(tangent * -1.0))
    * sideFade(info.y - info.x, info.w, toEye.dot(tangent))
    * wp.y.smoothstep(0.0, Fades.plane)
    * (SoffitY - wp.y).smoothstep(0.0, Fades.top)
```

`toEye` is the normalized direction from the pixel to the camera, `VisBand`
(0.25) how gradually the fade opens. The noise itself stays in the bake, see
_Two values instead of one_ below. Moving this into the shared code is planned:
`../feature-plans/view-dependent-arris-plan.md`.

### Baking

`TextureBaker` draws a form flat by its `uv` and gives your shader the world
position and the normal of each texel. Forms:

| Call                                                       | Use                                                        |
| ---------------------------------------------------------- | ---------------------------------------------------------- |
| `TextureBaker.bake(p, form, w, h): (wp, normal, uv) => …`  | one surface; returns the color                             |
| `TextureBaker.bakeBlock(…): (wp, normal, uv, out) => …`    | the same with several statements and `out := …` at the end |
| `val baker = TextureBaker(p): …`, then `baker(form, w, h)` | several surfaces with one shader, like the walls           |
| `TextureBaker[U](p): ctx => …`, then `prepare`             | several surfaces with values that differ                   |

The last form is needed as soon as walls have different heights
(`hex-partitions`). Bind the values, then paint:

```scala
type WallU = (topY: FragmentUniform[Float], topFade: FragmentUniform[Float])

val wallBaker = TextureBaker[WallU](p): ctx =>
  val wp = ctx.in.worldPos
  val normal = ctx.in.normal
  val fades = Fades.withTop(ctx.bindings.topFade)
  val edge = edgeFade(wp, normal, floorBnd, ctx.bindings.topY, fades)
  Block(
    ctx.out.color := vec4(
      vec3(WallTint) * roomNoise(wp, normal, edge) * grime(wp.y, wp),
      1.0,
    ),
  )

def wallAmbience(
    wall: Wall,
    wallForm: Form[BakeVertex],
    openTop: Boolean,
): Panel =
  val (w, h) = texSize(wall.width, wall.height)
  val bake = wallBaker.prepare(wallForm, w, h)
  bake.shape.bind(
    "topY" := wall.height,
    "topFade" := (if openTop then Fades.arris else Fades.corner),
  )
  p.paint(bake.panel)
  bake.panel
```

Options worth knowing:

- **`format = TextureFormat.Rgba16Float`** for everything that glows. A bake is
  8-bit by default and ends at 1.0.
- **`clearColor`** for a texture that holds many small faces, like the beams.
  Texels that no face covers bleed into their neighbors; give them the material
  color instead of black.

### Texture size

Always calculate it from the size in meters, so all surfaces are equally sharp.
Used today: 64 texels per meter in the rooms, 48 for the ground in `open-space`,
16 in `columns`. The limit is 8192 texels per side. Above it nothing is drawn,
and only the browser console shows an error.

**Do not raise this number to make art sharper.** The noise has no fine detail.
Art gets its own texture, see chapter 6.

### Two values instead of one

If the edge is calculated at runtime, the bake cannot contain the finished
color. Store the noise for both extremes and mix them in the shade. `columns`
and the ground in `open-space` do this:

```scala
// in the bake
out := vec4(
  ambience(world, orient, 1.0), // away from edges
  ambience(world, orient, 0.0), // directly at an edge
  creepField(wp.xz) * 0.5 + 0.5,
  patchField(wp.xz),
)

// in the shade
val light = lerp(amb.y, amb.x, edge) * grime(dist, amb.z.fit0111, amb.w)
```

This gives exactly the same result as baking it directly, as long as `edge` is a
plain factor in the noise. Tint, grime and edge are then as sharp as the screen,
whatever the resolution of the bake.

### Values in use

Starting points for your own room, taken from the sketches:

|                                     | `grid-canvases`           | `open-space`              | `columns`             |
| ----------------------------------- | ------------------------- | ------------------------- | --------------------- |
| space, meters                       | 6.5 × 9.7, 5.5 high       | wall 12 × 4.5             | 80 × 160, 40 high     |
| darkest noise value                 | 0.74                      | 0.80                      | 0.74                  |
| scale of `world` / `orient`         | 0.10 / 0.15               | 0.10 / 0.15               | 0.025 / 0.04          |
| weight of `orient`                  | 0.3                       | 0.3                       | 0.5                   |
| fades: plane / top / corner / arris | 0.08 / 0.08 / 0.08 / 0.03 | 0.08 / 0.03 / 0.08 / 0.03 | 0.3 / 0.6 / 0.3 / 0.2 |
| grime: width / darken               | 0.06 / 0.91               | 0.06 / 0.85               | 0.15 / 0.85           |

---

## 4. Ceiling and light

| Ceiling                        | Shown in                       | Notes                                     |
| ------------------------------ | ------------------------------ | ----------------------------------------- |
| flat, with glowing strips      | `rooms/canvases`, `rooms/base` | simplest; walls go up to the ceiling      |
| beam grid with a light plane   | all three room templates       | the rest of this chapter                  |
| huge beams under a painted sky | `rooms/columns`                | the same parts, with dim and bright areas |
| none                           | `open-space`                   | see chapter 8                             |

Light does not light anything here. A light source is a surface brighter than
1.0 that the bloom turns into a glow (chapter 7). The walls stay as painted.

### Flat ceiling with strips

Add the light to the ceiling bake of chapter 1 and give it an HDR format:

```scala
val ceilTex = TextureBaker.bake(
  p, ceilForm, planW, planH,
  format = TextureFormat.Rgba16Float,
): (wp, normal, uv) =>
  val edge = edgeFade(wp, normal, floorBnd, RoomHeight, Fades)
  val strip = ((uv.x * 6.0).fract - 0.5).abs.smoothstep(0.05, 0.02)
  val ends = uv.y.smoothstep(0.05, 0.15) * (1.0 - uv.y).smoothstep(0.05, 0.15)
  vec4(
    vec3(CeilTint) * roomNoise(wp, normal, edge)
      + vec3(HaloColor) * (strip * ends),
    1.0,
  )
```

This makes six strips across the width. `HaloColor` is `Vec3(8.0, 7.6, 6.8)` in
`canvases`: narrow strips can be that bright, a whole glowing ceiling cannot
(see _Rules for a light shader_).

### Beam grid with a light plane

A grid of beams hangs below a large glowing plane. You see the plane through the
gaps, and it shifts against the beams as you walk.

```
y = LightY   = RoomHeight + CofferDepth    light plane, larger than the room
y = RoomHeight                             top of the beams
y = WallTopY = RoomHeight − StripHeight    underside of the beams; the walls end here
y = 0                                      floor
```

The walls end at `WallTopY`. Above it, the side of the outermost beam continues
the wall. With a flat ceiling the walls must go up to `RoomHeight`; otherwise
you see a gap.

**Step 1: make the grid fit the walls.** The beam along each wall should touch
it. Two ways:

- _The room follows the grid._ Possible where every wall is parallel to a beam
  direction. `snapHalfExtent` (`grid-canvases`) does it for a centered box,
  `snapWall` (`l-room`) for a single wall. `inwardSign` is `1.0` if the room is
  on the side of larger coordinates, `-1.0` otherwise. Change the wanted size,
  not the result.

  ```scala
  def snapHalfExtent(wanted: Double): Double =
    val k = ((wanted - StripWidth / 2.0) / GridSpacing).round
    k * GridSpacing + StripWidth / 2.0

  val RoomWidth = snapHalfExtent(6.5 / 2.0) * 2.0

  def snapWall(wanted: Double, inwardSign: Double): Double =
    val k = ((wanted + inwardSign * StripWidth / 2.0) / GridSpacing).round
    k * GridSpacing - inwardSign * StripWidth / 2.0
  ```

- _The room keeps its size_ and gets one beam along every wall with
  `perimeterBeams` (`hex-partitions`). This works for any plan.

**Step 2: create the beams.** A `BeamFamily` is a set of parallel beams:
direction, spacing, offset, width. Two families make a square grid:

```scala
val families = Arr(
  BeamFamily(Vec2(1.0, 0.0), GridSpacing, 0.0, StripWidth),
  BeamFamily(Vec2(0.0, 1.0), GridSpacing, 0.0, StripWidth),
)
val beams = Arr[Beam]()
for i <- 0 until families.length do
  val soffitY = WallTopY - i * FamilyYStagger
  for b <- familyBeams(families(i), ceilBnd, StripHeight, soffitY) do
    beams.push(b)

val atlas = BeamAtlas(beams, ceilBnd)
val beamForm = form(atlas.faces)
```

Three families at 0°, 60° and 120° make a triangular grid; `perimeterBeams(…)`
returns more beams for the same list. You can also push your own
`Beam(a, b, width, height, soffitY)`. All beams must have the same width and
height.

`FamilyYStagger` (0.0006 m) puts each family a little lower than the one before.
Without it, crossing beams share one plane and flicker. In a very large space it
must be larger; `columns` calculates it from the depth precision.

**Step 3: shade the beams.** `BeamAtlas` puts all beams into one texture, one
row per beam. Its functions tell the shader where on the beam a texel is, in
meters. What it looks like is template code:

```scala
val (beamW, beamH) = atlas.texSize(TexelsPerMeter, BeamCrossTexScale)
val beamTex = TextureBaker.bake(
  p, beamForm, beamW, beamH,
  clearColor = (CeilTint.x, CeilTint.y, CeilTint.z, 1.0),
): (wp, normal, uv) =>
  // underside or side?
  val fromCenter = atlas.soffitCenterDist(uv)
  val half = StripWidth / 2.0
  val soffitness =
    1.0 - fromCenter.smoothstep(half - ArrisSoften, half + ArrisSoften)
  val nearSoffit = 1.0 - fromCenter.smoothstep(half, half + ArrisSoften)

  // at a crossing or at a wall there is no edge to soften
  def insideFamily(f: BeamFamily): FloatExpr =
    val offset = wp.x * -f.dir.y + wp.z * f.dir.x
    val dist =
      (((offset - f.phase) / f.spacing + 0.5).fract - 0.5).abs * f.spacing
    1.0 - dist.smoothstep(f.width / 2.0, f.width / 2.0 + ArrisSoften)
  val crossing = (families.map(insideFamily).reduce(_ + _) - 1.0).clamp01
  val atWall = 1.0 - edgeSetDist(wp.xz, ceilBnd).smoothstep(0.0, StripWidth)
  val s = soffitness + (nearSoffit - soffitness) * crossing.max(atWall)

  // sides get brighter towards the light
  val sideLift = ((wp.y - WallTopY) / StripHeight).clamp01
  val tint = vec3(WallTint).lerp(BeamSideTopTint, sideLift).lerp(CeilTint, s)

  val edge = (atlas.crossEdgeDist(uv) * (1.0 - s)).smoothstep(0.0, BeamEdgeFade)
  val noise = roomNoise(wp, normal, edge)
  val lit = noise + (1.0 - noise) * (sideLift * BeamTopGlow)
  vec4(tint * lit, 1.0)
```

| Value               | Used       | Meaning                                                                     |
| ------------------- | ---------- | --------------------------------------------------------------------------- |
| `s`                 |            | 1 on the underside, 0 on the sides                                          |
| `ArrisSoften`       | 0.02       | meters of blend between underside and side; at most half the beam width     |
| `BeamSideTopTint`   | near white | color of the sides at their top; above 1.0 the beams themselves would glow  |
| `BeamTopGlow`       | 0.7        | how much of the noise is taken away near the light                          |
| `BeamCrossTexScale` | 128        | texels per meter across the beam; a beam is thin and needs more than a wall |

Keep `crossing` and `atWall`: without them, bright lines appear across every
junction and along every wall.

**Number of beams.** The texture height is
`beams × (2 · StripHeight + StripWidth) × BeamCrossTexScale`. Above the limit of
8192 the grid disappears. Then use a wider spacing, a lower `BeamCrossTexScale`
or two atlases.

**Darker junctions.** Nothing gets darker where beams cross, except in
`hex-partitions`: three beams meeting at 60° look flat without it. The code is
in its beam bake (`nearFamily`, `JunctionRadius`, `JunctionDarken`). It darkens
only the sides and never down to the tint of the underside.

**Step 4: the light plane.** It must be larger than the room, so that its border
is never visible through the gaps. How much larger follows from the geometry:

```scala
val LightY = RoomHeight + CofferDepth
val LightOverhang =
  (LightY - WallTopY) * (RoomWidth.max(RoomDepth) - WallClearance)
    / (WallTopY - EyeHeight) * 1.05

val lightForm =
  form(Arr(planeQuad(bounds, LightY, faceUp = true, margin = LightOverhang)))
val (lightW, lightH) = texSize(
  bounds.maxX - bounds.minX + 2.0 * LightOverhang,
  bounds.maxZ - bounds.minZ + 2.0 * LightOverhang,
)
val lightTex = TextureBaker.bake(
  p, lightForm, lightW, lightH,
  format = TextureFormat.Rgba16Float,
): (wp, _, _) =>
  val wave = (wp.x * Tau / 5.0).sin + (wp.z * Tau / 3.7).sin
  vec4(vec3(LightColor) * (1.0 + wave * 0.06), 1.0)
```

Keep `LightOverhang` calculated. For other plans replace the longer side of the
room by the longest distance through it. `CofferDepth` (1 m) controls how
strongly the light shifts against the beams.

### Light shaders

What the plane shows is the exhibition's choice. Existing examples:

| Shader                                 | Where                             | Idea                                            |
| -------------------------------------- | --------------------------------- | ----------------------------------------------- |
| slow waves                             | `grid-canvases`, `hex-partitions` | almost even light                               |
| round pools                            | `l-room`                          | one pool in the middle of every third grid cell |
| noise between a dim and a bright color | `rooms/columns`                   | some openings glow, others look like sky        |

For a dim sky, `columns` mixes from a blue-gray, not from a darker version of
the warm light, because a dimmed warm white looks brown:

```scala
level := (vec3(wp.x, 0.0, wp.z) * LightNoiseScale)
  .simplexFbm(octaves = 3, seed = 17.0)
  .fit1101
  .smoothstep(0.3, 0.7),
color := vec4(vec3(LightDimColor).lerp(LightBrightColor, level), 1.0)
```

**Rules for a light shader:**

1. **Brighter than the bloom threshold where it should glow.** Below it, the
   plane looks like a pale painted ceiling.
2. **Not too bright for the mirror.** The reflected light is added to the floor,
   and if the sum is above the threshold the floor glows as well. The sum is
   `floor · (1 − m) + light · m`, where `m` is `reflMix` at the height of the
   light plane (chapter 5). So the light can go up to
   `(threshold − floor · (1 − m)) / m`; a brighter floor or a stronger mirror
   lowers that. For more glow raise the bloom `intensity`, not the light.

   Both limits apply to the darkest and brightest point of a pattern, not to its
   average. If a wave is too strong, its valleys stop glowing and break the
   light into patches, and its peaks make the floor glow.

3. **Fill the whole plane.** Do not fade to black before its border.
4. **Measure an end from the walls**, with `edgeSetDist(wp.xz, ceilBnd)`, not
   from `uv`. The plane is larger than the room.

**`uv` or meters?** With `uv` you say "six strips across the room", and it stays
six if the room grows. With `wp` you say "a strip every 1.2 m". In a room that
is not a rectangle use meters: `uv` divides the surrounding rectangle, which
nobody sees.

---

## 5. Floor and mirror

The floor of chapter 1 becomes glossy by mixing in a blurred reflection.

`GaussianMirrorReflection` draws the scene a second time from below the floor
and blurs it; the further something is from the floor, the more. It needs the
list of everything that is reflected: all shapes **except the floor**.

```scala
val mirror = GaussianMirrorReflection(
  p,
  cam,
  shapes = aboveGround, // ceiling, light plane, beams, walls, pieces
  vpName = "vp",
  alphaScale = LightY,
  blurStrength = 5.0,
  blurRatioVertical = 3.0,
  clearColor = Vec4(0.9, 0.9, 0.9, 0.0),
)
```

The floor gets a shade with two textures:

```scala
val canvasRes = p.binding[Vec2]
val ReflStrength = 0.25

type FloorUniforms = (
    vp: VertexUniform[Mat4],
    samp: FragmentUniform[Sampler],
    res: FragmentUniform[Vec2],
)
type FloorPanels = (tex: FragmentPanel, reflTex: FragmentPanel)

val floorShade =
  p.shade[BakeVertex, (uv: Vec2), FloorUniforms, FloorPanels]: program =>
    program.vert: ctx =>
      Block(
        ctx.out.uv := ctx.in.uv,
        ctx.out.position := ctx.bindings.vp * vec4(ctx.in.position, 1.0),
      )
    program.frag: ctx =>
      val base = LetVec4("base")
      val refl = LetVec4("refl")
      val reflMix = LetFloat("reflMix")
      Block(
        base := ctx.textures.tex(ctx.in.uv, ctx.bindings.samp),
        refl := ctx.textures.reflTex(
          ctx.fragCoord.xy / ctx.bindings.res,
          ctx.bindings.samp,
        ),
        reflMix := (1.0 - refl.a * 0.4) * ReflStrength,
        ctx.out.color := vec4(
          base.rgb * (1.0 - reflMix) + refl.rgb * reflMix,
          1.0,
        ),
      )

val floorShape = p
  .shape(floorForm, floorShade, cullMode = CullMode.Front)
  .bind(
    "samp" := p.samplerLinear,
    "tex" := floorTex,
    "reflTex" := mirror.resultPanel,
    "res" := canvasRes,
  )
```

In `p.onResize` call `canvasRes.set(Vec2(w, h))` and `mirror.resize(w, h)`; per
frame call `mirror.paint(vp)` before the scene (chapter 7).

| To change                              | Turn                                                               |
| -------------------------------------- | ------------------------------------------------------------------ |
| how glossy the floor is                | `ReflStrength`; used: 0.25 in rooms, 0.3 in `open-space`           |
| how fast the reflection gets weaker    | `0.4` in `reflMix`: at the height `alphaScale`, 40 % are gone      |
| the height with full blur              | `alphaScale`; used: the height of the light plane                  |
| blur                                   | `blurStrength`, in percent of the image height                     |
| vertical smear                         | `blurRatioVertical`                                                |
| what is reflected where nothing stands | `clearColor`: a wall color in a room, the background color outside |

- **The reflection takes away from the floor.** Every bit of `ReflStrength`
  makes the material weaker. A detailed floor and a strong mirror compete.
- **Shapes that are reflected** use `CullMode.None` and leave `vp` unbound. The
  scene panel and the mirror each supply their own.
- **Nothing that is reflected may reach below the floor.** That part would
  appear above the floor in the reflection and cover other things.
- **Sample the result by screen position** (`fragCoord / res`), because it has a
  lower resolution than the screen.
- `MirrorReflection` is an older variant that blurs in steps instead of
  continuously. `rooms/base` and `grid-ceiling` use it. Its result has the size
  of the canvas and is read with `load(ivec2(ctx.fragCoord.xy))`.

### Floor material

`columns` has stone slabs, as a second texture multiplied with the floor. An
area of 12 × 12 slabs is baked once and repeated:

```scala
// bake: joints and a slightly different tone per slab
slabUv := uv * SlabTileCount,
fromJoint := slabUv.fract.min(1.0 - slabUv.fract),
joint := lerp(
  JointDarken,
  1.0,
  (fromJoint.x.min(fromJoint.y) * SlabSize)
    .smoothstep(JointHalfWidth, JointHalfWidth + JointBevel),
),
tone := 1.0 + (cellHash(vfloor(slabUv)) - 0.5) * SlabTintJitter,
out := vec4(vec3(joint * tone), 1.0)

// floor shade
ctx.textures.slabTex(wp.xz / (SlabSize * SlabTileCount), ctx.bindings.tileSamp).x
```

The sampler repeats and stays sharp at a flat viewing angle:

```scala
p.samplerLinear(maxAnisotropy = 16, addressMode = AddressMode.Repeat)
```

Bake the tone per slab as well. Calculated in the shade, it flickers in the
distance, because only textures are filtered.

---

## 6. Showing art

### Hung pieces

A piece is a flat box with a `Panel` as its image. `Hanging` creates it, places
it on a wall and draws its shadow into the wall texture.

```scala
val hanging = Hanging(p)

val piece = hanging.hang(
  wall,
  PaintingSpec(width = 1.0, height = 1.3, depth = 0.08, image = image),
  centerFromLeft = wall.width / 2.0,
  centerHeight = 1.55,
  shadowDim = 0.85,
)

val (w, h) = texSize(wall.width, wall.height)
val wallTex = hanging.composite(wallAmbience(wall, wallForm, openTop), w, h, Arr(piece))

aboveGround.push(surface(wallForm, wallTex))
aboveGround.push(piece.shape)
```

Position and size are in meters, measured from the left end of the wall and from
the floor. `composite` returns the wall texture with all shadows; with an empty
list it returns the plain one, so the same code works for walls without pieces.
Create one `Hanging` for all walls.

**The shadow** follows the shape of the piece and has no light source behind it.
Its look is set once in `Hanging(p, …)`:

| Parameter    | Default | Meaning                                             |
| ------------ | ------- | --------------------------------------------------- |
| `strength`   | 0.44    | how dark it is                                      |
| `fadeWorld`  | 0.10    | softness, in meters                                 |
| `dropMul`    | 0.25    | how far it moves down, as a fraction of `fadeWorld` |
| `botFadeMul` | 2.7     | how much softer it is at the bottom                 |

`shadowDim` weakens it for one piece. A light piece needs a weaker shadow than a
dark one: the templates use 0.4 to 0.55 for light colors and 0.85 to 1.0 for
dark ones.

**The sides of the box** show the outer margin of the image, stretched around
the edge. `sideStretch` (3.0) controls how wide that margin is; a larger value
takes less of the image. Frames do not exist yet; they are planned in
`../feature-plans/canvas-frames-plan.md`.

### Images

The image can be any `Panel`, in any resolution. A shader makes one like this
(`gradients`):

```scala
val shade = p.layerShade: program =>
  program.frag: ctx =>
    ctx.out.color := vec4(vec3(ctx.in.uv.y), 1.0)

val image = p.panel(width = 512, height = 512, layer = p.layer(shade), mips = true)
p.paint(image)
```

`mips = true` keeps it calm when seen from far away. Paint it once for a still
image, or every frame for a moving one.

### Moving pieces

`piece.moveBy(alongWall, up)` moves a piece and its shadow, in meters from its
original place. It is not added up over time. The wall texture has to be painted
again after that:

```scala
// per frame, before the mirror and the scene
time += tpf
for i <- 0 until movingPieces.length do
  movingPieces(i).moveBy(0.0, 0.15 * (time / 1000.0 + i).sin)
for wallTex <- wallsWithMovingPieces do p.paint(wallTex)
```

Repainting is cheap, because the noise is not calculated again. `rooms/canvases`
moves its pieces this way by 0.14 to 0.22 m, each at its own speed, but with its
own copy of the code from before `Hanging` existed.

### Art painted on the wall

`columns` has no boxes. The painting is a transparent texture that the wall
shade puts on top of the material:

```scala
bayPos := vec2(ctx.in.edgeInfo.x, wp.y), // meters from the left end and the floor
paintUv := vec2(bayPos.x - rect.x, rect.w - (bayPos.y - rect.y)) / rect.zw,
paint := ctx.textures.paint(paintUv, ctx.bindings.samp)
  * insideUnit(paintUv.x)
  * insideUnit(paintUv.y),
ctx.out.color := vec4(
  tint * light * (1.0 - paint.a) + paint.rgb * light,
  1.0,
),
```

- `rect` is left, bottom, width and height in meters.
- `insideUnit` cuts the texture off outside its rectangle. Without it, its
  border smears over the wall.
- `paint.rgb` is multiplied with `light` (noise and grime), so the painting sits
  in the same light as the wall.
- The painting has its own resolution (56 texels per meter, the wall has 16).

The same way you can put your own art on a floor or a ceiling: add a texture to
the shade of that surface. Never bake art into the wall texture; the wall would
need the resolution of the art.

### Placing many pieces

There is no layout function. The templates loop over a list of positions
(`curate`). Those pieces and colors are placeholders: delete them and write your
own. `gradients` shows the opposite direction: the number of pieces decides how
long the wall is.

---

## 7. Camera, bloom and the frame

### Walking

`BasicFirstPersonCameraController` handles WASD or arrow keys, dragging to look,
and touch. `speed` is in meters per second; used: 1.0 in rooms, 2.0 in
`open-space`, 3.2 in `columns`. One frame moves the camera by at most
`speed × maxFrameTime` (a parameter of `animate`) per direction. That must stay
below `WallClearance`, otherwise a slow frame can carry the visitor through a
thin partition.

Two functions keep the visitor off the walls. Call one of them each frame, after
the controller:

| Function                              | Use                                                    |
| ------------------------------------- | ------------------------------------------------------ |
| `boundary.confine(pos, margin, eyeY)` | a room: stay inside the outer ring, outside the others |
| `boundary.clearOf(pos, margin, eyeY)` | open space without an outer ring: stay outside of all  |

Both slide along a wall instead of stopping. Do not use `confine` without an
`Inward` ring: it would move the camera onto the nearest wall every frame.

`eyeY = if devMode then cam.pos.y else EyeHeight` lets you fly with Space and
Shift on the dev server and fixes the eye height in the built sketch. When you
fly higher you see open tops of partitions and beams. That is expected; only
what a visitor can see is built. Something lower than the eye, like a table,
needs a top that you add yourself.

`devPreserve(cam)` keeps the camera position when the page reloads.

### Bloom

Bloom makes everything brighter than `threshold` glow. It also maps the bright
colors softly to the screen. For it, the scene panel must be float, as panels
are by default:

```scala
val scenePanel = p
  .panel(
    clearColor = (0.5, 0.6, 0.7, 1.0),
    depthTest = true,
    multisample = true,
    shapes = aboveGround :+ floorShape,
  )
  .bind("vp" := sceneVp)

val bloom = Bloom(
  p,
  scenePanel,
  intensity = 0.0035,
  threshold = 1.0,
  blurRadius = 3.0,
  mipLevels = 5,
  toneKnee = 0.9,
  toneWhite = 1.5,
)
```

| Parameter    | Rooms  | `open-space` | Meaning                                                            |
| ------------ | ------ | ------------ | ------------------------------------------------------------------ |
| `intensity`  | 0.0035 | 0.004        | strength of the glow; the first thing to change                    |
| `threshold`  | 1.0    | 1.0          | brightness from which something glows; keep all materials below it |
| `blurRadius` | 3.0    | 0.6          | width of the glow, in pixels: on 4K it looks half as wide as on HD |
| `toneKnee`   | 0.9    | 0.94         | brightness from which colors are compressed; 1.0 switches it off   |
| `toneWhite`  | 1.5    | 1.2          | how slowly bright values approach white                            |

Keep the compression on when there are bright areas (`toneKnee` below 1.0). With
it off, everything above 1.0 is cut, and the edges against a glowing area look
jagged.

### Order of a frame

```scala
p.onResize: (w, h) =>
  cam.set(aspect = w / h)
  canvasRes.set(Vec2(w, h))
  mirror.resize(w, h)

animate: tpf =>
  input.update(tpf)
  controller.update(tpf)
  cam.pos = floorBnd.confine(
    cam.pos,
    margin = WallClearance,
    eyeY = if devMode then cam.pos.y else EyeHeight,
  )
  // moving pieces and their walls go here
  val vp = cam.viewProjMat
  sceneVp.set(vp)
  mirror.paint(vp)
  p.paint(scenePanel)
  bloom.paint()
  p.show(bloom.resultPanel)
```

Each step uses the result of the one before: walls, then mirror, then scene,
then bloom.

---

## 8. Open and very large spaces

### Without a room: `open-space`

One wall on an endless, reflecting ground. Compared with a room:

- **Plan:** only `Outward` rings, `clearOf` instead of `confine`.
- **Background:** one color, `EnvColor` (1.05, 1.04, 1.14), used three times: as
  `clearColor` of the scene, as `clearColor` of the mirror, and as the color
  everything fades to. It is brighter than 1.0, so the background itself glows
  around the wall.
- **Horizon:** floor and wall fade into that color with distance, as the last
  step of their shades:

  ```scala
  def fadeToEnv(color: Vec3Expr, wp: Vec3Expr, eye: Vec3Expr): Vec3Expr =
    color.lerp(
      vec3(EnvColor),
      (wp - eye).length.smoothstep(FadeStart, FadeEnd),
    )
  ```

  `FadeStart` is 25 m, `FadeEnd` 150 m. The far plane of the camera can be
  shortly behind it (`FadeEnd * 1.3`), never before it. Bind `eye` at the
  shapes, not at the scene panel, because the mirror draws them too. Hung pieces
  do not fade; their shade belongs to `Hanging`.

- **Wall tint:** the same from bottom to top, as there is no ceiling.

### A ground that repeats

400 m of ground cannot be baked in one texture. `open-space` bakes a tile of 32
m and repeats it. For that the noise itself must repeat, which
`extendedFbmValue(tilingPeriod = …)` does, under three conditions:

- **The period must be a whole number.** `snapScale` rounds the noise scale
  until it is:

  ```scala
  def snapScale(wanted: Double): (scale: Double, period: Int) =
    val period = (TileWorld * wanted).round.toInt.max(1)
    (scale = period.toDouble / TileWorld, period = period)
  ```

- **`lacunarity` must be a whole number.** The default is 2.
- **Do not stretch X or Z** in the warp. Only add parts of Y to them:
  `vec3(wp.x + wp.y * 0.2, wp.y * 0.3, wp.z + wp.y * 0.25)`.

For the `orient` noise, move the position along the normal
(`+ normal * OrientSlice`) instead of using `cross`.

**A tile must not contain anything that belongs to one place**, like the dirt
line around the wall; it would appear in every tile. So the tile stores only the
noise fields (_Two values instead of one_, chapter 3), and the shade adds tint,
edge and dirt with `edgeSetDist` at runtime. With the four edges of one wall
this is cheap. `edgeSetDist` and `edgeFade` test every edge of the plan, so for
larger plans use them in bakes only.

Small surfaces next to a repeated ground are still baked normally. They fit,
because both use the same noise.

### Very large rooms: `columns`

A hall of 80 × 160 m with columns 40 m high. What it does differently:

- **Fewer texels**: 16 per meter. Everything that has to be sharp is calculated
  in the shade or has its own texture: edges, dirt, slabs, paintings.
- **Walls share textures.** Neighboring walls are laid out side by side in one
  strip (`ringFaces`, `stripsOf`, `stripQuads`). A strip ends at a corner before
  it gets longer than 8192 texels. The floor is split into several quads when it
  is too large.
- **Distances without `edgeSetDist`.** With about 250 edges it is too slow. The
  walls carry their distances per vertex (chapter 3), the floor calculates the
  distance to the regular grid of columns (`latticeDist`).
- **`checkTexSize`** warns in the console when a texture gets too large.
- **`FarPlane` and `FamilyYStagger`** are calculated from the size of the hall.
- **`samplerLinear(maxAnisotropy = 16)`** for the surfaces, which are mostly
  seen at a flat angle.

---

## 9. API overview

Every name has a doc comment with all details; hover over it in the editor.

### Room geometry: `sketchlib.utils.room`

**Plan** (`Plan.scala`)

| Name                                                        | Gives you                                                       |
| ----------------------------------------------------------- | --------------------------------------------------------------- |
| `Facing.Inward` / `Facing.Outward`                          | the side of a ring the room is on                               |
| `Ring(points, facing, height)`                              | one closed loop                                                 |
| `Ring.rect(center, dir, length, thickness, facing, height)` | a rectangle as a ring                                           |
| `Footprint(rings)`                                          | the whole plan; the first ring is the outer one                 |
| `fp.floorBoundary`, `fp.ceilingBoundary(roomHeight)`        | the edges of all rings, or only of those that reach the ceiling |
| `ring.boundary`, `Boundary(ring)`, `Boundary(rings)`        | the edges of some rings                                         |
| `fp.bounds`                                                 | `(minX, minZ, maxX, maxZ)`                                      |
| `bnd.edges`                                                 | `Arr[Edge]`; an `Edge` is `(a, b, inwardNormal, arrisAtA)`      |
| `bnd.clipLine(origin, dir)`                                 | the parts of a line inside the plan; several in a U-shape       |

**Camera** (`Confine.scala`): `bnd.confine(pos, margin, eyeY)`,
`bnd.clearOf(pos, margin, eyeY)`, `bnd.nearest(pxz)`, `bnd.contains(pxz)`.

**Walls and planes** (`Walls.scala`, `Surfaces.scala`)

| Name                                        | Gives you                                         |
| ------------------------------------------- | ------------------------------------------------- |
| `RoomVertex`                                | `(position, uv)`, the vertex of all room surfaces |
| `wallsFrom(bnd, topY)`                      | one `Wall` per edge, standing on `y = 0`          |
| `Wall(center, width, height, inwardNormal)` | the data of a wall                                |
| `wall.quad`                                 | its geometry; `uv` from the top left              |
| `wall.pointAt(fromLeft, height)`            | a point on it, from meters                        |
| `wall.rotY`                                 | its rotation, for placing objects                 |
| `planeQuad(bounds, y, faceUp, margin)`      | floor, ceiling or light plane                     |

**Distances for shaders** (`Fields.scala`)

| Name                                     | Gives you                                       |
| ---------------------------------------- | ----------------------------------------------- |
| `edgeSetDist(wp.xz, bnd)`                | meters to the nearest wall edge                 |
| `cornerDist(wp.xz, bnd)`                 | meters to the nearest corner                    |
| `edgeFade(wp, normal, bnd, topY, fades)` | 0 at an edge, 1 away from it                    |
| `EdgeFades`, `fades.withTop(expr)`       | the fade widths; `withTop` replaces the top one |

**Beams** (`Raster.scala`)

| Name                                                                        | Gives you                                           |
| --------------------------------------------------------------------------- | --------------------------------------------------- |
| `Beam(a, b, width, height, soffitY)`                                        | one beam                                            |
| `BeamFamily(dir, spacing, phase, width)`                                    | parallel beams                                      |
| `familyBeams(family, bnd, height, soffitY)`                                 | the beams of a family, cut at the walls             |
| `perimeterBeams(bnd, width, height, soffitY)`                               | one beam along each wall                            |
| `BeamAtlas(beams, bnd)`                                                     | geometry and texture layout of all beams            |
| `atlas.faces`, `atlas.texSize(along, across)`                               | the quads, and the size of their texture            |
| `atlas.soffitCenterDist(uv)`, `atlas.crossEdgeDist(uv)`, `atlas.across(uv)` | the position on the beam's cross-section, in meters |

**Art** (`Hanging.scala`)

| Name                                                                | Gives you                                            |
| ------------------------------------------------------------------- | ---------------------------------------------------- |
| `PaintingSpec(width, height, depth, image, sideStretch)`            | the description of a piece                           |
| `Hanging(p, fadeWorld, strength, dropMul, botFadeMul)`              | the tool to hang pieces                              |
| `hanging.hang(wall, spec, centerFromLeft, centerHeight, shadowDim)` | a `Painting`; `painting.shape` is drawn              |
| `hanging.composite(base, w, h, pieces)`                             | the wall texture with shadows                        |
| `painting.moveBy(alongWall, up)`                                    | moves piece and shadow                               |
| `spec.form(p)`                                                      | only the box, for a shade of your own                |
| `shadowMask(uv, rect, fade, dropMul, botFadeMul)`                   | only the shape of the shadow, for a bake of your own |

### Other shared code

| Name                                                             | Package                    |
| ---------------------------------------------------------------- | -------------------------- |
| `grimeExp`, `grimeSmooth`                                        | `sketchlib.shaders.room`   |
| `TextureBaker` with `bake`, `bakeBlock`, `prepare`; `BakeVertex` | `sketchlib.utils.bake`     |
| `GaussianMirrorReflection`, `MirrorReflection`                   | `sketchlib.utils.mirror`   |
| `Bloom`                                                          | `sketchlib.utils.bloom`    |
| `simplexFbm`, `extendedFbmValue`                                 | trivalibs, painter prelude |
| `devMode`, `devPreserve`                                         | `trivalibs.dev`            |
| `PerspectiveCamera`, `BasicFirstPersonCameraController`          | `trivalibs.graphics.scene` |

### Template code to copy

| Block                                                       | Copy from                 | Chapter |
| ----------------------------------------------------------- | ------------------------- | ------- |
| `roomNoise`, `grime`, tints                                 | `grid-canvases`           | 3       |
| wall bake for different heights (`topY`, `topFade`)         | `hex-partitions`          | 3       |
| view-dependent edges (`sideFade`, `wallEdge`)               | `rooms/columns`           | 3       |
| `snapHalfExtent`, `snapWall`                                | `grid-canvases`, `l-room` | 4       |
| beam bake, `LightOverhang`, light shaders                   | `grid-canvases`           | 4       |
| triangular grid, darker junctions                           | `hex-partitions`          | 4       |
| light pools on the grid                                     | `l-room`                  | 4       |
| floor shade with mirror                                     | `grid-canvases`           | 5       |
| floor slabs                                                 | `rooms/columns`           | 5       |
| paintings on the wall                                       | `rooms/columns`           | 6       |
| `fadeToEnv`, repeating ground (`snapScale`, `warp`, fields) | `open-space`              | 8       |
| wall strips, `perimeterRing`, `latticeDist`                 | `rooms/columns`           | 8       |

If something looks wrong, `pitfalls.md` lists known artifacts with their causes.
