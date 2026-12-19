# View-dependent arris fade — from `rooms/columns` into the shared room code

**Status: plan, 2026-12-19. Nothing built beyond the `columns` original.**

## Context

Every room fades the normal-varied noise term at geometry edges, with one radius
per kind of edge (`EdgeFades`, see `../rooms/design-rationale.md`). The
**arris** — a vertical edge whose two faces turn away from each other (an L's
protruding corner, every corner of a partition or column) — is the hard case:

- **Seen across the edge**, both faces are visible and a soft blend between
  their two noise fields is what stops the edge reading as a seam.
- **Seen from one side**, the neighbor face is hidden behind the silhouette. A
  blend then depicts a face the eye cannot see, and reads as a soft band running
  down the wall.

**No fixed radius serves both.** The templates compromise: `edgeFade` bakes the
arris at `Fades.arris ≈ 0.03 m`, which is the bake's texel floor — the tightest
value that still hides the seam, chosen to minimize the band, not because it
reads right seen across the corner.

`sketches/rooms/columns` solved it properly (its `PLAN.md`, _The arris fade
decides realism_): **the arris radius scales with how visible the neighbor face
is**, evaluated per fragment in the surface shade.

```
toEye  = normalize(eye − wp)
vis    = smoothstep(0, VisBand, dot(toEye, neighborNormal))
radius = arris ? Fades.arris · vis : Fades.corner
edge   = smoothstep(0, rL, distLeft) · smoothstep(0, rR, distRight)
       · smoothstep(0, Fades.plane, wp.y) · smoothstep(0, Fades.top, topY − wp.y)
```

Head-on from one side the neighbor is back-facing → radius 0 → the face keeps
its own field up to the silhouette, a hard edge like real stone. Walking around
the edge the neighbor turns into view and the fade opens up. Constant cost per
fragment, no screen-space pass, no neighbor sampling.

It is **tailored**: every face a rectangle meeting its neighbors at 90° (the
neighbor's normal is taken as `±tangent`), only vertical arrises, the eye always
below every top. That last condition holds for every room today — L-room,
partitions, open-space's wall, columns — because the eye is locked at 1.7 m and
everything is taller.

## Goal

1. **Phase 1 — build it.** Move the mechanism into `sketchlib.utils.room`,
   generalized to any face angle, and adopt it in the templates and `columns`.
   Vertical arrises only, plus the top rim as an arris whose neighbor is the
   (never visible) top face.
2. **Phase 2 — designed for, not built.** Things seen from above: pedestals,
   plinths, tables. Record what they need so phase 1's API does not preclude it.

---

## Phase 1

### What has to change, and why it is more than a shader function

The fade depends on the eye, so **it cannot be baked**. Today a template's wall
bake writes the finished color `tint(y) · roomNoise(edge) · grime`, with `edge`
from `edgeFade` inside the bake. Two things make the runtime version cheap
anyway — both already proven:

- **`roomNoise` is affine in `edge`**
  (`lerp(low, 1, ((A + B·w·edge)/(1+w)).fit1101)` is linear in `edge`). So the
  bake stores both ends — **r = open face (`edge = 1`), g = at an edge
  (`edge = 0`)** — and the shade does `lerp(g, r, edge)`, reproducing today's
  value exactly at any `edge`. Same trick as `open-space`'s ground tile and
  `columns`' bakes.
- **The edge factor of a wall face is analytic.** A wall face is a rectangle, so
  distance to its vertical edges is `min(s, width − s)` from an interpolated
  vertex attribute, to the floor `wp.y`, to its top `topY − wp.y`. No `min`
  chain over the plan, which is what `edgeFade` costs and why it lives in bakes.

### The bake split — exact, and it keeps `Hanging` working

| Channel | Content                       |
| ------- | ----------------------------- |
| r       | `roomNoise(edge = 1) · grime` |
| g       | `roomNoise(edge = 0) · grime` |
| b, a    | free                          |

Grime is multiplied into **both** ends rather than given its own channel:
`lerp(g·k, r·k, e) = k·lerp(g, r, e)`, so it stays exact, and — the reason it
matters — **`Hanging.composite` keeps working unchanged**: its shadow layer
multiplies `rgb` by `1 − s`, which scales r and g correctly. A separate grime
channel would be multiplied by the shadow too and darken it twice.

The **tint moves to the shade** (`tint(wp.y) · lerp(g, r, edge)`). It is a
function of `wp.y` only, so nothing is lost, and per-wall tints become a
shape-level bind.

Side effects worth having:

- The wall bake no longer reads `topY` or `topFade` — neither `roomNoise` nor
  `grime` does — so `hex-partitions`' `WallU` uniforms go away and the wall bake
  becomes uniform-free. `topY` moves to the shade.
- **The arris texel floor disappears.** The fade is analytic, so `Fades.arris`
  becomes a free look value (columns runs 0.2 at monumental scale). Re-tune by
  eye; the 0.03 rationale in the template PLANs is retired.
- The floor keeps its baked `edgeFade`: all its edges are the wrapping kind
  (`plane`), with nothing to hide.
- Beams are unchanged. Per `columns`' table: side ↔ soffit is always seen from
  below (fixed radius, already in the atlas bake), side ↔ top never (radius 0).

### Shared code (`src/utils/room/`)

**1. Neighbor data on `Edge` — `Plan.scala`.** A face needs, at each of its two
vertical edges, the kind of vertex and the neighbor face's room-side normal.
`Boundary` flattens rings, so `edges(i ± 1)` is not reliably the neighbor — the
same reason `arrisAtA` exists. Compute it in `ringEdges`, where the ring is
still a ring:

```scala
case class Edge(
    a: Vec2, b: Vec2, inwardNormal: Vec2,
    arrisAtA: Boolean = false,
    arrisAtB: Boolean = false,      // = next edge's arrisAtA
    normalBeforeA: Vec2 = Vec2(0.0), // inward normal of the edge ending at a
    normalAfterB: Vec2 = Vec2(0.0),  // inward normal of the edge starting at b
)
```

Storing the neighbor's **actual normal** rather than `±tangent` is the
generalization: any face angle works (a hexagonal column, a splayed partition
end), and the kind flag is still the plan's own classification.

**2. Per-face side data and its vertex — `Walls.scala`.** `Wall` is laid out
left → right as seen from the room (`right = Y × inwardNormal`); an edge runs
`a → b` in ring order. Which of `a` / `b` is the wall's left depends on winding
and facing — `columns`' `ringFaces` resolves it with one dot product. Shared:

```scala
type WallSides = (leftArris: Boolean, rightArris: Boolean, leftNeighbor: Vec2, rightNeighbor: Vec2)
def wallSidesFrom(bnd: Boundary): Arr[WallSides]   // parallel to wallsFrom(bnd, topY)

type SidedVertex = (position: Vec3, uv: Vec2, sides: Vec4, neighbors: Vec4)
//   sides     = (fromLeft, width, leftArris, rightArris)   — fromLeft interpolates
//   neighbors = (left.x, left.z, right.x, right.z)
extension (w: Wall) def sidedQuad(s: WallSides): Quad[SidedVertex]
```

Per-vertex rather than shape uniforms because `columns` draws several faces per
shape (unwrapped strips); a strip builder there calls the same vertex
constructor. A template with one shape per wall loses nothing.

**3. Shader emitters — `Fields.scala`, or a new `Arris.scala`.**

```scala
def neighborVisibility(toEye: Vec3Expr, neighborNormal: Vec3Expr, band: Double): FloatExpr
def wallEdgeFade(
    wp: Vec3Expr, toEye: Vec3Expr,
    sides: Vec4Expr, neighbors: Vec4Expr,
    topY: FloatExpr, topIsRim: FloatExpr, // 0: a plane continues above; 1: open rim
    fades: EdgeFades, visBand: Double,
): FloatExpr                               // [0,1], same contract as edgeFade
```

- **Corners keep a fixed radius, no view term.** The view term would evaluate
  near 1 there anyway (the eye is on the room side of both planes); skipping it
  saves the work and keeps corner and arris maxima independent knobs.
- **The top rim is the same function with neighbor `+Y`**, gated by `topIsRim`.
  It replaces the `topFade` uniform and answers the same not-derivable question
  (a full-height wall continues into a beam; a partition has a rim). Under the
  locked eye the rim's visibility is 0, so its radius goes to 0 — which is
  `columns`' "side ↔ top: always 0" and correct today. It is also the first
  half of phase 2 for free.
- Guard the zero radius (`max(r, ε)`), as `columns` does.
- `VisBand` is a tunable and stays in the sketch, passed in.

**4. Tests — `test/room/`.** Neighbor normals and `arrisAtB` winding-independent
(reverse a ring: same set of `(edge, neighbors)`); left/right mapping of
`wallSidesFrom` agrees with `wall.quad`'s orientation for both windings and both
facings; on `Ring.rect` all four vertices arris and each neighbor normal is
perpendicular to its face. The emitters: structure only, as for the others.

### The eye uniform, and the mirror

Each wall shade gains `eye: FragmentUniform[Vec3]`, set per frame from `cam.pos`
(as in `columns` and `open-space`). The floor mirror draws the same shapes with
a reflected `vp` but the **real** eye. For phase 1 that is exactly right:
reflecting about the floor changes only `y`, the side neighbors' normals are
horizontal, so their visibility is identical in the reflection; the rim term is
0 for both eyes. **No mirror change in phase 1.**

### Steps

Each ends in something to look at.

| #   | Step                                                                                            | Check                                                                                      |
| --- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 1   | `Edge` neighbor fields, `wallSidesFrom`, `SidedVertex`, `sidedQuad` + tests                     | `bun run test`; all sketches using `room` still compile, pixel-identical                   |
| 2   | Emitters                                                                                        | compile; WGSL structure tests                                                              |
| 3   | **`columns` on the shared code** — delete its `Face`/`edgeInfo`/`tangent`/`sideFade`/`wallEdge` | visually identical to before: it is the reference implementation                           |
| 4   | `open-space`: wall bake split, wall shade evaluates the fade                                    | every edge of its wall is an arris — the worst case; walk around a corner, fade opens      |
| 5   | `l-room`, `hex-partitions`, then `grid-canvases`                                                | protruding corner / partition ends: hard from one side, soft across; box corners unchanged |
| 6   | Re-tune `Fades.arris`, `VisBand` per template; update template PLANs and `../rooms/`            | the 0.03 texel-floor reasoning removed everywhere it is stated                             |

`grid-canvases` has no arris (a box), but it is the template people copy and add
a partition to — so it should carry the mechanism, not the baked compromise.

### What it deliberately ignores

**Occlusion by other objects.** It asks whether the neighbor faces the eye, not
whether it is on screen; a neighbor turned toward the viewer but hidden behind
another column still opens the fade. Rare at eye height, accepted. A
screen-space pass is the tool only for geometry this design does not have
(curved or arbitrary meshes).

---

## Phase 2 — seen from above (designed for, not built)

Pedestals, plinths and tables are `Outward` rings **shorter than the eye**. They
already work for confinement (`floorBoundary`), the grime line and the raster
(`ceilingBoundary` excludes them). What they add:

1. **A top cap.** The first horizontal surface in the family not spanning the
   bounding box. Rect rings get a quad; restrict to convex rings and fan them —
   there is still no triangulation anywhere, and none should be added for this.
2. **The side faces' rim** — already in phase 1: as the eye rises above the top,
   `dot(toEye, +Y) > 0` and the rim fade opens. Nothing new.
3. **The cap's own edges.** Every cap edge is an arris whose neighbor is the
   side face below it (normal = that edge's `inwardNormal`, which for an
   `Outward` ring points away from the solid). Per fragment: distance to each
   cap edge, faded over `arris · vis(edge normal)`. Rect cap: four analytic
   terms from local coordinates. Small convex ring: an unrolled product over ≤ 8
   edges.
4. **The mirror needs the reflected eye.** With the real eye above a top and the
   reflected one below the floor, the two passes disagree — and each is right
   for its own pass. The eye has to be bound per pass, like `vp`: an `eyeName`
   on `GaussianMirrorReflection` beside `vpName` that it sets to the reflected
   eye. The one library change in this plan.
5. **Contact on the cap.** An object resting on a pedestal needs a grime line on
   the cap — a `plane` junction, `edgeSetDist` to the object's footprint in the
   cap's bake. Same machinery as the floor.
6. **Tables add an underside** (neighbor `−Y`, seen from below, so the rim
   formula with the sign flipped) and a raised bottom — which hits `wallsFrom`'s
   floor-at-`y = 0` assumption and needs its `bottomY` parameter.

Phase 1's API shape is what keeps this open: neighbor normals are explicit
`Vec3`-able values rather than `±tangent`, and the rim already goes through the
same `neighborVisibility`.

## Open questions

- **Upgrade the templates in place, or add a variant template?** Templates are
  additive by rule. This plan treats the baked arris as a known compromise being
  fixed, not as a variant worth keeping — the fix changes no situation the
  templates enable. Confirm before step 4.
- **Location**: extend `Fields.scala`, or a new `Arris.scala` beside it?
