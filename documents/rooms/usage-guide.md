# Room usage guide

How to build a room with what is here: which options exist, how they work and
how they are meant to be used. Why the library is shaped this way is
`design-rationale.md`; every parameter of a shared name is in its doc comment.

Two kinds of block:

- **Shared** — in `src/` (`sketchlib.*`), imported. No look decision inside;
  scaladoc on every name, so hover at the call site is the reference. This page
  says what each is for and how they connect.
- **Template** — code that lives in a template and is **copied and adjusted**:
  shader fields, tints, the raster shading, the light shader. Listed here with
  where to find the canonical copy.

Which kind a block is, and how it moves between them, is set out in
`design-rationale.md`, _How the room family grows_. When a block is extracted
its row moves from the template section to the shared one, in the same change.

---

## Data flow of a room

```
Arr[Ring] ──► Footprint ──► floorBoundary ──► wallsFrom ──► Wall ──► wall.quad ──► Form
                 │               │                            └──► Hanging.hang ──► Painting
                 │               ├──► confine / clearOf            (camera, per frame)
                 │               └──► edgeSetDist / edgeFade       (bakes, build-time WGSL)
                 ├──► ceilingBoundary ──► familyBeams / perimeterBeams ──► Arr[Beam] ──► BeamAtlas
                 └──► bounds ──► planeQuad (floor, light plane)
```

Every arrow is a free function over plain data; any stage can be replaced by
hand-built data and everything downstream still works.

## Conventions

- **Meters throughout.** Eye height 1.7 m (locked; free vertical is a dev-only
  tool), wall clearance 0.5 m.
- **`u` / `v` / `uv` are normalized `[0,1]` texture coordinates only.** Meters
  get names saying what they measure from (`centerFromLeft`, `centerHeight`).
- **Winding is free, point order is not.** `Facing` is an absolute claim about
  which side the room is on; `Boundary` cancels winding with the shoelace sign.
  Point order fixes edge order and therefore wall index.
- **Things standing in the room are `Outward` rings.** Partition, column,
  plinth, an O-shape's inner box: one concept, filtered two ways —
  `floorBoundary` (grime, confinement, walls) and `ceilingBoundary` (raster).
- **No top caps on anything taller than the eye.** Flying in dev mode shows open
  tops, which is expected.
- **Floor and light plane are bounding-box quads.** Every ring edge carries an
  opaque wall, so the part outside the plan is never visible, and nothing needs
  triangulation.
- **Bake small surfaces uniquely, tile huge ones.** A huge ground repeats a
  periodic noise volume (`open-space`). Mixing both in one scene costs nothing.
- **At monumental scale** (`columns`), lower the texel density and split bakes
  into several textures. Keep noise feature size, grime and fades in meters.

---

## Shared: `sketchlib.utils.room` (`src/utils/room/`)

### Plan — `Plan.scala`

| Name                                                        | Use                                                                                      |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `Facing.Inward` / `Facing.Outward`                          | which side of a ring the room is on. Absolute, winding-independent                       |
| `Ring(points, facing, height)`                              | one closed XZ loop, no repeated last point. Winding free; point order = wall order       |
| `Ring.rect(center, dir, length, thickness, facing, height)` | thin closed rectangle: partition, plinth, column, O-shape inner box                      |
| `Footprint(rings)`                                          | `rings(0)` is the `Inward` outer boundary                                                |
| `Edge(a, b, inwardNormal, arrisAtA)`                        | one boundary segment, room-side normal resolved, vertex at `a` classified corner / arris |
| `Boundary(ring)` / `Boundary(rings)`                        | a set of closed loops — the only source of edges. `.edges` to read                       |
| `ring.boundary`                                             | one ring alone (walls of that ring)                                                      |
| `fp.floorBoundary`                                          | everything that meets the floor — walls, grime, noise fade, confinement                  |
| `fp.ceilingBoundary(roomHeight)`                            | only rings reaching the ceiling — the raster runs over partitions                        |
| `fp.bounds`                                                 | `(minX, minZ, maxX, maxZ)` for bounding-box quads                                        |
| `bnd.clipLine(origin, dir)`                                 | intervals of an infinite line inside the plan; >1 on U / T / O plans                     |
| `Boundary.signedArea2(points)`                              | shoelace; only the sign is used                                                          |

```scala
val outer = Ring(
  Arr(Vec2(-3.0, -5.0), Vec2(3.0, -5.0), Vec2(3.0, 5.0), Vec2(-3.0, 5.0)),
  Facing.Inward,
  RoomHeight,
)
val wall = Ring.rect(Vec2(0.0, 1.0), Vec2(1.0, 0.0), 3.0, 0.25, Facing.Outward, 2.5)
val fp       = Footprint(Arr(outer, wall))
val floorBnd = fp.floorBoundary
val ceilBnd  = fp.ceilingBoundary(RoomHeight)
```

Known stand-in: `ceilingBoundary` filters by `height >= roomHeight`. A column
reaches the ceiling but must not clip the raster — the case that will need an
explicit `boundsCeiling` flag on `Ring`.

### Camera — `Confine.scala` (per frame, allocation-free)

| Name                                     | Use                                                                    |
| ---------------------------------------- | ---------------------------------------------------------------------- |
| `bnd.confine(pos, margin, eyeY)`         | keep inside the plan; two passes (concave corners); slides along walls |
| `bnd.clearOf(pos, margin, eyeY)`         | keep **outside** every loop — open spaces with only `Outward` solids   |
| `bnd.nearest(pxz)` / `bnd.contains(pxz)` | nearest edge point + normal; even-odd inside test                      |

```scala
cam.pos = floorBnd.confine(cam.pos, WallClearance, if devMode then cam.pos.y else EyeHeight)
```

`devMode` (`trivalibs.dev`) gates free vertical to the dev server.

### Walls — `Walls.scala`

| Name                                        | Use                                                                                                                        |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `RoomVertex`                                | `(position, uv)` — the vertex every room surface is built from                                                             |
| `wallsFrom(bnd, topY)`                      | one `Wall` per edge. `topY` is the caller's: `CeilY - StripHeight` under a grid, `CeilY` flat, ring height for a partition |
| `Wall(center, width, height, inwardNormal)` | plan data; no `Form`                                                                                                       |
| `wall.quad`                                 | world-space `Quad[RoomVertex]`, UV `[0,1]`, `v` down → `p.form(...)` at use site                                           |
| `wall.rotY`                                 | derived angle, for model matrices                                                                                          |
| `wall.pointAt(fromLeft, height)`            | world point from wall-local meters                                                                                         |

Latent assumption: floor at `y = 0` (`wallsFrom` sets `center.y = topY/2`). Add
`bottomY` when a raised wall needs it.

### Horizontal surfaces — `Surfaces.scala`

`planeQuad(bounds, y, faceUp, margin = 0)` — the bounding-box quad for floor,
flat ceiling or light plane. UV is the quad's own `[0,1]²` (`u` +X, `v` −Z), so
texture size derived from the same bounds keeps texel density uniform. `margin`
is the light plane's overhang.

### Distance fields — `Fields.scala` (build-time WGSL, for bakes)

| Name                                      | Returns         | Use                                                           |
| ----------------------------------------- | --------------- | ------------------------------------------------------------- |
| `edgeSetDist(pxz, bnd)`                   | meters          | floor's distance to the walls — grime line, plane fade        |
| `cornerDist(pxz, bnd)`                    | meters          | distance to the nearest vertex, all kinds alike               |
| `EdgeFades = (plane, top, corner, arris)` | radii in meters | one radius per kind of edge; `top` is a `FloatExpr`           |
| `fades.withTop(expr)`                     |                 | per-bake `top` (partition rim vs. full-height wall)           |
| `edgeFade(wp, normal, bnd, topY, fades)`  | `[0,1]` factor  | 0 on any edge, 1 clear of all — feeds the noise's normal term |

Each unrolls over the CPU-known edges into a `min` chain, so it belongs in a
**bake**, not in a per-frame shade (columns' ~250-edge plan is where that stops
being acceptable).

The kinds of edge in `EdgeFades`:

| Kind     | Where                                          | Baked radius                                             |
| -------- | ---------------------------------------------- | -------------------------------------------------------- |
| `plane`  | floor ↔ wall junction                          | wide, one number for both sides                          |
| `top`    | a surface's top rim, not derivable from a ring | wide where a plane continues above, tight at an open rim |
| `corner` | vertical edge whose faces wrap toward the room | wide                                                     |
| `arris`  | vertical edge whose faces turn away            | tight, down to its texel floor                           |

The texel floor is ~2 texels, 0.03 m at 64 texels/m; below it the seam returns.

`corner` vs. `arris` comes from the ring itself (`Edge.arrisAtA`), no per-wall
flag. A baked radius cannot react to the viewpoint, so at open rims and arrises
it is a compromise; see _Edges, view-dependent_ below.

```scala
TextureBaker.bake(p, floorForm, w, h): (wp, normal, _) =>
  vec4(FloorTint * roomNoise(wp, normal, edgeFade(wp, normal, floorBnd, CeilY, Fades))
    * grime(edgeSetDist(wp.xz, floorBnd), wp), 1.0)
```

### Ceiling raster — `Raster.scala`

| Name                                                              | Use                                                                                                      |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `Beam(a, b, width, height, soffitY)`                              | one beam segment; per-beam `soffitY` allows the family stagger                                           |
| `BeamFamily(dir, spacing, phase, width)`                          | parallel lines at any angle                                                                              |
| `familyBeams(family, bnd, height, soffitY)`                       | the family clipped to the plan                                                                           |
| `perimeterBeams(bnd, width, height, soffitY)`                     | one beam per edge, inset `width/2` so its outer face is flush with the wall — for plans that cannot snap |
| `BeamAtlas(beams, clip)`                                          | faces (soffit + sides, outward faces dropped) and the atlas row layout                                   |
| `atlas.faces` / `atlas.texSize(along, cross)`                     | geometry to bake/draw; size with whole-pixel rows                                                        |
| `atlas.across(uv)` / `crossEdgeDist(uv)` / `soffitCenterDist(uv)` | meters across the unrolled cross-section, for the bake's shading                                         |

`Arr[Beam]` is the seam: concatenate producers, or build it by hand. The atlas
assumes one beam profile, and is **not** clamped to `maxTextureDimension2D` —
over it the raster silently does not draw (watch the beam count).

```scala
val beams = Arr[Beam]()
for i <- 0 until families.length do
  for b <- familyBeams(families(i), ceilBnd, StripHeight, WallTopY - i * FamilyYStagger) do
    beams.push(b)
val atlas = BeamAtlas(beams, ceilBnd)
```

How the templates stack raster and light plane:

```
y = LightY   = CeilY + CofferDepth   luminous plane, HDR, faces down, overhangs the plan
y = CeilY                            raster top
y = WallTopY = CeilY − StripHeight   beams; at a wall the perimeter beam's outer face IS the wall plane
y = 0                                the wall proper, pieces hang here
```

- **Walls stop at `WallTopY`.** Above it the perimeter beam continues the plane;
  `WallTopY` is the wall's `topY` for shading and hanging.
- **Derive the room from the grid, not the grid from the room.** Axis-aligned
  plans snap each wall flush with the outer face of the nearest beam, so every
  wall gets a perimeter beam for free and the light openings are inset by one
  beam width all round. Plans that cannot snap (a hexagon) use `perimeterBeams`.
- **Parallax is plain perspective.** The light plane is further away, so it lags
  the raster as you walk (~26 % at `CofferDepth = 1.0`, eye 1.7 m).
- **Bloom needs no view-direction gate.** The raster hides the light plane until
  you look up through the gaps.
- **No reveal walls.** The coffer is open at the sides; the light plane
  overhangs the plan by a derived margin (`LightOverhang`) so no reachable
  sightline sees past it.

### Hanging — `Hanging.scala`

| Name                                                                | Use                                                                                   |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `PaintingSpec(width, height, depth, image, sideStretch)`            | a piece; `image` is any `Panel`                                                       |
| `Hanging(p, fadeWorld, strength, dropMul, botFadeMul)`              | per-painter kit: three pipelines + the shadow falloff (a look)                        |
| `hanging.hang(wall, spec, centerFromLeft, centerHeight, shadowDim)` | place a piece; `shadowDim` dims shadows beside light pieces                           |
| `hanging.composite(base, w, h, pieces)`                             | the wall panel with every piece's shadow multiplied in; `base` back unchanged if none |
| `painting.moveBy(alongWall, up)`                                    | animate a piece and its shadow together; repaint the composite after                  |
| `shadowMask(uv, rect, fade, dropMul, botFadeMul)`                   | the shadow shape, for composing into a bake of your own                               |
| `spec.form(p)`                                                      | the box geometry alone, for a piece shade of your own                                 |

Static and animated pieces are one type. Frames are planned as part of this kit
(`../feature-plans/canvas-frames-plan.md`). A wall binds **a `Panel`, whatever
produced it** — switching from bare bake to composite is a change at the
producer only.

```scala
val hanging = Hanging(p, ShadowFadeWorld, ShadowStrength, ShadowDropMul, ShadowBotFadeMul)
val piece   = hanging.hang(wall, PaintingSpec(1.0, 1.3, 0.08, img), wall.width / 2, 1.55)
val wallTex = hanging.composite(ambience, w, h, Arr(piece))
```

---

## Shared: other `src/` blocks the rooms use

| Block                                                           | Package                  | Use in rooms                                                                                    |
| --------------------------------------------------------------- | ------------------------ | ----------------------------------------------------------------------------------------------- |
| `grimeExp` / `grimeSmooth`                                      | `sketchlib.shaders.room` | falloff shape of the grime line; fields (creep, patch) are the sketch's, sampled in world space |
| `TextureBaker.bake` / `bakeBlock`                               | `sketchlib.utils.bake`   | one-shot bake of a form by its UVs, shaded at world position + normal                           |
| `TextureBaker[U](p)(ctx => …)` + `.prepare`                     | `sketchlib.utils.bake`   | one pipeline, per-bake uniforms (`topY`, `topFade`, tint) bound on `.shape`                     |
| `clearColor` on any bake                                        | `sketchlib.utils.bake`   | fill uncovered atlas texels with the material color (beam atlas)                                |
| `GaussianMirrorReflection(p, cam, shapes, "vp", alphaScale, …)` | `sketchlib.utils.mirror` | the floor mirror; `shapes` is the `aboveGround` list, light plane included                      |
| `Bloom(p, scene, intensity, threshold, …, toneKnee, toneWhite)` | `sketchlib.utils.bloom`  | HDR glow + asymptotic tonemap shoulder that never clips                                         |

Library-side (trivalibs): `devMode`, `Quad.fromDimensions(Center)` with explicit
tangent, `p.simplexFbm`, `p.extendedFbmValue(tilingPeriod = …)` (periodic noise
for tiles).

---

## Template blocks — copy and adjust

Not shared, by design: each carries a look decision. The canonical copy is
listed. **Copied into a sketch, a block is meant to diverge** — re-tuned and
reworked there freely; that is the intended use. Between templates, copies
differ in their values but keep the same technique. A few blocks still live only
in a room sketch (`rooms/columns`); they are listed with it as canonical copy
until a template adopts them.

### Room shape and derived bounds

| Block                                 | Canonical copy                    | Notes                                                                                  |
| ------------------------------------- | --------------------------------- | -------------------------------------------------------------------------------------- |
| `snapHalfExtent(wanted)`              | `grid-canvases`                   | box room snapped to the beam lattice → perimeter beams for free                        |
| `snapWall(wanted, inwardSign)`        | `l-room`                          | per-wall snap for non-symmetric plans; the sign says where the room is                 |
| hand-authored ring + `perimeterBeams` | `hex-partitions`                  | plans that cannot snap                                                                 |
| notched ring with pilasters           | `rooms/columns` (`perimeterRing`) | engaged columns as notches in one ring: correct corner/arris kinds, one `Wall` per bay |
| `LightOverhang` derivation            | `grid-canvases`                   | correctness bound from span, coffer depth, eye height — keep derived                   |
| partitions `Arr` of `Ring.rect`       | `hex-partitions`                  | ~1.5 m clear floor around each, or the gap is unreachable                              |

### Ambience field and material

| Block                                                                               | Canonical copy                       | Notes                                                                                            |
| ----------------------------------------------------------------------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `roomNoise(wp, normal, edge)`                                                       | `grid-canvases` TUNABLES             | world FBM + normal-varied FBM × edge factor; anisotropic warp. **Affine in `edge`** — keep it so |
| `grime(dist, wp)`                                                                   | `grid-canvases`                      | `grimeExp` with world-space creep / patch fields                                                 |
| wall bake with `topY` / `topFade` uniforms                                          | `hex-partitions` (`wallBaker`)       | one pipeline for walls of assorted heights                                                       |
| wall tint gradient                                                                  | `grid-canvases`                      | anchored to the **room's** `WallTopY`, never a partition's own top; omitted in open space        |
| `Fades` per kind                                                                    | every template                       | values differ per room and scale                                                                 |
| r/g affine split (open / at-edge)                                                   | `open-space` ground, `rooms/columns` | bake both ends of `edge`, `lerp` in the shade — makes the edge factor a runtime value            |
| periodic tile (`snapScale`, `warp` without Z scale, normal offset instead of cross) | `open-space`                         | for surfaces too large to bake uniquely                                                          |
| partitioned unwrapped strips (`ringFaces`, `stripsOf`, `stripQuads`)                | `rooms/columns`                      | one texture per strip in geometric order; break only at edges                                    |

### Ceiling, light, post

| Block                                                                                    | Canonical copy   | Notes                                                                |
| ---------------------------------------------------------------------------------------- | ---------------- | -------------------------------------------------------------------- |
| beam bake: band order use, `ArrisSoften`, `crossing`, `atWall`, `BeamTopGlow`, side tint | `grid-canvases`  | read its PLAN's "Do not undo" table before editing                   |
| per-family soffit stagger (`FamilyYStagger`)                                             | `grid-canvases`  | stops coplanar soffits z-fighting                                    |
| junction darkening (`JunctionRadius`, `JunctionDarken`)                                  | `hex-partitions` | the only occlusion in the family; fraction of the gap to soffit tint |
| light shader: metric sine undulation                                                     | `grid-canvases`  | placeholder emission; shows the slot and the four constraints        |
| light shader: pools on the beam lattice                                                  | `l-room`         | placeholder emission; shows metric layout on a non-rectangular plan  |
| floor shade with mirror composite                                                        | `grid-canvases`  | `base·(1−mix) + refl·mix`; material and reflection share one budget  |
| horizon fade + environment emitter (`fadeToEnv`, `EnvColor`)                             | `open-space`     | far plane derived from `FadeEnd`                                     |

The stage owns the light plane's position, extent, orientation and HDR format;
the light shader is the exhibition's. Four constraints any such shader must
meet:

1. **Above the bloom threshold where it should bloom.**
2. **The mirrored copy must stay below threshold after the reflection mix**, or
   the floor re-blooms. At `reflStrength = 0.25` and a floor near 0.8 that caps
   the emitter at about 2.1 — far tighter than it looks, and checked per light
   shader. Make glare stronger with bloom `intensity`, not the light value.
3. **Cover the overhang** — no fading to black before the plane's own edge.
4. **Anchor anything that reads as "the field ends here" to the plan boundary**
   (`edgeSetDist`), never to the bounding-box UV.

**UV vs. meters is about intent.** UV says "N features across the plane" (the
count survives a resize); meters say "a feature every 1.2 m" (the spacing
survives). On a non-rectangular plan only meters are perceptible, because the
bounding box is not a room (`l-room`'s light pools on the beam lattice).

A light plane painted to look like sky still parallaxes; a real sky at infinite
distance does not. Pick by the motion you want.

### Edges, view-dependent

| Block                                                                 | Canonical copy  | Notes                                                                                                                                                               |
| --------------------------------------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sideFade` / `wallEdge` with `edgeInfo` + `tangent` vertex attributes | `rooms/columns` | arris radius scaled by the hidden neighbor's visibility; 90° faces only, vertical arrises only. Planned for `src/`: `../feature-plans/view-dependent-arris-plan.md` |

The baked alternative — `edgeFade` with a fixed `Fades.arris` in the wall bake —
is in every template today and stays in `grid-canvases` as the cheaper variant
(`design-rationale.md`, _Edge fades_).

### Curation placeholders (always replaced)

`curate`, `PieceColors`, `flatPanel` and the light shaders in each template
exist only to prove an affordance. Delete them and write your own; never imitate
them as a layout.
