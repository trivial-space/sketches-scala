# View-dependent arris fade — from `rooms/columns` into the shared room code

**Status: plan, 2026-12-19; adapted to `gallery-api-plan.md` 2026-12-27. Nothing
built beyond the `columns` original.**

**Build `gallery-api-plan.md`, steps 1 to 5, first.** It brings
`edgeFade(uv, edges)`, which this plan extends by one parameter, and a `Wall`
that knows its neighbors. Openings (`room-passages-plan.md`) also add outer
edges in the middle of a wall, which this plan does not cover yet.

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

The shared version takes the smallest of the four instead of their product, see
_Decisions_.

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

1. **Phase 1 — build it.** Move the mechanism into `sketchlib.gallery.shading`,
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
  its `uv` gives the distance to all four sides. `edgeFade(uv, edges)` needs
  nothing else and is cheap enough for every frame.

### The bake split — exact, and it keeps the shadows working

| Channel | Content                       |
| ------- | ----------------------------- |
| r       | `roomNoise(edge = 1) · grime` |
| g       | `roomNoise(edge = 0) · grime` |
| b, a    | free                          |

Grime is multiplied into **both** ends rather than given its own channel:
`lerp(g·k, r·k, e) = k·lerp(g, r, e)`, so it stays exact, and — the reason it
matters — **the shadows of hung pieces keep working unchanged**: their layer
multiplies `rgb` by `1 − s`, which scales r and g correctly. A separate grime
channel would be multiplied by the shadow too and darken it twice.

The **tint moves to the shade** (`tint(wp.y) · lerp(g, r, edge)`). It is a
function of `wp.y` only, so nothing is lost, and per-wall tints become a
shape-level bind.

Side effects worth having:

- The wall bake no longer needs the `edges` uniform and becomes uniform-free.
  `edges` is bound on the shape in the scene instead.
- **The arris texel floor disappears.** The fade is analytic, so `Fades.arris`
  becomes a free look value (columns runs 0.2 at monumental scale). Re-tune by
  eye; the 0.03 rationale in the template PLANs is retired.
- The floor keeps its baked fade: all its edges are the wrapping kind, with
  nothing to hide.
- Beams are unchanged. Per `columns`' table: side ↔ soffit is always seen from
  below (fixed radius, already in the atlas bake), side ↔ top never (radius 0).

### Shared code

**1. What a wall knows — `gallery.space`.** For each end the kind of corner and
the neighbor's **actual normal**, not `±tangent`. So any angle works (a
hexagonal column, a splayed partition end). Two extensions hand it over in the
same order as `edgeScale`:

```scala
wall.outerSides // Vec4: left, right, bottom, top; 1 = outer edge, 0 = not
wall.neighbors  // Vec4: normal of the left neighbor (x, z), then of the right one
```

**2. Shader functions — `gallery.shading`.**

```scala
/** One value per side: 1 = full fade width, 0 = the neighbor face is hidden. */
def edgeVisibility(
    toEye: Vec3Expr,
    outerSides: Vec4Expr,
    neighbors: Vec4Expr,
    band: Double,
): Vec4Expr

def edgeFade(uv: Vec2Expr, edges: Vec4Expr, visibility: Vec4Expr): FloatExpr
// = edgeFade(uv, edges / visibility), visibility at least 0.001
```

The shade of a wall in the sketch:

```scala
val toEye = (ctx.bindings.eye - ctx.in.worldPos).normalize
val visibility =
  edgeVisibility(toEye, ctx.bindings.outerSides, ctx.bindings.neighbors, VisBand)
val edge = edgeFade(ctx.in.uv, ctx.bindings.edges, visibility)
val baked = ctx.textures.tex(ctx.in.uv, ctx.bindings.samp)

ctx.out.color := vec4(
  wallTint(ctx.in.worldPos.y) * baked.y.lerp(baked.x, edge),
  1.0,
)
```

- **The values can come from uniforms or from the vertices.** With one shape per
  wall they are uniforms. `columns` draws several faces per shape (unwrapped
  strips), so it puts them on the vertices, as fields of a class: the function
  of `SurfaceAtlas.inSpace` gets the wall and reads `outerSides` and `neighbors`
  from it (`gallery-api-plan.md`). `surfaceUv` runs from 0 to 1 per face. The
  bake ignores these fields, and the shader functions do not notice the
  difference.
- **`edgeVisibility` has to be a real WGSL function.** As a plain expression its
  whole code ends up in the shader four times, once per side.
- **Only outer edges get the view term; inside corners keep a fixed width, by
  intent.** Seen from inside, an inside corner shows both faces from everywhere
  that matters — and even standing close to one wall, where the other face is
  technically out of view, the fade belongs to the edge and is wanted. Outer
  edges in rooms today: every corner of a free-standing wall or column, an
  O-shape's inner box, and the L's one protruding corner. A room with only
  inside corners (box, hexagon) needs no view-dependent treatment at all — which
  is also why `grid-canvases` is the natural keeper of the baked variant.
- **A free top is an outer edge whose neighbor is the top face** (`+Y`). Under
  the locked eye it is never visible, so its width goes to 0 — which is
  `columns`' "side ↔ top: always 0" and correct today. It is also the first half
  of phase 2 for free. The bottom works the same way with `−Y`.
- `VisBand` is a tunable and stays in the sketch, passed in.

**3. Tests.** Neighbor normals and outer corners do not depend on the direction
of the outline; left and right agree with the wall's surface; on a rectangular
block all four corners are outer ones and each neighbor normal is perpendicular
to its face. The shader functions: structure only, as for the others.

**Checked:** a shade like the one above, without the tint, compiles against the
real library. Dividing by the visibility gives the same numbers as narrowing the
width. Not rendered.

### The eye uniform, and the mirror

Each wall shade gains `eye: FragmentUniform[Vec3]`, set per frame from `cam.pos`
(as in `columns` and `open-space`). The floor mirror draws the same shapes with
a reflected `vp` but the **real** eye. For phase 1 that is exactly right:
reflecting about the floor changes only `y`, the side neighbors' normals are
horizontal, so their visibility is identical in the reflection; the rim term is
0 for both eyes. **No mirror change in phase 1.**

### Steps

Each ends in something to look at.

| #   | Step                                                                                                                           | Check                                                                                                                                         |
| --- | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `wall.outerSides`, `wall.neighbors` + tests                                                                                    | `bun run test`; all sketches still compile, pixel-identical                                                                                   |
| 2   | `edgeVisibility`, `edgeFade` with visibility                                                                                   | compile; WGSL structure tests                                                                                                                 |
| 3   | **`columns` on the shared code** — delete its `Face`/`edgeInfo`/`tangent`/`sideFade`/`wallEdge`                                | looks as before: it is the reference implementation. Tiny differences only where two edges meet, about 1% brightness at most, see _Decisions_ |
| 4   | `open-space`: wall bake split, wall shade evaluates the fade                                                                   | every edge of its wall is an arris — the worst case; walk around a corner, fade opens                                                         |
| 5   | `l-room`, then `hex-partitions`                                                                                                | protruding corner / partition ends: hard from one side, soft across; room corners unchanged                                                   |
| 6   | `grid-canvases` stays baked; its `PLAN.md` says so and points to `l-room` for the live fade                                    | its "add a partition" row names both options                                                                                                  |
| 7   | Docs in the same change: `../rooms/usage-guide.md` (block moves to shared), `design-rationale.md` (edge fades), template PLANs | 0.03 texel-floor reasoning kept only where the baked arris remains                                                                            |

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

Pedestals, plinths and tables are `Block`s **shorter than the eye**. Walking,
the grime line and the beams already handle them. What they add:

1. **A top cap.** The first horizontal surface in the family not spanning the
   bounding box. Rect rings get a quad; restrict to convex rings and fan them —
   there is still no triangulation anywhere, and none should be added for this.
   An outline with right angles, such as an L, gets its cap from `toRects`
   (`gallery-api-plan.md`, step 3a).
2. **The side faces' rim** — already in phase 1: as the eye rises above the top,
   `dot(toEye, +Y) > 0` and the rim fade opens. Nothing new.
3. **The cap's own edges.** Every cap edge is an arris whose neighbor is the
   side face below it (its normal points away from the solid). Per fragment:
   distance to each cap edge, faded over `arris · vis(edge normal)`. Rect cap:
   four analytic terms from local coordinates. Small convex ring: the smallest
   over ≤ 8 edges.
4. **The mirror needs the reflected eye.** With the real eye above a top and the
   reflected one below the floor, the two passes disagree — and each is right
   for its own pass. The eye has to be bound per pass, like `vp`: an `eyeName`
   on `GaussianMirrorReflection` beside `vpName` that it sets to the reflected
   eye. The one library change in this plan.
5. **Contact on the cap.** An object resting on a pedestal needs a grime line on
   the cap — a floor junction, `edgeDist` to the object's footprint in the cap's
   bake. Same machinery as the floor.
6. **Tables add an underside** (neighbor `−Y`, seen from below, so the rim
   formula with the sign flipped) and a raised bottom: a `Wall` has a `bottomY`,
   but a `Block` always stands on the floor so far.

Phase 1's API shape is what keeps this open: neighbor normals are explicit
values rather than `±tangent`, and top and bottom already go through the same
`edgeVisibility`.

## Decisions

- **Templates are migrated in place**, not forked into new templates: they
  follow every extracted util (`../rooms/design-rationale.md`, _How the room
  family grows_). `columns` migrates too, but by choice, not by rule — it is
  where the mechanism comes from, and its step 3 is the acceptance test for the
  extraction.
- **Two variants remain, because they genuinely trade off**: baked (fully baked
  wall, pass-through shade, no eye uniform — cheapest, compromised at arrises)
  and view-dependent (runtime fade, correct at arrises). No third way.
  **`grid-canvases` carries the baked variant**: a box has no arris, so it loses
  nothing to the compromise and the simpler pipeline is the right one there. Its
  `PLAN.md` names the tradeoff and points to `l-room` for the other.
- **Where two fades meet, the smallest value counts**, not the product as in
  `columns` today. So the baked and the live fade are the same at full
  visibility. Along a single edge nothing changes. Where two edges of `columns`
  meet, `edge` rises by 0.05 on average and 0.25 at most. It does not darken or
  lighten in one direction: `edge` only decides how much of the face's own noise
  is mixed in. The fade loses its rounded corner and gets a slight diagonal
  crease instead; look for that when comparing.
