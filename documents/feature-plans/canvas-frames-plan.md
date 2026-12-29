# Canvas sides and frames

**Status: plan, 2026-12-25; vertices adapted to trivalibs 2026-12-30. Nothing
built.**

First noted in `sketches/rooms/canvases/PLAN.md`; this plan replaces that note
and the entry in `../rooms/open-work.md`.

## Goal

A **technical toolkit** for framing hung pieces, plus soft edges for unframed
ones. It provides geometry, attachment and the data a shade needs. What a frame
looks like is decided in the sketch that uses it, so this plan marks the **range
the toolkit has to cover**, not the looks themselves.

Two kinds of frame mark the ends of that range:

- **Large historic frames**, for example for a reinterpretation of Monet's
  exhibition of the grainstacks (_Meules_). They recall ornate 19th-century
  frames through a **shader with noise**, not through modeled ornaments.
- **Slim contemporary frames**, in one color or with a slight texture, which
  stay in the background.

As everywhere in the rooms, light is **imitated, not simulated**, with the
simplest means that work.

## The range to cover

| Property           | From                          | To                                               |
| ------------------ | ----------------------------- | ------------------------------------------------ |
| frame              | none, only soft canvas sides  | large and heavy                                  |
| profile            | three flat faces              | several sloped faces                             |
| height             | behind the canvas front       | standing out far in front of it                  |
| meeting the canvas | a gap that darkens with depth | overlapping the canvas edge, with a small shadow |
| material           | one color                     | a shade of its own, baked or live                |
| surface detail     | none                          | ornament that knows its bands, corners, middles  |
| movement           | static                        | animated with the piece                          |

Every combination should be possible without changing the toolkit.

## One geometry, any material

All frames are the same construction with different numbers. What sets them
apart is the profile and the shade.

| Part                                 | Lives in              | Why                                 |
| ------------------------------------ | --------------------- | ----------------------------------- |
| canvas and frame geometry            | `gallery.art`, shared | the same for every piece            |
| side shading: the steps              | `gallery.art`, shared | the same for every piece            |
| side shading: strength, shadow color | sketch, with defaults | a look decision                     |
| profile, gap, frame height           | sketch                | a look decision                     |
| material                             | sketch                | carries a look, so it is not shared |

## Geometry

### The profile

A frame is a **cross-section, drawn once and run around the canvas**, with
corners cut at 45°. The cross-section is a short list of points, each with a
distance outward from the canvas edge and a height relative to the canvas front:

```
 height
   ↑            ____                        historic: a few sloped faces,
   |         __/    \                       stands out in front of the canvas
   |      __/        |
 0 ├─ canvas ─┐ ┌──┐                        slim: inner side, front, outer side
   |          │ │  │
   |          │ │  │
   └──────────┴─┴──┴───→ outward
              gap
```

- **The number of points is free**: three faces make a slim frame, a few more
  give a historic one its large shape and a believable outline against the wall.
  Everything finer is the shader's job.
- **A back plane** closes the gap at the bottom, otherwise the wall shows
  through. It has the darkest shade of the side shading. A framed canvas leaves
  out its own back face.

### Vertex attributes

All measured on the piece itself, lengths in meters:

| Attribute     | On            | Meaning                                                                                                     |
| ------------- | ------------- | ----------------------------------------------------------------------------------------------------------- |
| `behindFront` | canvas, frame | depth behind the canvas front; 0 on the front, **negative** where a frame stands out                        |
| `normal`      | canvas, frame | which way the face looks, calculated from the face                                                          |
| `inGap`       | canvas, frame | 1 for sides inside the gap, 0 for sides open to the room                                                    |
| `along`       | frame         | position along the frame side, 0 at its middle                                                              |
| `across`      | frame         | distance across the profile, following its faces from the inside out                                        |
| `halfLength`  | frame         | half the length of this side, at the same `across`; `halfLength − abs(along)` is the distance to the corner |

A shade lists only the ones it reads (`form-attributes-plan.md`).

- **How far a face looks up is `normal.y`:** 1 up, 0 sideways, −1 down, sloped
  faces in between. Rotated with the `model` it is also right for a crooked
  piece. The surface pass reads the same normal.

  _Earlier idea:_ an attribute of its own, `facingUp`, with the same values.

- **The vertices are classes**, one for the canvas and one for the frame: many
  fields, built in several places (trivalibs' `geometry.md`, _Named tuple or
  class_). `facesToBufferedGeometryWithNormal` adds the normal.
- **A picture frame is not called `Frame` in code.** That name belongs to the
  coordinates of trivalibs' geometry.

Meters, not normalized coordinates. The faces are trapezoids because of the cut
corners, and normalized coordinates would be distorted on them. Meters also keep
ornament the same size on every frame.

## Side shading: one shared function

The sides of canvases and frames are darkened by the same few steps everywhere.
Only their strength is expected to change, so this is a **shared shader
function** in `gallery.art`, like `shadowMask`, and not template code to copy.
It returns a brightness factor that any canvas or frame shade multiplies in.

| Step           | Effect                                                                                                          | Reads                        |
| -------------- | --------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| **depth**      | darker the deeper behind the front                                                                              | `behindFront`                |
| **direction**  | faces looking down are darker, faces looking up lighter, left and right in between                              | `normal.y`                   |
| **top corner** | on the left and right inner faces of a frame, a small triangle fading from the dark top to the side's own color | depth, distance from the top |

```
 looking into the gap, frame only

 ┌───────────────────┐
 │▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│  top: faces down, dark
 │▓▒░             ░▒▓│  triangle: reaches further down
 │▒░               ░▒│  the deeper it gets
 │░                 ░│  sides: medium
 │                   │
 └───────────────────┘  bottom: faces up, light
```

### Outside or in the gap

The same steps behave differently depending on where a side lies:

|              | Outside                                                              | In the gap                                                      |
| ------------ | -------------------------------------------------------------------- | --------------------------------------------------------------- |
| which sides  | all sides of an unframed canvas, **outer sides of a frame**          | inner sides of a frame, sides of a framed canvas                |
| overall      | open to the room: light, subtle                                      | enclosed: much darker                                           |
| depth        | counts from the piece's own front edge, fades gently toward the wall | counts from the canvas front, falls quickly to the shadow color |
| direction    | decides most of the look                                             | visible near the front, gives way to depth further in           |
| top triangle | none, nothing above casts a shadow                                   | on the left and right sides of the frame                        |

A frame's outer side is therefore treated exactly like the side of an unframed
canvas. The geometry marks each side with `inGap` (0 or 1), and each of the two
cases has its own strengths.

### Rules

- **Direction is a property of the face, not of the frame.** The top of a frame
  opening faces down and is dark; the top side of a canvas faces up and is
  light. One rule covers both, and sloped faces fall in between by themselves.
- **It does not depend on where a piece hangs.** At eye height the top and
  bottom of a canvas are rarely seen; hung high, its dark underside shows, hung
  low, its light top. Both are already right, so a sketch at most changes the
  strength.
- **In the gap, depth wins over direction**: the top side of a framed canvas
  faces up, but sits under the frame and still gets dark.
- **The triangle suggests the shadow of the frame's upper edge.** Its depth
  counts from the frame's own front, not from the canvas front.
- **Parameters**: one strength per step, separately for outside and gap, and the
  shadow color, all with defaults. The curves themselves are fixed.
- **Depth covers both sides of 0.** A frame higher than the canvas still catches
  light in front of it and darkens below the canvas front.
- **The canvas front may take a little of it too**, so the edge is soft from
  both sides. The distance to the nearest front edge is computed in the shader
  from local position and canvas size.
- **A frame that overlaps the canvas** has no gap. There, the same distance
  gives a narrow shadow of the frame on the artwork.

Whether the curves are computed or read from a small prebaked gradient stays
inside the function and can change later without touching a sketch.

## What a material can build on

The toolkit hands a frame shade the attributes above and the side shading. That
has to be enough for everything from a flat color to a rich ornament, and for
baking the result with `TextureBaker` (a frame unrolls into four strips).

### Options for traditional frames

A collection of ideas for whoever wants such a frame in a sketch: ways to
suggest an old frame with noise instead of geometry. None is part of the toolkit
or required, and they combine freely. The last column is what the toolkit has to
provide to keep the option open.

| Option                      | Idea                                                                                                               | Builds on             |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------ | --------------------- |
| **bands**                   | tone changes across the profile: dark hollows, bright ridges. May already say "old gilded frame" from a distance   | `across`              |
| **ornament as noise**       | stretched, warped noise, different per band, so one reads as leaves and another as beads                           | `along`, `across`     |
| **symmetry**                | mirroring the noise around the middle of a side: the order that separates ornament from plain noise                | `along`               |
| **corners and middles**     | more relief where historic frames carry their large ornaments                                                      | `along`, `halfLength` |
| **relief without geometry** | noise treated as height: edges facing up a bit lighter, facing down a bit darker, matching the shadows on the wall | position on the piece |
| **age**                     | gold worn through to a reddish ground on the ridges, dark patina in the hollows                                    | `across`, noise       |
| **gold that moves**         | a weak highlight that shifts with the viewer. Cannot be baked                                                      | eye position          |

For quiet frames, a little of the room's noise keeps a flat color from looking
like plastic, and a fine streak along `along` suggests wood or brushed metal.

## Attachment

Built on `gallery-api-plan.md`, _`art`: hung pieces_. A frame is **a second
shape with the same `model`**:

```scala
// outward from the canvas edge, height relative to the canvas front
val profile = Arr(
  Vec2(0.0, 0.0),
  Vec2(0.0, 0.01),
  Vec2(0.03, 0.01),
  Vec2(0.03, -0.08),
)

val frame = p
  .shape(frameForm(p, piece.size, profile), frameShade)
  .bind("model" := model)
shadows.instances.add(
  "model" := model,
  "size" := outerSize(piece.size, profile),
  "strength" := 0.4,
)
```

- **One `model` moves everything**: canvas, frame and shadow.
- **`Piece` stays the canvas**, in size and position. The frame adds outward, by
  the same amount on all sides, so both have the same center.
- **The shadow on the wall is the frame's**: it gets the outer size.
- **The material is the shade of the frame**, written in the sketch like any
  other.
- **The back face of a framed canvas** is left out with a parameter of
  `piece.form`.
- **The sketch adds both shapes** to its scene and its mirror.

## Working with other plans

- **`room-surface-pass-plan.md`** reads `behindFront` for its artwork mask, and
  needs frame and canvas as separate forms.
- **`view-dependent-arris-plan.md`** is about walls. Canvas and frame edges are
  small enough for a fixed soft transition.

## Stages

Each stage is useful on its own and is **built only when a sketch needs it**.
Everything above describes the full range; no stage has to wait for all of it.

```
A  slim frame ───┬──→ C  gap and overlap
B  soft sides ───┘
A  slim frame ──────→ D  data for rich materials
```

| Stage                    | Needs | Adds                                                                                                                      | Enough for                                |
| ------------------------ | ----- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| **A Slim frame**         | –     | profile run around the canvas, attachment and shadow, a plain color material; frame sits directly on the canvas edge      | contemporary works, static or animated    |
| **B Soft sides**         | –     | `behindFront`, side shading for sides open to the room: canvas sides, and a frame's outer sides if A exists               | unframed canvases, slim frames with depth |
| **C Gap and overlap**    | A, B  | `inGap` and the shading inside the gap, the top corner triangle, the back plane, the small shadow on an overlapped canvas | shadow gaps, frames that stand out        |
| **D Data for materials** | A     | `along`, `across`, `halfLength`; baking an unrolled frame                                                                 | textured and traditional frames           |

**Two things are fixed in stage A, so that later stages only add to it:**

- **The profile is a list of points from the start.** The code for three faces
  and for ten is the same, so heavy profiles come for free.
- **Frame shades list only the attributes they read**
  (`form-attributes-plan.md`). New ones can then be added to the geometry
  without breaking existing sketches.

### Checks

- **A:** corners closed, no flicker, shadow fits the frame, reflection correct,
  changing `model` moves frame and canvas together. Unframed pieces look as
  before.
- **B:** sides and front meet softly. Every canvas in every room changes, so all
  room templates need a look.
- **C:** inside the frame the top is darkest, the bottom lightest, and the
  triangles join the top without a visible line. The gap reads as deep from the
  side and does not disappear or flicker from far away.
- **D:** a plain test shade shows `along`, `across` and corner distance on a
  heavy profile; values run cleanly around the corners, also when baked.

Each stage updates `../rooms/usage-guide.md` in the same change. With stage D,
the options for traditional frames move there too, so they stay findable.

Not part of this plan: resolution, colors, reference frames and any finished
historic material. Those questions come up in the sketch that needs them.
