# Rooms — open work

What the room plans in `../feature-plans/` still leave open, as of 2026-12-19,
grouped by what it takes to close. Remove an entry when it is done; add one when
a plan or template records a new gap.

Sources: `grid-ceiling-rooms-plan.md` (_Deferred and open_, Part 6),
`room-templates-implementation.md` (STATUS, _Open items_), the template
`PLAN.md`s and `sketches/rooms/columns/PLAN.md`.

## Planned next

- **View-dependent arris fade in the shared code** —
  `../feature-plans/view-dependent-arris-plan.md`. Moves `columns`' mechanism
  into `src/utils/room/`, generalizes it to any face angle, and replaces the
  templates' baked texel-floor compromise. Also supersedes the open item "arris
  fades in `l-room` / `hex-partitions` set by argument, not by looking".

## Needs the author's eye

- **Tuning passes for B, C and open-space.** None has had a pass like
  grid-canvases' A7. `l-room`: light pool spacing / radius / floor.
  `hex-partitions`: `HexRadius`, partition placement. `open-space`: wall
  proportions, `TileWorld`, fade distances, `BloomIntensity`, fields and tints.
- **Two checks the build plan asked for, not recorded as done:** hand-building
  an `Arr[Beam]` inline in a template as the "replace one step" acceptance test
  (step X), and `l-room`'s UV negative control for the light pools (step B5).

## The extraction's acceptance test

- **Rewrite `rooms/canvases` on the shared utils, pixel for pixel.** Its flat
  halo-strip ceiling, no raster, no coffer, is what proves the utils are not
  over-fitted to grid rooms. Carries the `hang(u, v)` → `centerFromLeft` /
  `centerHeight` rename and the first animated pieces on `Painting.moveBy`.

## Gaps in the shared code (each waits for a room that needs it)

| Gap                                   | Trigger / note                                                                                           |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `boundsCeiling` flag on `Ring`        | a full-height column that must not clip the raster. `columns` works around it with an explicit clip rect |
| `bottomY` on `wallsFrom`              | anything not standing on `y = 0` — tables, raised walls                                                  |
| beam ends get no edge fade            | not observed (perimeter beams cover every end); the shared atlas cannot recover each beam's far end      |
| `BeamAtlas` supports one beam profile | a raster mixing profiles needs its own layout                                                            |
| `Footprint` → `FloorPlan` rename      | deferred at extraction, never done; purely mechanical                                                    |
| column placement generator            | `columns` places its rings locally; extract if a second colonnade appears                                |
| snap alignment (face vs. centerline)  | templates snap wall to beam face, `columns` to centerline; both are template code today                  |
| hung pieces do not fade with distance | `open-space`: `Hanging` owns the piece shade; a copy wanting it builds its own shade from `spec.form`    |
| stale header in `Raster.scala`        | says the face/atlas layout is "deliberately NOT here"; `BeamAtlas` has since moved in                    |

## Library (trivalibs / `src/utils`)

- **No anisotropic filtering** — `Painter.sampler` has no `maxAnisotropy`. First
  thing to reach for on a grazing-angle artifact (beam atlas, open-space ground,
  high-resolution wall artwork). Additive trivalibs change.
- **`toneKnee` sits below the brightest room surface** (beam tops at 1.0 vs.
  knee 0.9, ~9 % compression). The lever with room in it is `toneWhite`, not the
  knee.
- **Reflected eye for the mirror pass** — only for phase 2 of the arris plan.

## Rendering questions not fully understood

- **Background strip near the wall/ceiling line.** Reported equally on X and Z,
  which the model behind the derived `LightOverhang` does not predict. If it
  reappears, the mechanism is something else — investigate, don't widen.
- **The coffer has no reveal at the plan boundary.** A steep sightline near a
  wall sees the light plane over the perimeter beam. Read as correct today;
  first suspect if a bright band at the wall top is reported.
- **`CeilTint` is both the soffit tint and the atlas clear color.** Keep them in
  step when either moves.

## Designed for, not built — build only when a room asks

| Feature                                    | State of the design                                                                                                             |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| wall / floor **artwork input**             | seam settled (second input to a sketch-written shade, own resolution); no template shows it                                     |
| floor material + perturbed reflection      | screen-space offset inside the floor shade; no library change; no template shows it                                             |
| **ambience module stack**                  | dimmed walls + prebaked spots at hang positions, ordered before shadows; `Hanging.composite` is the existing two-entry instance |
| prebaked **AO** module                     | same edge field applied to brightness, own radius; off by default                                                               |
| **open room with a sky**                   | consumer-supplied background pass; mirror must render it too; `open-space` has only a flat environment color                    |
| beam shadows under a directional sun       | a real directional shadow, built deliberately — never the vertical projection                                                   |
| U / T / O / H plans                        | `clipLine` split path covered only by tests; an O-shape is an `Outward` full-height inner ring                                  |
| floor darkening under a floating partition | shadow-shaped term on `edgeSetDist(partitionEdges)` — only if one reads as floating                                             |
| perimeter spacing ≠ field spacing          | openings near walls shrink by a beam width; untested whether it matters                                                         |
| pedestals / tables seen from above         | arris plan, phase 2                                                                                                             |
| array uniforms / storage buffers           | declined; revival conditions in `grid-ceiling-rooms-plan.md` Part 5                                                             |

## Housekeeping

Once this page is accepted as carrying their remainder,
`grid-ceiling-rooms-plan.md` and `room-templates-implementation.md` can move to
`../feature-plans/done/`: their open items are listed here, and their rationale
is summarized in `design-rationale.md`.
