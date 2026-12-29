# Room surface pass — what geometry must provide for screen-space effects

**Status: plan, 2026-12-25; the normal comes from the geometry since 2026-12-30.
Nothing built.** Comes after step 5 of `gallery-api-plan.md`. Nothing is missing
in trivalibs for it.

## Goal

Post-processing effects on rooms need to know what each pixel shows: where the
surface is, which way it faces, how far it is from the eye, and whether it is
**artwork or room**. Then an effect can run at different strengths on ambience
and on artwork colors.

This plan defines the pass that provides this data and the **conventions
geometry has to meet to take part**. The effects themselves (ambient occlusion,
darkening a background next to a closer edge, …) are not planned here; they are
only used to test whether the data is sufficient.

## Approach: a second, small pass

The visible shapes are drawn a second time, into their own panel, with a simple
shade that writes data instead of color. The forms are shared, so no geometry is
duplicated.

The alternative is to let the scene pass write the data as extra targets. It
saves one geometry pass, but loses on every other point:

| Extra targets in the scene pass                                                                           | Separate pass                                     |
| --------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| every shade in the scene has to write every target, so it is not opt-in                                   | scene shades stay untouched                       |
| the scene is multisampled; the resolve averages positions and normals at edges into values no surface has | no multisampling, every pixel is one real surface |
| the mirror draws the same shapes and would run the longer shades for nothing                              | the mirror is not involved                        |

Rooms have few triangles and the shade is trivial, so the extra pass should be
cheap. Step 2 measures it.

## What the pass writes

One panel at canvas size, depth-tested, not multisampled, two `Rgba16Float`
targets:

| Target    | xyz                              | w                                 |
| --------- | -------------------------------- | --------------------------------- |
| `surface` | position **relative to the eye** | distance from the eye, in meters  |
| `facing`  | world normal                     | `artwork`: 0 = room … 1 = artwork |

- **Relative to the eye**, because half floats lose precision with size: about 2
  mm at 2–4 m and 8 mm at 8–16 m. World position is `surface.xyz + eye`. Full
  floats would need the optional `float32-filterable` device feature.
- **`distance = 0` means nothing was drawn** (background, sky). All targets of a
  panel share one clear color, so the marker has to be zero.
- **`normal = (0, 0, 0)` means emitter**: the light plane. It has a distance, so
  edges in front of it are found, but effects must not darken it.
- **`artwork` is a coverage value, not a flag**, so semi-transparent paint on a
  wall gets a proportional share of both treatments.

Effects read it with `load`, never with a filtering sampler: a blend of two
surfaces is a third one that does not exist.

## The conventions

Taking part is decided **per sketch**. Within a sketch that does, every opaque
shape that can be seen has to be in the pass. A missing one is not neutral: the
buffer then shows whatever stands behind it.

### Geometry

| Need                                    | Rule                                                                                           |
| --------------------------------------- | ---------------------------------------------------------------------------------------------- |
| attribute `position: Vec3`              | required; meters; world space, or local space together with `model`                            |
| attribute `uv: Vec2`                    | only where `artwork` comes from a texture                                                      |
| attribute `behindFront: Float`          | only canvases and frames, see _Canvas sides and frames_                                        |
| attribute `normal: Vec3`                | required; points to the visible side                                                           |
| other attributes (`edges`, `along`…)    | allowed, ignored                                                                               |
| same form, same `cullMode` as the scene | otherwise scene and buffer disagree about what is visible                                      |
| opaque                                  | if the scene shade discards a pixel, the surface shade has to discard it by the same condition |

**The normal is already there.** The gallery library builds every form with it,
because baking needs it, and every face there looks to its visible side. One
shade reads `position` and `normal` by name from any of these forms, flat or
curved. With a `model`, the normal is rotated by it.

_Earlier idea:_ flat faces without a normal. The shade would have derived it
from how the position changes between neighboring pixels (`dpdx`, `dpdy`, still
missing in the shader DSL) and turned it toward the eye. That was made for
geometry whose faces point the wrong way. It stays the way for a form that has
no normals.

### Uniforms

| Name    | Bound on | Content                                                                   |
| ------- | -------- | ------------------------------------------------------------------------- |
| `vp`    | panel    | view-projection, the same binding as the scene panel                      |
| `eye`   | panel    | camera position; the name the arris fade and `open-space` already use     |
| `model` | shape    | only for movable things; **the same binding object** as the scene shape's |

Sharing the `model` binding is what keeps animated pieces correct: it is set
once and both passes follow.

### What each part of a room writes

| Part                          | normal      | artwork                                          | Change needed                                            |
| ----------------------------- | ----------- | ------------------------------------------------ | -------------------------------------------------------- |
| wall, floor, beams, partition | of the form | 0                                                | none                                                     |
| light plane                   | zero        | 0                                                | none                                                     |
| hung canvas                   | of the form | alpha of its image at `uv`                       | none: the sketch has its form and image                  |
| canvas sides                  | of the form | fades from artwork to room with `behindFront`    | the planned canvas geometry, see below                   |
| frame                         | of the form | 0: it is part of the room                        | own form and shape, sharing the canvas's `model` binding |
| artwork on a wall or floor    | of the form | alpha of the artwork texture, 0 outside its rect | the sketch writes this shade, see below                  |
| round column, sculpture       | of the form | the sketch's choice                              | none, with smooth normals from a `Mesh`                  |

### Canvas sides and frames

Planned in `canvas-frames-plan.md`, which also defines `behindFront`: the depth
in meters behind the canvas front, negative where a frame stands out. For this
pass, two things matter:

- **Frame and canvas are separate forms**, sharing the `model` binding.
- **The mask fades with the color**: `artwork` falls with `behindFront` as the
  canvas side turns to shadow color.

The shared side shading stays the right tool for the gap between canvas and
frame even with an occlusion effect: from across the room the gap is smaller
than a pixel.

## Shared code

`SurfacePass` in `sketchlib.gallery.shading`. It knows nothing about effects.
(First planned in `src/utils/room/`, which the gallery plan removes.)

- **The panel**, its `vp` / `eye` bindings and `paint()`.
- **Ready shapes** for the common cases: `room(form)`, `emitter(form)`,
  `piece(form, model, image)`. They take a form with any further fields, so they
  are `inline`, like `TextureBaker.prepare`.
- **A shader helper** that writes the two targets from position, normal and
  `artwork`. A sketch with its own case writes its own shade and calls it. That
  is the house pattern: more inputs to a shade you write, never more parameters
  on a shade you are handed. `rooms/columns` needs it, because its wall painting
  is placed by a rectangle in meters and not by `uv`.

### Needed in trivalibs

Nothing. One shade for forms with different attributes is done
(`form-attributes-plan.md`), and derivatives are not needed anymore, see
_Geometry_. A shade that writes both targets from `position` and `normal`
compiles, for a class vertex and for a named tuple with different fields.

## Where it sits in the frame

```
mirror → scene (HDR) ──┐
         surface pass ─┴→ effects → bloom → show
```

Effects run **before bloom**, on HDR color, so a darkened area does not keep the
glow of its old brightness. Bloom takes the effect's result as its `scene`.

## Limits to know

- **Jagged effect edges.** The scene is antialiased, the buffer is not. Soft
  effects hide this, a hard one-pixel outline would not.
- **Reflections are floor.** A canvas mirrored in the floor has the floor's
  position and `artwork = 0`.
- **Double darkening.** `gallery.art` already bakes a shadow around each piece,
  and `hex-partitions` darkens beam junctions. With an occlusion effect on top,
  a room has to weaken one of the two.
- **Canvas gaps and sides are already dark** from their side shading. The effect
  has to be weak there, or it darkens them again.
- **Only what is on screen.** Something just outside the frame occludes nothing,
  so occlusion can change at the screen edge while turning. The prebaked variant
  in `../rooms/design-rationale.md` has no such problem and stays the choice for
  static room corners.

## Steps

| #   | Step                                                                                        | Check                                                                                              |
| --- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 1   | **Done.** trivalibs: steps 1 to 3 of `form-attributes-plan.md`                              | see there                                                                                          |
| 2   | `SurfacePass` and a test sketch: walls, beams, light plane, one still and one moving canvas | debug view per channel: flat normals, zero on the light plane, mask follows the canvas; frame time |
| 3   | A simple background darkening in the test sketch                                            | canvas edges darken the wall, not the canvas; no false edges on a floor seen at a low angle        |
| 4   | Wall artwork with alpha, as in `columns`                                                    | mask matches the paint, soft edges included                                                        |
| 5   | A frame                                                                                     | frame reads as room, canvas as artwork                                                             |
| 6   | Docs: `../rooms/usage-guide.md`, `design-rationale.md`, `open-work.md`                      |                                                                                                    |

For step 3: compare a neighbor's position with the **plane** through the current
pixel, not the two distances. A floor seen at a low angle has large distance
steps between neighboring pixels without any edge.

Existing templates stay as they are. A room with screen effects becomes its own
template once an effect has proven itself.

## Open decisions

1. **Do frames need their own class**, separate from the room? Planned as no. If
   an effect ever has to treat them differently, `artwork` is not enough.
