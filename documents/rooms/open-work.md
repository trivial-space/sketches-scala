# Rooms — open work

Everything known to be missing, stale or deliberately deferred in the room
family. **This is the single list** — the archived plans are not; when a gap is
found in code, a template or a plan, it goes here. Remove an entry when it is
done.

## Planned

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
- **Canvas frames, as a shared building block in `Hanging`.** The idea was first
  noted in `sketches/rooms/canvases/PLAN.md`, before the room templates existed:
  an optional `FrameSpec` — four thin bars plus a back plane in the frame color
  — and a framed canvas omits its own back face, which the frame's back covers
  (no coplanar z-fighting). Belongs in the shared kit rather than per sketch
  because it is mechanism tied to what `Hanging` already owns:

  - **One piece, one pose.** Frame and canvas share the piece's `model` binding,
    so `Painting.moveBy` carries both and static / animated stay one case.
  - **The shadow is the frame's.** The shadow rect covers the frame's outer
    extent and its stand-off depth, not the canvas's.
  - **`hang`'s positions mean the framed piece's center**, and `PaintingSpec`
    sizes stay the canvas's; the frame adds outward.
  - **The frame's look is curation**: whether a piece is framed, profile widths
    and depth, color or material. The stage provides the geometry and the
    attachment; as with the piece shade, a sketch wanting a richer frame
    material supplies its own shade from the frame's form.

  Open before building: whether the frame is part of `PaintingSpec`
  (`frame: Maybe[FrameSpec]`) or a separate `hanging.frame(painting, spec)`;
  flat color vs. a sampled panel; whether the bars want the room's ambience
  noise so they do not read as flat plastic. **First built as an independent
  enhancement of one of the templates**, which then shows it in its curation
  block, and `building-blocks.md` gains the row. Framed animated pieces belong
  to the animated-hangs template above. Whether `canvases` uses frames is its
  own curatorial choice.

## Extraction candidates (propose, decide, then migrate every template)

| Candidate                                   | Where it is duplicated                           | Note                                                                                        |
| ------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `form(Arr[Quad[RoomVertex]])` → `Form`      | all four templates, `columns`                    | identical wrapper around `toBufferedGeometry`; tiny, so only if it earns its place          |
| `texSize` + a `maxTextureDimension2D` check | all four templates; `columns` has `checkTexSize` | two pitfalls are silent oversize textures; a shared size helper that warns would catch both |

## Gaps in the shared code (each waits for a room that needs it)

| Gap                                   | Trigger / note                                                                                           |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `boundsCeiling` flag on `Ring`        | a full-height column that must not clip the raster. `columns` works around it with an explicit clip rect |
| `bottomY` on `wallsFrom`              | anything not standing on `y = 0` — tables, raised walls                                                  |
| beam ends get no edge fade            | not observed (perimeter beams cover every end); the shared atlas cannot recover each beam's far end      |
| `BeamAtlas` supports one beam profile | a raster mixing profiles needs its own layout                                                            |
| `Footprint` → `FloorPlan` rename      | deferred at extraction, never done; purely mechanical, touches every template                            |
| column placement generator            | `columns` places its rings locally; extract if a second colonnade appears                                |
| snap alignment (face vs. centerline)  | templates snap the wall to the beam face, `columns` to its centerline; both are template code today      |
| hung pieces do not fade with distance | `open-space`: `Hanging` owns the piece shade; a copy wanting it builds its own shade from `spec.form`    |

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
  which the model behind the derived `LightOverhang` does not predict. Not seen
  since the overhang was derived; if it reappears, the mechanism is something
  else — investigate, don't widen.
- **The coffer has no reveal at the plan boundary.** A steep sightline near a
  wall sees the light plane over the perimeter beam. Read as correct; first
  suspect if a bright band at the wall top is reported.
- **`CeilTint` is both the soffit tint and the atlas clear color.** Keep them in
  step when either moves.

## Designed for, not built — build when a room asks

| Feature                                    | State of the design                                                                                                              |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| wall / floor **artwork input**             | seam settled (second input to a sketch-written shade, own resolution); no template shows it — `columns` paints into walls        |
| floor material + perturbed reflection      | screen-space offset inside the floor shade; no library change; `columns` has floor slabs                                         |
| **ambience module stack**                  | dimmed walls + prebaked spots per piece, ordered before shadows (`design-rationale.md`); `Hanging.composite` is the 2-entry case |
| prebaked **AO** module                     | same edge field applied to brightness, own radius; off by default                                                                |
| **open room with a sky**                   | consumer-supplied background pass; mirror must render it too; `open-space` has only a flat environment color                     |
| beam shadows under a directional sun       | a real directional shadow, built deliberately — never a vertical projection                                                      |
| U / T / O / H plans                        | `clipLine` split path covered only by tests; an O-shape is an `Outward` full-height inner ring                                   |
| floor darkening under a floating partition | shadow-shaped term on `edgeSetDist(partitionEdges)` — only if one reads as floating                                              |
| perimeter spacing ≠ field spacing          | openings near walls shrink by a beam width; untested whether it matters                                                          |
| pedestals / tables seen from above         | arris plan, phase 2                                                                                                              |
| array uniforms / storage buffers           | declined; revival conditions in `design-rationale.md`, _Library decisions_                                                       |
