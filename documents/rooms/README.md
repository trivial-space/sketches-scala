# Rooms — living guide

What exists for building walkable art rooms, and why it is shaped the way it is.
**This folder is kept current** — unlike `../feature-plans/`, whose documents
record one milestone each and are archived when done.

**Work in progress.** The rooms library is early exploration: breaking changes
to names, functions and looks are expected.

| Page                                       | What it answers                                                           |
| ------------------------------------------ | ------------------------------------------------------------------------- |
| [design-rationale.md](design-rationale.md) | context, principles and tradeoffs — read when evolving the library itself |
| [usage-guide.md](usage-guide.md)           | what options exist, how they work, how to use them — read when building   |
| [pitfalls.md](pitfalls.md)                 | artifacts met so far, symptom → cause                                     |
| [open-work.md](open-work.md)               | the single list of what is missing, stale or deferred                     |
| [../glossary.md](../glossary.md)           | unfamiliar words in plain English, for the whole repo                     |

## Keeping it in sync

How features move between `src/`, templates, room sketches and experiments — and
which of them must follow — is `design-rationale.md`, _How the room family
grows_. This folder follows in the same change, never as a follow-up:

- **A block moves to `src/`** → `usage-guide.md`: its chapter uses the shared
  version, and its row in _API overview_ moves from the template table to the
  shared ones.
- **Code shown in the guide changes** → the snippet changes with it.
- **Anything finds a mechanism, a pitfall or a gap** → the matching page here.
- **A gap is found or closed** → `open-work.md`.
- **A doc comment in `src/` and a page here disagree** → that is a bug; fix
  whichever is stale.

## The family at a glance

| Sketch                                    | Kind                     | Adds                                                                                         |
| ----------------------------------------- | ------------------------ | -------------------------------------------------------------------------------------------- |
| `sketches/templates/rooms/grid-canvases`  | template                 | box plan, grid raster, coffer light, confinement, hanging — the reference                    |
| `sketches/templates/rooms/l-room`         | template                 | concave plan, per-wall snapping, metric light pools on the lattice                           |
| `sketches/templates/rooms/hex-partitions` | template                 | plan that keeps its size, triangular raster, perimeter beams, partitions, junction darkening |
| `sketches/templates/open-space`           | template                 | no enclosure: tiled ground, horizon fade, environment emitter, `clearOf`                     |
| `sketches/rooms/columns`                  | room sketch, in progress | monumental scale, partitioned bakes, **view-dependent arris fade**, paintings in the wall    |
| `sketches/rooms/canvases`                 | room sketch, finished    | to be reworked on the shared utils as a curated exhibition for deployment                    |
| `sketches/experiments/grid-ceiling`       | experiment               | where the coffer light and beam raster were first tried                                      |
| `sketches/experiments/gradients`          | experiment               | gradient canvases on a free-standing wall, on the shared utils                               |

Start with `usage-guide.md` and the template closest to your idea.
`design-rationale.md` gives the background and matters most when the library
itself changes.

## History

Archived in `../feature-plans/done/`: `grid-ceiling-rooms-plan.md` (where the
design was worked out, written before the code) and
`room-templates-implementation.md` (the build order of templates A, B, C and
what each step found). This folder supersedes both.
