# Room pitfalls — symptom → cause

Artifacts met while building the room family, and what actually caused them.
Several were misdiagnosed first; the cause column is the one that held. The
reasoning for each fix also sits beside the code it protects.

## Raster and beam atlas

| Symptom                                                                       | Cause / fix                                                                                                                                                                                                                                                          |
| ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| dashed shimmer along every beam crossing                                      | two families' soffits are **coplanar**; a depth buffer resolves interpenetrating volumes, not coplanar faces. Stagger each family's `soffitY` (`FamilyYStagger`, 0.6 mm in a room; derive it from depth precision at large scale)                                    |
| dark line along beam edges from every position                                | **atlas texels no face covers** (partial band edges, culled bands, the `u` tail of shorter beams) were black and bled in via filtering and mips. Bake with `clearColor` = the material color. Culling more faces made it _worse_ — that is what identified the cause |
| soffit/side gradient on the wrong edges — beams inside out                    | atlas **band order**: the two side faces run opposite ways in `v`. `BeamAtlas` lays the row out as the cross-section in order; do not reorder                                                                                                                        |
| light line down every beam                                                    | the soffit was ~5 texels at ambience scale, so one texel of bleed was a fifth of it. Separate `BeamCrossTexScale` across the section                                                                                                                                 |
| line at the junction on some walls but not others; reshuffles on a grid tweak | fractional atlas row height → per-beam sub-texel phase, split along family lines. `atlas.texSize` keeps rows whole. (Not the lattice snapping — that is exact by construction)                                                                                       |
| two bright lines across every junction                                        | an arris blend drawn where the crossing beam's material sits — there is no arris there. `crossing` (inside ≥ 2 families) suppresses it; its ramp must run from the strip edge **outward**                                                                            |
| light slot along every wall                                                   | the perimeter beam's outer side is culled, so the arris blend had nothing to blend toward. `atWall`, keyed on distance to the plan boundary                                                                                                                          |
| the raster vanishes after a grid tweak; console full of errors                | atlas taller than `maxTextureDimension2D` (8192). WebGPU does not throw — the texture is invalid and nothing draws. Deliberately unclamped; reduce beam count or `BeamCrossTexScale`, or split the atlas per family                                                  |
| junction darkening twice as strong as tuned                                   | in a 60° raster at equal spacing and phase **every junction is a triple point**, scoring 2 on the family count, never 1                                                                                                                                              |
| beam side faces reading inside out after darkening                            | a side darkened to the soffit's tint. Bound junction darkening as a fraction of the gap to the soffit brightness, so it cannot reach it                                                                                                                              |
| beam tops render mid-gray despite a near-white tint                           | `roomNoise` only darkens; the tint is unreachable without lifting the ambience too (`BeamTopGlow`)                                                                                                                                                                   |

## Light, bloom, tonemap

| Symptom                                                  | Cause / fix                                                                                                                                                                                                                 |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| staircase on silhouettes despite 4× MSAA                 | **no tonemap**: a hard clamp at 1.0 collapses MSAA's coverage gradations. Antialiasing encodes coverage as brightness; any many-to-one mapping strips it                                                                    |
| flat white glare plateau with a hard aliased outline     | a soft clip that still **terminates** — bloom lifts a whole region past the end. `Bloom` uses an asymptotic shoulder that never reaches 1; `toneWhite` is its length. Raising `toneKnee` toward 1 brings the clamp back     |
| the floor blooms as a second ceiling                     | the mirrored light plane above threshold after the reflection mix. The emitter is capped (~2.1 in the templates); `canvases`' `HaloColor = 8` does not transfer to a full-plane emitter. Use bloom `intensity` for strength |
| background visible in a strip near the wall/ceiling line | shallow sightlines missed the light plane. `LightOverhang` is derived from span, coffer depth and eye height. If it reappears it is a different mechanism — see `open-work.md`                                              |
| bright band at the wall top                              | first suspect: no reveal at the plan boundary, so a steep sightline sees the light plane over the perimeter beam                                                                                                            |

## Walls, edges, plan

| Symptom                                                     | Cause / fix                                                                                                                                                                           |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| soft band running down a wall near a protruding corner      | an **arris** faded with a corner's wide radius. `Fades.arris`, from `Edge.arrisAtA`; better, the view-dependent fade                                                                  |
| arris seam returns although `Fades.arris` is set            | below ~2 texels the baked fade stops resolving (0.03 m at 64 texels/m). Bake finer or evaluate the fade at runtime                                                                    |
| a short partition looks shadowed at its rim                 | the wall tint gradient anchored to the partition's own top. It depicts proximity to the **ceiling** and anchors to the room's `WallTopY`; only the noise fade follows the surface top |
| fade around a vertex that depicts nothing                   | a collinear (redundant) ring point classifies as a corner. Do not author them                                                                                                         |
| camera creeps into a corner                                 | one confinement pass satisfies only the nearest edge; a box's inner corners are already concave. `confine` runs two passes                                                            |
| camera teleported onto a wall every frame in an open space  | `confine` with only `Outward` rings — the parity is inverted. Use `clearOf`                                                                                                           |
| a gap between partitions is unreachable — an invisible wall | less than `2 × WallClearance` + body width of floor. Leave ~1.5 m                                                                                                                     |
| perimeter beam outside the room, opening runs into a corner | `snapWall`'s `inwardSign` wrong for that wall                                                                                                                                         |
| hanging on the wrong face after turning a wall              | a face chosen by ring index; edge order follows point order. Choose by geometry                                                                                                       |
| `clipLine` never splits on an L                             | correct: an axis-aligned L is monotone in both axes. Splits need a U, T, O or a diagonal family                                                                                       |

## Noise, tiling, bakes

| Symptom                                                   | Cause / fix                                                                                                                                         |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| dirt line jumps at every room corner                      | grime fields sampled in surface-local coordinates. Sample in world space (XZ only when one side is tiled)                                           |
| tiled ground seams every period                           | non-integer domain period, fractional lacunarity, or a warp scaling X/Z. Only Y may shear into X/Z; couple feature scale to tile size (`snapScale`) |
| grime or edge fade repeats across a tiled plate           | anything anchored to where an object stands baked into a tile. A tile carries only periodic fields; anchoring happens in the runtime shade          |
| the runtime `lerp(g, r, edge)` no longer matches the bake | the ambience function stopped being affine in `edge`. Keep it affine                                                                                |
| shadow darkened twice after a bake split                  | a channel multiplied by the shadow composite that should not be. Multiply grime into both ambience ends instead of giving it a channel              |
| ghost of a painting smeared across the wall               | clamp-to-edge plus mip averaging outside the painting rect. Mask the sample to the rect                                                             |
| quad shrinks at tilted normals                            | fixed in trivalibs: the inferred `Quad.fromDimensions` tangent was unnormalized                                                                     |

## Not artifacts, but traps

- **Raising `AmbienceTexScale` to sharpen artwork** — ~50× the texels for a
  field with no content at that frequency. Artwork gets its own panel.
- **Clamping atlas or bake sizes silently** — trades away the resolution the
  constant exists for; a loud failure while tuning is better.
- **Raising resolution against blur at a grazing angle** — it does not help
  there. Use anisotropic filtering: `p.samplerLinear(maxAnisotropy = 16)`, as in
  `columns`.
