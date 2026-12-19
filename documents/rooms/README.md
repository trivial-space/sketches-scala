# Rooms — living guide

What exists for building walkable art rooms, and why it is shaped the way it is.
**This folder is kept current** — unlike `../feature-plans/`, whose documents
record one milestone each and are archived when done. When a room util, a
template or a load-bearing decision changes, update the page here in the same
change.

| Page                                       | What it answers                                                      |
| ------------------------------------------ | -------------------------------------------------------------------- |
| [design-rationale.md](design-rationale.md) | why stage vs. curation, why templates + free functions, house rules  |
| [building-blocks.md](building-blocks.md)   | every block: shared API in `src/`, and copy-and-adjust template code |
| [open-work.md](open-work.md)               | what the current plans still leave open, grouped by kind             |

## The family at a glance

| Sketch                                    | Kind                 | Adds                                                                                      |
| ----------------------------------------- | -------------------- | ----------------------------------------------------------------------------------------- |
| `sketches/templates/rooms/grid-canvases`  | template             | box plan, grid raster, coffer light, confinement, hanging — the reference                 |
| `sketches/templates/rooms/l-room`         | template             | concave plan, per-wall snapping, metric light pools on the lattice                        |
| `sketches/templates/rooms/hex-partitions` | template             | non-snappable plan, triangular raster, perimeter beams, partitions, junction darkening    |
| `sketches/templates/open-space`           | template             | no enclosure: tiled ground, horizon fade, environment emitter, `clearOf`                  |
| `sketches/rooms/columns`                  | regular, in progress | monumental scale, partitioned bakes, **view-dependent arris fade**, paintings in the wall |
| `sketches/rooms/canvases`                 | regular, finished    | the original look; not yet rebuilt on the shared utils                                    |
| `sketches/experiments/gradients`          | experiment           | gradient canvases on a free-standing wall, on the shared utils                            |

Read order for a newcomer: `design-rationale.md`, then
`sketches/templates/rooms/grid-canvases/PLAN.md`, then `building-blocks.md` as a
reference.

## History

The design was worked out in two feature plans, now in `../feature-plans/`:
`grid-ceiling-rooms-plan.md` (the why, written before the code) and
`room-templates-implementation.md` (the build order A → X → B/C and what each
step found). They hold the full derivations and the record of artifacts and
their causes; this folder holds the current state.
