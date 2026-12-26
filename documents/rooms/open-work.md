# Rooms — open work

Everything known to be missing, stale or deliberately deferred in the room
family. **This is the single list** — the archived plans are not; when a gap is
found in code, a template or a plan, it goes here. Remove an entry when it is
done.

## Planned

- **A shared geometry core** — `../feature-plans/geometry-core-plan.md`. Plain
  geometry moves from the room code to `src/geometry/`, on top of trivalibs'
  types. What belongs there and what stays is settled while reviewing the usage
  guide. Comes before the passages and the arris plan.
- **Passages between rooms** — `../feature-plans/room-passages-plan.md`.
  Openings in walls, connected by a door frame or tunnel. Builds on the geometry
  core.
- **View-dependent arris fade in the shared code** —
  `../feature-plans/view-dependent-arris-plan.md`. Moves `columns`' mechanism
  into `src/utils/room/`, generalizes it to any face angle, and migrates the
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
| faces that point the wrong way        | floors, ceilings, three sides of a hung piece; hidden by the cull modes. Part of the geometry core plan  |
| `boundsCeiling` flag on `Ring`        | a full-height column that must not clip the raster. `columns` works around it with an explicit clip rect |
| `bottomY` on `wallsFrom`              | anything not standing on `y = 0` — tables, raised walls; part of the geometry core plan                  |
| beam ends get no edge fade            | not observed (perimeter beams cover every end); the shared atlas cannot recover each beam's far end      |
| `BeamAtlas` supports one beam profile | a raster mixing profiles needs its own layout                                                            |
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
| floor material + perturbed reflection      | screen-space offset inside the floor shade; no library change; `columns` has floor slabs                                              |
| **ambience module stack**                  | dimmed walls + prebaked spots per piece, spot/shadow blend is a look choice (`design-rationale.md`); `Hanging.composite` has 2        |
| prebaked **AO** module                     | same edge field applied to brightness, own radius; off by default                                                                     |
| **screen-space effects**                   | position, normal, distance and artwork mask per pixel, plus geometry conventions: `../feature-plans/room-surface-pass-plan.md`        |
| **open room with a sky**                   | background pass from the sketch (inverse view-projection per fragment); mirroring it is optional; `open-space` has a flat color       |
| beam shadows under a directional sun       | a real directional shadow, built deliberately — never a vertical projection                                                           |
| U / T / O / H plans                        | `clipLine` split path covered only by tests; an O-shape is an `Outward` full-height inner ring                                        |
| curved walls                               | free-standing ones most likely first, then room walls and rounded passages; needs its own plan. Edges, walls and quads are flat today |
| floor darkening under a floating partition | shadow-shaped term on `edgeSetDist(partitionEdges)` — only if one reads as floating                                                   |
| perimeter spacing ≠ field spacing          | openings near walls shrink by a beam width; untested whether it matters                                                               |
| pedestals / tables seen from above         | arris plan, phase 2                                                                                                                   |
| array uniforms / storage buffers           | declined; revisit for a plan that changes at runtime, or a bake with variable-length input (e.g. shadows of scattered furniture)      |
