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

## notch

German: **Einkerbung**, Kerbe; for a missing corner also _Aussparung_.

A piece cut out of the edge or corner of something, like the V cut into a stick
or the missing corner of an L-shape.

```
 L-shaped room         column in a wall

 ┌───────────┐         ┌───────────────┐
 │           │         │               │
 │     ┌─────┘         │     room      │
 │     │ notch         │     ┌───┐     │
 └─────┘               └─────┘   └─────┘
                             notch
```

**Here:** a place where the outline of a floor plan steps into the room, so the
room loses that area. It is made with extra points in the outer ring, not with a
second ring. The corners of a notch that protrude into the room are
[arrises](#arris).

**In code:** no name of its own. Examples: the ring in `l-room`, and
`perimeterRing` in `rooms/columns`. More in
[usage-guide.md](rooms/usage-guide.md), _Shapes_.

## pilaster

German: **Pilaster**, Wandpfeiler.

A flat, rectangular column that is part of a wall and stands out from it only a
little. It looks like a support but is often only decoration. A round column
that is partly sunk into the wall is a _half column_ or _engaged column_
(German: Halbsäule).

**Here:** the half of a square column that stands out of the outer wall. In the
plan it is a [notch](#notch) in the outer ring, so its front and its two sides
are ordinary walls.

**In code:** `perimeterRing` in `rooms/columns`.

## plinth

German: **Sockel**, Podest.

A solid, usually box-shaped base that something stands on: a statue, a vase, a
column. In a gallery it is the white box under a sculpture.

A _pedestal_ (German: Postament, Sockel) is close, and for art the two words are
often used for the same thing. In classical architecture they differ: the
pedestal is the whole support under a column or statue, often with a molded base
and top, and the plinth is only the plain square slab at the very bottom.

**Here:** a low block that stands free in the room. In the plan it is an
`Outward` ring, like a partition, only lower and more compact. No sketch has one
yet. One that is lower than the eye would also need a top face, because the
visitor looks down on it.

**In code:** no name of its own; `Ring.rect` with a small `height`.

## soffit

German: **Untersicht**, Unterseite.

The underside of a building part that is above you: of a beam, an arch, a
balcony or a roof overhang. The face you see when you look up at it.

**Here:** always the downward face of a ceiling beam. From eye height it is most
of what you see of the raster. Each beam has one soffit and up to two sides, and
the edge between soffit and side is an [arris](#arris).

**In code:** `soffitY` (height of a beam's underside), `atlas.soffitCenterDist`.
