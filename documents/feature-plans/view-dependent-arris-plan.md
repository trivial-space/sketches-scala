# View-dependent arris fade — from `rooms/columns` into the shared room code

**Status: plan, 2026-12-19; decisions settled 2026-12-21. Nothing built beyond
the `columns` original.**

**Build `geometry-core-plan.md`, step 3, first.** There an edge always runs left
to right and a wall knows its edge, so the `WallSides` list below is no longer
needed. Openings (`room-passages-plan.md`) also add outer edges in the middle of
a wall, which this plan does not cover yet.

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
   generalized to any face angle, and migrate `columns` and every template but
   `grid-canvases` to it, in place (see _Decisions_). Vertical arrises only,
   plus the top rim as an arris whose neighbor is the (never visible) top face.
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

**3. Shader emitters — a new `Arris.scala`.** Not `Fields.scala`: those are
build-time `min` chains meant for bakes, these run per fragment every frame — a
different cost class, and the file header says which.

```scala
def neighborVisibility(toEye: Vec3Expr, neighborNormal: Vec3Expr, band: Double): FloatExpr
def wallEdgeFade(
    wp: Vec3Expr, toEye: Vec3Expr,
    sides: Vec4Expr, neighbors: Vec4Expr,
    topY: FloatExpr, topIsRim: FloatExpr, // 0: a plane continues above; 1: open rim
    fades: EdgeFades, visBand: Double,
): FloatExpr                               // [0,1], same contract as edgeFade
```

- **Only convex edges get the view term; concave corners keep a fixed radius, by
  intent.** Seen from inside, a concave corner shows both faces from everywhere
  that matters — and even standing close to one wall, where the other face is
  technically out of view, the fade belongs to the edge and is wanted. So the
  view term is not an optimization skipped where it would be ≈1; it is applied
  only where it is right. Convex edges in rooms today: every corner of a
  free-standing wall or column, an O-shape's inner box, and the L's one
  protruding corner. A room with only concave corners (box, hexagon) needs no
  view-dependent treatment at all — which is also why `grid-canvases` is the
  natural keeper of the baked variant.
- **The top rim is the same function with neighbor `+Y`**, gated by `topIsRim`.
  It replaces the `topFade` uniform and answers the same not-derivable question
  (a full-height wall continues into a beam; a partition has a rim). Under the
  locked eye the rim's visibility is 0, so its radius goes to 0 — which is
  `columns`' "side ↔ top: always 0" and correct today. It is also the first half
  of phase 2 for free.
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

| #   | Step                                                                                                                           | Check                                                                                       |
| --- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 1   | `Edge` neighbor fields, `wallSidesFrom`, `SidedVertex`, `sidedQuad` + tests                                                    | `bun run test`; all sketches using `room` still compile, pixel-identical                    |
| 2   | Emitters                                                                                                                       | compile; WGSL structure tests                                                               |
| 3   | **`columns` on the shared code** — delete its `Face`/`edgeInfo`/`tangent`/`sideFade`/`wallEdge`                                | visually identical to before: it is the reference implementation                            |
| 4   | `open-space`: wall bake split, wall shade evaluates the fade                                                                   | every edge of its wall is an arris — the worst case; walk around a corner, fade opens       |
| 5   | `l-room`, then `hex-partitions` (drops its `topFade` uniform)                                                                  | protruding corner / partition ends: hard from one side, soft across; room corners unchanged |
| 6   | `grid-canvases` stays baked; its `PLAN.md` says so and points to `l-room` for the sided walls                                  | its "add a partition" row names both options                                                |
| 7   | Docs in the same change: `../rooms/usage-guide.md` (block moves to shared), `design-rationale.md` (edge fades), template PLANs | 0.03 texel-floor reasoning kept only where the baked arris remains                          |

Steps 3–5 each re-tune `Fades.arris` and `VisBand` for that room by eye — freed
from the texel floor, the old values are no reference.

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

## Decisions

- **Templates are migrated in place**, not forked into new templates: they
  follow every extracted util (`../rooms/design-rationale.md`, _How the room
  family grows_). `columns` migrates too, but by choice, not by rule — it is
  where the mechanism comes from, and its step 3 is the acceptance test for the
  extraction.
- **Two variants remain, because they genuinely trade off**: baked (fully baked
  wall, pass-through shade, no eye uniform or vertex attributes — cheapest,
  compromised at arrises) and view-dependent (runtime fade, correct at arrises).
  No third way. **`grid-canvases` carries the baked variant**: a box has no
  arris, so it loses nothing to the compromise and the simpler pipeline is the
  right one there. Its `PLAN.md` names the tradeoff and points to `l-room` for
  the other.
- **Emitters go in a new `Arris.scala`**, see above.
