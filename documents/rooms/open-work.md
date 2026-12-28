# Rooms — open work

Everything known to be missing, stale or deliberately deferred in the room
family. **This is the single list** — the archived plans are not; when a gap is
found in code, a template or a plan, it goes here. Remove an entry when it is
done.

## Planned

- **A geometry library in trivalibs** —
  `../feature-plans/geometry-core-plan.md`. Plain geometry moves from the room
  code to trivalibs, as one polygon family. Only what the gallery library uses;
  its section _Later_ lists the rest. Comes first.
- **One form for many shades** — `../feature-plans/form-attributes-plan.md`. A
  shade takes the vertex attributes it needs by name, and the compiler checks
  that the form has them. A change to the painter, before the shading part of
  the gallery library.
- **A gallery library on top of both** — `../feature-plans/gallery-api-plan.md`.
  Rooms, walls, beams, shading and hung art as `sketchlib.gallery.*`, a second
  DSL layer for the domain. Replaces `src/utils/room/`. Its _Steps_ give the
  order across all these plans.
- **Passages between rooms** — `../feature-plans/room-passages-plan.md`.
  Openings in walls, connected by a door frame or tunnel. Builds on the geometry
  core.
- **View-dependent arris fade in the shared code** —
  `../feature-plans/view-dependent-arris-plan.md`. Moves `columns`' mechanism
  into the gallery library, generalizes it to any face angle, and migrates the
  templates to it; `grid-canvases` keeps the baked arris to show that option.
- **Rework `rooms/canvases` on the shared utils, as a finished, curated sketch
  for deployment** — an exhibition, not an example: it brings curation and space
  together, with every piece animated. It is also the acceptance test for the
  extraction: a flat halo-strip ceiling with no raster and no coffer proves the
  utils are not fitted to grid rooms. It carries the `hang(u, v)` →
  `centerFromLeft` / `centerHeight` rename. Its own `PLAN.md` predates the room
  templates; its remaining-work list is superseded by this page. Needs its own
  feature plan.
- **Animated hangs in a template.** The technical side of animating a piece —
  `Painting.moveBy`, re-compositing the wall per frame, with and without a frame
  — is shown by a template (an existing one or a new one), not by `canvases`.
  Today every template hangs static pieces.
- **Canvas sides and frames** — `../feature-plans/canvas-frames-plan.md`. A
  toolkit in `Hanging`: soft canvas edges, and frames ranging from slim
  contemporary to large historic ones. The look stays in the sketch; the plan
  collects options for traditional frames made with noise. Whether `canvases`
  uses frames is its own curatorial choice.
- **A dark space, as a template.** Like `open-space`, but black: no surrounding
  light, and light and color only within some distance of the center. For dark
  stages, rooms with single focused lights, or screens. Three works in
  `trivial-space/sketches-old` show the range:

  | Work             | Light                                                                       | Curve                                                                                        |
  | ---------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
  | **color walls**  | from the center; the walls themselves always at full brightness             | `(1 − distance / radius)^0.8`, with a slightly larger radius for green and blue than for red |
  | **homage**       | five video screens light the floor, each in the blurred colors of its video | `1 / (1 + distance)` to the nearest point of the screen, and the angle                       |
  | **glass plates** | a moving spotlight that projects colored glass onto the floor               | cone `cos^10`, divided by `1 + 0.01·d + 0.001·d²`                                            |
  - The light is a function in the sketch, multiplied into the material while
    drawing.
  - Dim the floor's material, not the reflection: a screen is also reflected
    where the floor gets no light.
  - Scene and mirror are cleared to black. The floor only has to reach as far as
    the light.
  - Dark gradients need the noise of the finishing panel, see _Library_.

- **Shorten the template comments.** `usage-guide.md` now explains the blocks
  the templates are made of. Inline comments that repeat it become a reference
  to the guide; what is specific to one template stays. Changes the comment rule
  for templates in `CLAUDE.md` in the same step.

- **Tuned values in the template plans.** The `PLAN.md` files still repeat
  tunable values and numbers computed from them. Replace them with ranges, as
  the comments in the code do.
- **`LightWaveAmount`** (`grid-canvases`, `hex-partitions`) leaves the range its
  comment describes at both ends: the valleys fall below the bloom threshold,
  the peaks can make the floor glow. Look at it and keep or lower it.

## Extraction candidates (propose, decide, then migrate every template)

| Candidate                                   | Where it is duplicated                           | Note                                                                                        |
| ------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `form(Arr[Quad[RoomVertex]])` → `Form`      | all four templates, `columns`                    | identical wrapper around `toBufferedGeometry`; tiny, so only if it earns its place          |
| `texSize` + a `maxTextureDimension2D` check | all four templates; `columns` has `checkTexSize` | two pitfalls are silent oversize textures; a shared size helper that warns would catch both |

## Gaps in the shared code (each waits for a room that needs it)

| Gap                                   | Trigger / note                                                                                           |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| faces that point the wrong way        | floors, ceilings, three sides of a hung piece; hidden by the cull modes. Part of the gallery plan        |
| `boundsCeiling` flag on `Ring`        | a full-height column that must not clip the raster. `columns` works around it with an explicit clip rect |
| `bottomY` on `wallsFrom`              | anything not standing on `y = 0` — tables, raised walls; part of the gallery plan                        |
| beam ends get no edge fade            | not observed (perimeter beams cover every end); the shared atlas cannot recover each beam's far end      |
| `BeamAtlas` supports one beam profile | a raster mixing profiles needs one atlas per profile, with the planned `SurfaceAtlas` too                |
| `Footprint` → `FloorPlan` rename      | deferred at extraction, never done; purely mechanical, touches every template                            |
| column placement generator            | `columns` places its rings locally; extract if a second colonnade appears                                |
| snap alignment (face vs. centerline)  | templates snap the wall to the beam face, `columns` to its centerline; both are template code today      |
| hung pieces do not fade with distance | `open-space`: `Hanging` owns the piece shade; a copy wanting it builds its own shade from `spec.form`    |

## Library (trivalibs / `src/utils`)

- **Anisotropic filtering in the templates** —
  `p.samplerLinear(maxAnisotropy = …)` exists and `columns` uses it; the
  templates still use the plain sampler. Candidates: beam atlas, `open-space`
  ground.
- **`toneKnee` sits below the brightest room surface** (beam tops at 1.0 vs.
  knee 0.9, ~9 % compression). The lever with room in it is `toneWhite`, not the
  knee.
- **`animate` jumps after a pause.** After a background tab or a long hitch, the
  next frame gets the whole pause as `tpf`: animations jump, and a walking
  camera can skip through a thin partition. Limit `tpf` to a new parameter
  `maxFrameTime`, 100 ms by default; slower frames then slow the animation down
  instead. `animate: tpf =>` stays, `animate(maxFrameTime = 250.0): tpf =>` is
  added. For walking, `speed × maxFrameTime` must stay below `WallClearance`.
- **The glow of `Bloom` depends on the resolution.** Its width is about the same
  number of pixels on every screen, so on 4K it looks half as wide as on 1080
  lines. Give the width in percent of the image height, like `blurStrength` of
  the mirror, and derive the radius and the number of levels from it. Every
  sketch with bloom needs a look afterwards.
- **A finishing panel against visible color steps.** Soft, dark gradients show
  steps in 8-bit color, calculated up to 34 pixels wide. Noise of half a color
  step in both directions hides them. It is a step of its own that a sketch
  chooses, not a part of `Bloom`: one slim panel at the end whose layers can
  also hold other finishing, such as color grading or grain.

  ```scala
  val finish = p.panel(
    layers = Arr(
      p.layer(gradeShade).bind("tex" := bloom.resultPanel),
      p.layer(ditherShade), // always last
    ),
  )
  // per frame, after bloom.paint()
  p.paint(finish)
  p.show(finish)
  ```

  The noise has to be added before the image is reduced to 8 bits, afterwards it
  has no effect. So every panel up to `p.show` has to be float, see the next
  entry. New shared code: `ditherShade`. Half a step of 1/255 is right for an
  8-bit surface only. Without bloom, the panel reads the scene directly.
  Compiled and calculated, not rendered.

- **Float as the default panel format, chosen per sketch.** Today a panel
  without a `format` takes the format of the surface, which is 8-bit. New: the
  painter has a default panel format, `Rgba16Float` unless the sketch says
  otherwise. Only `p.show` converts to the surface.

  ```scala
  Painter.init(canvas): p => // float
  Painter.init(canvas, panelFormat = TextureFormat.Surface): p => // as today
  ```

  - `TextureFormat.Surface` is new and means "the format of the surface", since
    a sketch cannot know whether that is `Rgba8Unorm` or `Bgra8Unorm`. It also
    works for a single panel, and is resolved in one place, `effectiveFormats`.
  - Every form of `Painter.init` takes `panelFormat`.
  - Panels with an image or pixel source keep the format of the source.
    `TextureBaker` keeps `Rgba8Unorm`: bakes are large.
  - `Bloom` gets an optional `format` for its result, by default the one of the
    painter. Only needed when the painter's default is not float.
  - Float does not mean linear: shaders write finished display values and
    `p.show` copies them unchanged, as today.
  - Costs twice the memory per panel. In the room templates only the result of
    `Bloom` and small helper panels change.
  - Values are no longer cut off at 0 and 1 between two panels. Sketches that
    add up brightness or draw over themselves need a look, mainly `paintings/`
    and `experiments/strokes`; `TextureFormat.Surface` brings back the old
    result.

- **Other color spaces and HDR screens**, once a sketch needs them.
  `CanvasSurface` takes a `format` already; `colorSpace` (such as `display-p3`)
  and `toneMapping` are missing. For HDR, `Bloom` must also stop compressing
  bright values into the range 0–1.

- **Reflected eye for the mirror pass** — only for phase 2 of the arris plan.

## Rendering questions not fully understood

- **Background strip near the wall/ceiling line.** Reported equally on X and Z,
  which the model behind the derived `LightOverhang` does not predict. Not seen
  since the overhang was derived; if it reappears, the mechanism is something
  else — investigate, don't widen.
- **The coffer has no reveal at the plan boundary.** A steep sightline near a
  wall sees the light plane over the perimeter beam. Read as correct; first
  suspect if a bright band at the wall top is reported.
- **`CeilTint` is both the soffit tint and the atlas clear color.** Keep them in
  step when either moves.

## Designed for, not built — build when a room asks

| Feature                                    | State of the design                                                                                                                   |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| wall / floor **artwork input**             | seam settled (second input to a sketch-written shade, own resolution); no template shows it — `columns` paints into walls             |
| **floor material + scattered reflection**  | see below the table; `columns` has floor slabs                                                                                        |
| **ambience module stack**                  | dimmed walls + prebaked spots per piece, spot/shadow blend is a look choice (`design-rationale.md`); `Hanging.composite` has 2        |
| prebaked **AO** module                     | same edge field applied to brightness, own radius; off by default                                                                     |
| **screen-space effects**                   | position, normal, distance and artwork mask per pixel, plus geometry conventions: `../feature-plans/room-surface-pass-plan.md`        |
| **open room with a sky**                   | background pass from the sketch (inverse view-projection per fragment); mirroring it is optional; `open-space` has a flat color       |
| beam shadows under a directional sun       | a real directional shadow, built deliberately — never a vertical projection                                                           |
| U / T / O / H plans                        | `clipLine` split path covered only by tests; `l-room` gets a core for it (`../feature-plans/gallery-api-plan.md`)                     |
| curved walls                               | free-standing ones most likely first, then room walls and rounded passages; needs its own plan. Edges, walls and quads are flat today |
| floor darkening under a floating partition | shadow-shaped term on `edgeSetDist(partitionEdges)` — only if one reads as floating                                                   |
| perimeter spacing ≠ field spacing          | openings near walls shrink by a beam width; untested whether it matters                                                               |
| pedestals / tables seen from above         | arris plan, phase 2                                                                                                                   |
| array uniforms / storage buffers           | declined; revisit for a plan that changes at runtime, or a bake with variable-length input (e.g. shadows of scattered furniture)      |

**Floor material and scattered reflection.** Future rooms rarely keep the plain
floor of the templates. Planned are noise maps that scatter the reflection, and
repeating materials such as wood and marble. The shade stays in the sketch.

- Simple version: read the reflection displaced by `slope × distance`, the
  distance from the mirror's alpha, up to about the size of the blur. A fixed
  displacement does not work: it tears the reflection where walls meet the
  floor.
- Exact version: calculate the ray reflected at the tilted floor, take the same
  distance along it, and project that point. Needs the eye. In a box room it is
  off by less than 0.1 pixels where the simple version is off by 3 (median,
  slopes up to 0.03).
- Blur stands for bumps too small to see, displacement for the visible ones.
  With a noise map, less blur is probably enough.
- Only calculated. Whether it looks real has to be tried.
