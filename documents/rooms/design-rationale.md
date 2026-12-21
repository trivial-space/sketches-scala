# Room design rationale

The decisions every room in this repo rests on, stated as they hold now. This
page stands alone; the archived plan
`../feature-plans/done/grid-ceiling-rooms-plan.md` is only the record of how
they were reached.

## A stage for many exhibitions

The rooms are not one scene. They are a **stage** for many exhibitions, each
showing its own procedurally generated content and each re-tuned around it —
dimensions, tints, light, against the content's palette, aspect and density.
What is fixed is the **vocabulary** (the noise field, the edge treatment, the
coffer/raster construction, the grime line), never its values.

Consequence: every exhibition-tunable lives in **one demarcated block at the
head of the sketch**, and nothing tunable hides further down.

## Stage vs. curation

The stage provides **affordances, not policy**. Everything about the exhibition
is the curator's call — and that is wider than image content: how many pieces,
where, how big, whether they move, what is on them, which walls are used at all.

| The stage provides                                         | The exhibition decides                                |
| ---------------------------------------------------------- | ----------------------------------------------------- |
| a wall's frame (`Wall`: center, width, height, normal)     | how many pieces, where, how big                       |
| `Hanging.hang(wall, spec, centerFromLeft, centerHeight)`   | content panels and how they are made                  |
| the shadow compositing path                                | whether anything moves, and its rhythm                |
| an HDR light plane behind the raster, bloom wired to it    | what the light plane emits                            |
| a wall / floor surface that can take its own artwork input | whether a surface carries artwork, at what resolution |
| a floor carrying ambience and the mirror composite         | floor material — tiles, stone, ground artwork         |

**One pattern, every surface:** the stage owns the geometry, the ambience field
and the compositing mechanism. What a surface _shows_ is supplied as its own
panel, at its own resolution and update rate, **sampled by a shade the sketch
writes**. More inputs to a shade you write, never more parameters on a shade you
are handed. There is no shared wall shade on purpose — the default one is a
five-line pass-through. A shared helper for the default case would be fine as
long as a room can decline it; the warning sign is such a helper growing
parameters for nearly-default cases.

### A wall has three independent axes

| Axis                    | Optional? | Owns                                  |
| ----------------------- | --------- | ------------------------------------- |
| ambience                | no        | `AmbienceTexScale`, the bake, shadows |
| its own surface artwork | yes       | its own resolution and update rate    |
| hung pieces             | yes       | their own geometry, and their shadows |

Artwork is **never composited into the ambience bake**: that would force the
smooth ambience (~64 texels/m) up to the artwork's resolution and drag the
static bake along with every animated frame. Shadows are soft by construction
and stay in the ambience composite. Artwork resolution is given, not derived
from the wall size.

### The floor is the same pattern, plus the mirror

The floor shade already combines two inputs at different resolutions (ambience
and the sub-resolution reflection, sampled by `fragCoord / res`). A material or
artwork texture is a third input. Two floor-specific facts:

- **Material and reflection share one budget.** The composite is
  `base·(1 − mix) + refl·mix`; every point of reflection strength is taken out
  of the material. A strong floor artwork and a mirror-forward room are
  alternatives more than a combination.
- **A normal-perturbed reflection costs no library change**: offset the
  screen-space reflection sample inside the floor shade. Keep offsets small.

### Ambience as a stack of modules

A surface's ambience is an **ordered stack of independent contributions**; which
ones are in it is the room's choice. `Hanging.composite` is the existing
two-entry instance (base copy, then one multiplicative shadow per piece). The
motivating extension — dim walls with a prebaked spot per hung piece — would
stack as: base noise + tint (write) → tint gradient (multiply) → **spot per
piece** (add) → grime (multiply) → **shadow per piece** (multiply). **Order is
load-bearing**: the spot precedes the shadow, because the piece occludes the
light the spot depicts. Placement still comes from curation; the stage owns the
mechanism. Artwork does not go in the stack (one resolution, one schedule).

## How the room family grows

Room work happens in four kinds of place. Each has one job, and the line that
matters most is between **technique** (how a room is built) and **curation**
(what a particular exhibition shows):

| Where                                       | Job                                                                       | Curation                                                   |
| ------------------------------------------- | ------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `src/` (`sketchlib.*`)                      | shared mechanism: geometry, behavior, compositing — no look decision      | none                                                       |
| templates (`sketches/templates/`)           | technique, as current best practice — read cold, copied, tuned            | placeholders only, fenced so they can be deleted wholesale |
| room sketches (`rooms/columns`, `canvases`) | exhibitions: space and curation brought together; finished or in progress | all of it                                                  |
| experiments (`sketches/experiments/`)       | a feature tried on its own, kept as proof of concept                      | whatever the try needs                                     |

**A feature can start in any of them, in no fixed order.** The coffer light was
tried standalone (`experiments/grid-ceiling`) before the templates existed; the
view-dependent arris fade came out of a room sketch (`rooms/columns`); junction
darkening was worked out in a template (`hex-partitions`); `clearOf` was added
to `src/` because a template needed it (`open-space`). What decides where a
feature ends up is what it is, not where it was found:

- **Mechanism without a look decision**, removing real bulk or fiddliness →
  proposed for `src/`, as a deliberate decision of its own (`CLAUDE.md`, _Don't
  extract unasked_).
- **Technique that carries a look** (a noise field, a tint scheme, a light
  shader, a beam shading) → stays template code, copied and adjusted.
- **A choice about what is shown** → curation, and stays in the sketch that made
  it.

### Templates are the starting point; sketches stand on their own

- **Templates are the most up-to-date starting point for a new sketch**, and are
  kept so. When code moves to `src/`, every template that carried it migrates in
  the same change; no template keeps a private copy of something `src/`
  provides. A new technique that generalizes is shown in at least one template.
- **Once a sketch is copied and worked on, it stands on its own.** It owes the
  templates nothing; whether it adopts a later util or technique is decided case
  by case while working on it, and a finished exhibition may keep the code it
  was built with.
- **Templates carry as little curation as possible.** Every curatorial slot gets
  a placeholder that only proves the affordance works: a couple of flat-color
  pieces at fixed spots, a minimal light shader that is obviously meant to be
  replaced. Showing a mechanism that is itself about curation — animated hangs,
  frames — is still technique; the placeholder rhythm or frame color is not a
  proposal.
- **Consistency first.** One way per tradeoff across the family. Where
  approaches genuinely trade off — different costs suiting different rooms —
  more than one may live on, as a new template (a room under open sky is
  `open-space`, not a flag on `grid-canvases`) or kept in an existing one
  (`grid-canvases` keeps the baked arris). The template's `PLAN.md` names the
  tradeoff and points to the alternative. Two ways to the same result at the
  same cost is drift, and the older one is migrated away.
- **Only templates carry documentation** — comments beside the code and a
  sibling `PLAN.md`. Room sketches and experiments stay lean (`CLAUDE.md`,
  _Comments in sketches_).

Static and animated hangs illustrate the split: the same `Painting` type and
`Hanging` kit serve both; templates show the mechanism, an exhibition such as
`canvases` decides that its pieces move and how.

## Shared code: a thin function library, not a rooms engine

**The library carries what you do not want to read again; the template carries
what you do.**

- **Sorting rule: extract what contains no look decision.** Geometry and
  behavior are either right or wrong, so they are shared. Taste (noise tuning,
  tints, raster shading, beam profile, light shader) is re-tuned per room, so it
  stays duplicated in each template — the values diverge per room, the technique
  does not.
- **Granularity over layering.** The test for shared code is not "can this be
  configured?" but **"can a sketch replace this one step inline and keep
  everything downstream?"** Hence small free functions over plain data
  (`Arr[Ring]`, `Arr[Edge]`, `Arr[Beam]`, `Wall`), no builder, no `RoomStyle`
  config object, no `Ceiling` trait. A variation that seems to need a new flag
  on a shared type means the seam is in the wrong place.
- **The bar for a helper** is that it removes real bulk or real fiddliness — not
  that it could be shared. If boilerplate still accumulates, simplify on top of
  the function library later, from observed patterns.
- **Plan data is headless.** `Wall` and `Beam` carry no `Form`; nothing in the
  plan layer touches a `Painter`. That keeps it inspectable and unit-testable
  (`test/room/`, `bun run test`).
- **Code headed for `src/` is written to library discipline from the start**:
  `Arr`, `while` on per-frame paths, no Scala collections, opaque types instead
  of `enum`. Build-time emitters and mesh builders may stay readable.

### Layers

| Layer          | Contents                                                               | Optional                 |
| -------------- | ---------------------------------------------------------------------- | ------------------------ |
| 1. Plan        | `Ring` / `Footprint` / `Boundary`, `clipLine`, `confine` / `clearOf`   | no                       |
| 2. Surfaces    | walls from edges, bounding-box floor / ceiling / light quads           | convenience              |
| 3. Shading kit | distance fields, grime shape, bakers, hanging + shadows, mirror, bloom | pick what you use        |
| 4a. Raster     | `BeamFamily` / `Beam`, generators, `BeamAtlas`                         | yes                      |
| 4b. Coffer     | the overhanging HDR light plane                                        | yes, independently of 4a |

The grid ceiling is optional, not the room's definition: a flat ceiling, a vault
or an open sky take layers 1–3 and write their own ceiling. Reworking
`rooms/canvases` (flat halo-strip ceiling) on the shared code is the acceptance
test for this — see `open-work.md`.

## Imitation, not simulation

Nothing in a room is a light model. The world-space noise, the normal-varied
noise, the wall tint gradient, the grime line and the drop shadows are **shader
tricks that reproduce an observed impression**, tuned by eye. The noise is the
core of the illusion: a world-space FBM modulating brightness plus a second
noise varied by surface normal.

- **World space is load-bearing.** Surfaces are baked separately at different
  resolutions with no shared coordinate; sampling every field (noise, grime) in
  world space is what makes them agree at every junction.
- **Do not derive a constant that could be a constant.** Physical reasoning
  explains the _shape_ of a term, never the number in it. Correctness bounds are
  the exception and are derived on purpose (`snapHalfExtent`, `LightOverhang`,
  open-space's far plane).
- **Keep the raw shader composable.** Ambience is built by stacking small shader
  terms a room can reach into — never a sealed `bakeAmbience(style)`.
- **Shadows are shaped, not simulated.** The shadow box matches the piece; all
  of the look is in the falloff. Hanging introduces no light position.

## No ambient occlusion by default

**Nothing darkens an edge, corner or junction** — not where walls meet, not
where the raster meets a wall, not at 90° beam crossings. A real exhibition
space is lit by a huge diffuse source bounced around a white interior; a
right-angled wedge admits most of the hemisphere. Occlusion there reads as a
game engine, not as realism.

- **The one darkening is the grime line** at the floor junction — dirt, not
  light, which is why it belongs only there.
- **Occlusion is a module asked for by name**, with its own constants, in the
  one room whose geometry argues for it: `hex-partitions` darkens its 60°
  triple-point junctions, side faces only, bounded as a fraction of the gap to
  the soffit's brightness. Never a reuse of a fade tuned for something else.
- **Prebaked AO stays available**: the same edge-distance field applied to
  brightness instead of to the noise, with its own radius. Static geometry and
  baked surfaces make it free at runtime. Built only when a room asks.

## Edge fades: kinds of edge, not one radius

The normal-varied noise term fades out at every geometry edge so the edge reads
uniform across both faces — corners look slightly rounded. **It is a fade, not a
darkening.** The radius depends on the kind of edge:

| Kind     | Where                                             | Wants                                              |
| -------- | ------------------------------------------------- | -------------------------------------------------- |
| `plane`  | floor ↔ wall junction                            | wide blend, one number for both sides              |
| `top`    | a surface's top rim — not derivable from the ring | wide where a plane continues, tight at an open rim |
| `corner` | vertical edge whose faces wrap toward the room    | wide blend: both faces are seen meeting            |
| `arris`  | vertical edge whose faces turn away               | tight rounding: one face seen at a time            |

`corner` vs `arris` is derived from the ring itself (`Edge.arrisAtA`, one dot
product per vertex) — no per-wall flag.

**Only the arris (convex) needs any special treatment.** A concave corner is
always faded at its fixed radius, even when standing so close to one wall that
the other face is out of view — the fade belongs to the edge. A room with only
concave corners (a box, a hexagon) needs nothing beyond that. Arrises appear on
free-standing walls and columns, an O-shape's inner box, and an L's protruding
corner.

The arris has two treatments:

- **Baked, fixed radius** (all templates today): set at the bake's texel floor
  (~0.03 m at 64 texels/m) — the tightest value that still hides the seam. A
  compromise: right from one side, too tight seen across the edge.
- **View-dependent** (`rooms/columns`): the radius scales with how visible the
  hidden neighbor face is, so the blend appears only where both faces are
  actually seen. Evaluated per fragment, so the bake stores both ends of the
  edge factor. Planned for the shared code and every template except
  `grid-canvases`, which keeps the baked variant:
  `../feature-plans/view-dependent-arris-plan.md`.

## The ceiling: a raster over a coffer

```
y = LightY   = CeilY + CofferDepth   luminous plane, HDR, faces down, overhangs the plan
y = CeilY                            raster top
y = WallTopY = CeilY − StripHeight   beams; at a wall the perimeter beam's outer face IS the wall plane
y = 0                                the wall proper, pieces hang here
```

- **Parallax is plain perspective.** The light plane is further away, so it lags
  the raster as you walk (~26 % at `CofferDepth = 1.0`, eye 1.7 m). You see the
  light — and get bloom — only when you look up through the gaps. Bloom needs no
  view-direction gate; the raster occluding the plane is the gate.
- **Walls stop at `WallTopY`.** Above it the perimeter beam continues the plane;
  `WallTopY` is the wall's `topY` for shading and hanging.
- **Derive the room from the grid, not the grid from the room.** Axis-aligned
  plans snap each wall flush with the outer face of the nearest beam, so every
  wall gets a perimeter beam for free and the light openings are inset by one
  beam width all round. Plans that cannot snap (a hexagon) generate perimeter
  beams explicitly (`perimeterBeams`, inset by half a width).
- **The raster is a flat list of beam segments**, not two axis grids — a
  triangular raster is just three families, and anything else is another
  producer into the same `Arr[Beam]`.
- **No reveal walls.** The coffer is open at the sides; the light plane
  overhangs the plan by a derived margin so no reachable sightline sees past it.

### The light plane is curation

The stage owns the plane's position, extent, orientation and HDR format; **what
it emits is a shader the exhibition supplies** — halo strips, bulbs behind
diffuse glass, a sky-like field, a color cast. Four technical constraints any
such shader must meet:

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

### Open rooms and the sky

Taking the raster (4a) without the coffer (4b), or no ceiling at all, opens the
room. The sky itself is user space; the stage must only not assume enclosure:

- **The background is visible**, so the consumer supplies a background pass
  (infinite distance needs the inverse view-projection per fragment).
- **The mirror needs the same background**, or it reflects flat clear color
  exactly where the sky belongs.

`open-space` is the enclosure-free template so far, with a flat environment
color as clear color, fade target and emitter. Under a uniform sky a wall gets
**no** vertical tint gradient — there is no height-dependent exposure to depict.

## Library decisions

- **Per-bake uniforms on `TextureBaker`: yes.** The question is whether a
  parameter participates in the cached computation (`topY` changes the distance
  field) or is applied to its result. The deciding argument is pipeline count:
  without uniforms every distinct per-surface scalar is its own compiled shade.
  Scalars and vectors that vary per surface become uniforms; geometry does not.
  Bind at **shape** level (`prepare(...).shape.bind`) — only that path is
  typechecked.
- **Edge sets are unrolled, not array uniforms.** The footprint is fixed at
  build time, so the unrolled `min` chain constant-folds every term, has no `N`
  cap and runs once in a bake. Revisit only if a footprint must change at
  runtime (morphing rooms, live-edited plans).
- **No storage buffers.** Nothing needs variable-length per-fragment data.
  Revisit for a bake with genuinely per-instance variable-length input
  (scattered furniture casting into a lightmap) — and design for that case.
- **General shape:** a collection that seems to be implied (hundreds of raster
  crossings, N plan edges) usually has structure that collapses it — uniform
  spacing, build-time constancy. Check for the collapse before adding a general
  mechanism.

## Geometry conventions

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
- **Author for the locked eye plane.** No top caps on anything taller than 1.7
  m; flying in dev mode shows open tops, which is expected.
- **The region outside the plan is never visible.** Floor and light plane are
  bounding-box quads; every ring edge carries an opaque wall. No triangulation
  anywhere.
- **Tiling is a response to size, not a style.** Small surfaces bake uniquely; a
  huge ground repeats a periodic noise volume (`open-space`). Mixing both in one
  scene costs nothing.
- **Scale changes texture budgets, not material.** At monumental scale
  (`columns`) texel densities drop and bakes partition into several textures;
  material detail (noise feature size, grime, fades) stays absolute in meters.
