# Glossary

Words that were unclear at some point, in the documents or the code of this repo
and of `trivalibs`, in plain English with a German translation. Most come from
architecture and construction. Alphabetical. Each entry gives the general
meaning first, then what the word means here.

## arris

Plural _arrises_. German: **Außenkante**, scharfe Kante.

The sharp outer edge where two surfaces meet and point away from each other: the
edge of a brick, a table top or a square column. You could bump into it. Its
opposite is an inside corner, like the one where two walls of a box room meet.

```
 inside corner        arris

 ████████████         ████████
 ███                  ████████
 ███   room           ████████   room
 ███                      room
```

**Here:** usually a _vertical_ convex edge: a column, the end of a free-standing
wall, the protruding corner of an L-shaped room. The ceiling beams have arrises
too, along their lower edges, where side and underside meet. In the edge fades,
`corner` always means the inside kind and `arris` the outside kind. An arris
gets a much tighter fade, because often only one of its two faces is in view.

**In code:** `Edge.arrisAtA`, `Fades.arris`, `ArrisSoften`. More in
[design-rationale.md](rooms/design-rationale.md), _Edge fades: kinds of edge,
not one radius_.

## beam

German: **Balken**, Träger.

A long, straight, horizontal building part that spans a space. In a real
building it usually carries the load of a ceiling or roof.

**Here:** one bar of the ceiling grid. The beams carry nothing; together they
form the _raster_, and you see the light plane through the gaps between them.
Parallel beams form a _family_: a square grid has two families, a triangular one
three. A _perimeter beam_ runs along a wall, its outer face flush with the wall
plane. The underside of a beam is its [soffit](#soffit).

**In code:** `Beam`, `familyBeams`, `perimeterBeams`, `BeamAtlas`. More in
[usage-guide.md](rooms/usage-guide.md).

## coffer

German: **Kassette**, as in _Kassettendecke_ (coffered ceiling).

A sunken panel in a ceiling: a box-shaped recess, open at the bottom. Classic
coffered ceilings repeat many of them in a grid, like the dome of the Pantheon
in Rome.

```
 ═══════════════════════   light plane      ┐
                                            │ coffer
                                            ┘
 ██     ██     ██     ██   beam raster
        ↑ soffit

          room
```

**Here:** not many small panels but _one_ recess above the whole room: the empty
space between the beam raster and the glowing light plane over it. It has no
side walls; the light plane simply reaches past the room's outline, so its edge
stays out of sight. "Coffer light" is the light coming from up there.

**In code:** `CofferDepth`, the height of that space. More in
[usage-guide.md](rooms/usage-guide.md), _Beam grid with a light plane_.

## hatch

Also _hatching_. German: **Schraffur**, schraffieren.

Filling a shape with evenly spaced parallel lines, as in a pencil drawing or a
technical plan. Two layers in different directions are a _cross-hatch_ (German:
Kreuzschraffur).

```
 ┌───────────────┐
 │ │ │ │ │ │ │ │ │
 │ │ │ │ ┌───────┘
 │ │ │ │ │
 └───────┘
```

In a building, a _hatch_ is something else: a small door in a floor, wall or
roof (German: Luke).

**Here:** always the drawing meaning. The lines are cut off at the outline of
the shape. A family of parallel ceiling [beams](#beam) is a hatch of the floor
plan, with a beam along each line.

**In code:** `hatchLines`, planned in
[geometry-core-plan.md](feature-plans/geometry-core-plan.md).

## soffit

German: **Untersicht**, Unterseite.

The underside of a building part that is above you: of a beam, an arch, a
balcony or a roof overhang. The face you see when you look up at it.

**Here:** always the downward face of a ceiling beam. From eye height it is most
of what you see of the raster. Each beam has one soffit and up to two sides, and
the edge between soffit and side is an [arris](#arris).

**In code:** `soffitY` (height of a beam's underside), `atlas.soffitCenterDist`.
