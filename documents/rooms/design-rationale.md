# Room design rationale

The decisions every room in this repo rests on, stated as they hold now. This
page stands alone; the archived plan
`../feature-plans/done/grid-ceiling-rooms-plan.md` is only the record of how
they were reached.

The library is work in progress, and breaking changes are expected. A correct
geometric model comes before keeping an API or a look: a mistake in the model is
fixed where it is, not worked around.

## A stage for many exhibitions

The rooms are not one scene. They are a **stage** for many exhibitions, each
showing its own procedurally generated content and each re-tuned around it —
dimensions, tints, light, against the content's palette, aspect and density.
What is fixed is the **vocabulary** (the noise field, the edge treatment, the
coffer/raster construction, the grime line), never its values.

Consequence: the values an exhibition re-tunes **belong to the sketch, never to
shared `src/` code**, so one room can change without touching another. Gathering
them in one or several marked blocks keeps re-tuning quick; how a sketch is
structured beyond that is its author's choice.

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
  reflection sample inside the floor shade, by an amount that grows with the
  distance in the mirror's alpha. A fixed offset tears the reflection where a
  wall meets the floor.

### Ambience as a stack of modules

A surface's ambience is an **ordered stack of independent contributions**; which
ones are in it, in what order and how they blend is the room's choice.
`Hanging.composite` is the existing two-entry instance (base copy, then one
multiplicative shadow per piece). The motivating extension is dim walls with a
prebaked spot of light per hung piece.

**How spot and shadow combine is a look decision**, judged in the assembled
exhibition. The options differ visibly:

- **Spot, then multiplied shadow**: the shadow darkens by the same _proportion_
  everywhere, so in absolute terms it is brighter on a spotlit wall.
- **Spot, then blend toward a fixed dark tone**: the shadow core is equally dark
  whether the piece is lit or not. Closest to a real contact shadow, where the
  piece blocks the spot entirely.
- **Shadow, then added spot**: the light washes the shadow out.

Placement still comes from curation; the stage owns the mechanism. Artwork does
not go in the stack (one resolution, one schedule).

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
or an open sky take layers 1–3 and write their own ceiling.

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

Each face has its own noise, so two faces meeting at an edge would show a hard
seam. Near the edge the noise therefore fades to a value both faces share, and
the edge looks slightly rounded. **It is a fade, not a darkening.**

How wide it should be depends on what the viewer sees:

- **Inside corners**, and floor against wall: both faces are practically always
  in view, so a wide, soft blend that never changes.
- **Outer edges** — an arris, or the open top of a partition: often only one of
  the two faces is in view. While the other is hidden there should be no blend,
  because it would show as a soft band along a surface that simply ends. Once
  both are in view, a tight rounding.

The ideal fade at an outer edge therefore depends on the viewpoint. A fixed
radius is the cheaper compromise, and loses nothing in a room without outer
edges. Both variants, their costs and their current state are in
`usage-guide.md`.

## The ceiling: a raster over a coffer

A grid of beams with a large, soft light source above it is found in many real
art spaces, as a source of indirect, ambient exhibition light. It is one valid
option for building an exhibition space here, not a requirement (see _Layers_),
and it suits a virtual exhibition well:

- **It supports the illusion of space.** Ceiling and floor carry enough visual
  detail to mark the room's geometry. The light above the beams shifts against
  them as you walk, which makes the depth visible.
- **It is familiar.** The room is recognized as an art space at first glance.
- **It makes the imitated ambience plausible.** The noise-based shading imitates
  soft light from everywhere, and this ceiling gives that light a believable
  source.
- **It leaves the walls to the art.** The detail stays decent and sits above and
  below. The walls remain mostly clean and free, which emphasizes the pieces.

**What the light plane emits is curation**: halo strips, bulbs behind diffuse
glass, a sky-like field, a color cast. The stage provides the plane, the
exhibition its shader.

How the ceiling is constructed, and the technical limits a light shader has to
respect, are in `usage-guide.md`.

### Open rooms and the sky

A room does not have to be closed. Beams without a light plane above them, or no
ceiling at all, open it to the outside. The stage only must not assume
enclosure:

- **The sky belongs to the exhibition.** It is visible behind everything, and
  the sketch decides what it is: a flat color, a gradient, a painted sky.
- **Reflecting the sky is optional, a look decision.** The reflection mainly
  connects space and artworks with the ground; a uniform color in the distance
  can be enough. A mirrored sky needs the background in the mirror pass too.
- **Walls are lit evenly under a uniform sky.** The brightness gradient from top
  to bottom belongs to rooms lit from the ceiling and is left out here.

`open-space` is the template for this, with one flat color all around.

## Built for a visitor at eye height

- **A room is seen by someone walking through it**, at a fixed eye height. Only
  what such a visitor can see is built: no tops on tall things, nothing outside
  the walls. This keeps the geometry simple. The price: looking down on objects
  needs extra work.
- **Everything is measured in meters.** This is purely a convention: the code is
  easier to read, and everyone has the same picture of the space it describes.
