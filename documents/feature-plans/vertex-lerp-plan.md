# Vertices that interpolate by themselves

**Status: plan, 2026-12-29. Nothing built**, but every part was tried in a
prototype, see _Checked_. A change to trivalibs. It depends on no other plan;
step 1 of `room-passages-plan.md` needs its step 2. When finished, it is
archived in `trivalibs/documents/done/`.

It takes over the open step of
`trivalibs/documents/done/lerp-typeclass-refactor.md`, which made `Lerp` what it
is today. The rules found there stay, except for the one named below.

## Goal

Everything that calculates a new vertex between two others works for every
vertex whose fields can be interpolated, without writing anything for it:

```scala
type WallVertex = (position: Vec3, uv: Vec2)
val wall: Quad[WallVertex] = …

val (bottom, top) = wall.subdivideH // position and uv are interpolated
wall.splitByPlane(plane)
grid.subdivide(3, 3)
line.smoothEdges(…)                 // the data of a line, too
```

Today this only works for bare vectors. For a named tuple, a `Lerp` has to be
written by hand.

## The questions

| Question                                | Answer                                                                                                  |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Can `Lerp` be derived for named tuples? | Yes, with plain Scala: no macro, no class, nothing to declare. Named tuples lose nothing here           |
| Does deriving it need case classes?     | No. They work, but have no advantage over plain classes                                                 |
| Can plain classes be vertices?          | Yes, with a macro of about 50 lines. trivalibs already has one macro, for Preact components             |
| Is a library such as Magnolia needed?   | No. It adds 55 kB compressed for one vertex type, and it is made for case classes, not for named tuples |

**Named tuples stay the normal vertex.** The attributes of a shade are a named
tuple anyway, so the vertex and the shade can share one type.

## `Lerp` gets its own package

`trivalibs.graphics.interpolation`, next to `math` and `geometry`. Both use it,
and it is a basic part of the algorithms of the library.

| Moves                                                     | Stays                                                                |
| --------------------------------------------------------- | -------------------------------------------------------------------- |
| `LerpBy`, `Lerp`, `lerpIn` for a `Double`                 | `mix`, `lerp` and the Bézier functions of the vectors                |
| the instances for `Double`, `Unit` and plain tuples       | the instances of vectors and shader expressions, in their companions |
| the derived `Lerp`; later curves that work for any vertex | `NumExt.mix`, and `lerpIn` for a `FloatExpr`                         |

- **The dependencies run one way:** `utils` ← `interpolation` ← `math` ←
  `geometry`. Today `math` and `interpolation.scala` need each other, because
  the instances for plain tuples use the vector functions. Written with numbers,
  `(a._1.mix(b._1, t), …)`, they do not. The linked code stays the same.
- **Not a top-level `trivalibs.math`** together with `numbers`, as planned
  before. Everything that uses `Lerp` is in `graphics`, and moving `numbers`
  would change 63 files for nothing.
- **Sketches do not change**, they get `Lerp` from the painter prelude. In a
  file that imports both the prelude and `interpolation.*`, `lerpIn` is
  ambiguous and does not compile. One of the two is enough.
- **The instances stay out of the prelude**, as today. Imported, they would hide
  the `lerp` of the vectors.

## `Lerp` for named tuples

In the companion of `LerpBy`, so it is found without an import:

```scala
inline given namedTupleLerp: [T <: AnyNamedTuple] => LerpBy[T, Double] = …
```

It looks up the `Lerp` of every field while compiling and passes them to an
ordinary function, one per number of fields (`lerp2(l0, l1)`).

- **1 to 8 fields**, as many as a vertex has setters (`set0` to `set7`). More do
  not compile.
- **Fields can be named tuples themselves.**
- **A field without a `Lerp`**, such as a `String` or an `Int`, is a compile
  error. For such a vertex one writes an instance.
- **An own instance wins over the derived one**, for example to keep a normal at
  length 1.
- **Every field is interpolated on its own, in a straight line.** So a `normal`
  gets shorter between two different ones. This goes into the guide.

**This changes a rule** of `lerp-typeclass-refactor.md`: instances must not have
type parameters, because each use then created its own class and an object per
call. The reason stays valid, the vectors and numbers keep their fixed
instances. A derived one cannot be fixed, but it avoids the problem: the inlined
part only collects the fields, and the class exists once per number of fields.
`Pos3d` already works that way. What is left is one small object per operation,
not per vertex.

## Operations ask only for what they need

`subdivideH` and `subdivideV` require a 3D position and never use it. So a flat
quad cannot be divided. They change to `[T: Lerp]`, which follows the guideline
in `geometry.md`. `splitByPlane` keeps the position, it needs it.

`quad.at`, `quad.gridAt` and `cutOut` stay in `room-passages-plan.md`. They work
for every vertex then.

## Classes as vertices

```scala
class WallVertex(val position: Vec3, val uv: Vec2)

val wall = Quad.fromDimensionsCenter(…)((pos, uv) => WallVertex(pos, uv))
wall.subdivideH
facesToBufferedGeometry(Arr(wall))
```

**One idea for everything: a class is seen as the named tuple of its fields.**
Then nothing has to be derived twice:

```scala
trait Fields[T]:
  type Row <: AnyNamedTuple // (position: Vec3, uv: Vec2)
  def toRow(t: T): Row
  def fromRow(r: Row): T
```

The macro creates this for any class whose constructor parameters are all public
fields (`val` or `var`). Everything else uses it:

| Needs the fields                    | Gets                                                         |
| ----------------------------------- | ------------------------------------------------------------ |
| `Lerp`                              | the one of `Row`                                             |
| `Pos2d`, `Pos3d`                    | the field `position` of `Row`                                |
| `F32Layout`: size and vertex writer | the layout of `Row`                                          |
| `WithNormal`, the generated normal  | `WithNormal[Row]`                                            |
| the attributes of a shade           | `val fields = summon[Fields[WallVertex]]`, then `fields.Row` |

- **Nothing to declare**, no `derives`. `derives` would also lose the type
  `Row`.
- **Case classes work the same way** and need no code of their own.
- **The macro has to refuse tuples.** Scala's tuples are classes too, and in the
  prototype the macro replaced the fixed `Lerp` of a plain tuple once that was
  removed. That instance is faster and stays.
- **What a class adds:** a name in error messages, its own methods, fields that
  can be changed. What it costs: a second way to write a vertex, and the shade
  still needs a named tuple.
- **Interpolating creates three short-lived tuples per vertex.** Fine for
  building geometry.
- **The macro creates one small class at every place that uses it**, unlike
  `Lerp` for named tuples. The sizes below include that. Step 3 checks whether
  it can be shared.

**Recommendation: build this after steps 1 to 3 of `form-attributes-plan.md`.**
No sketch needs it today, and that plan changes how a form gets its attributes
from the vertex type. `Row` is what it has to use for a class.

## Checked

Compiled against a copy of trivalibs and run on Node, `full` link. The program
builds a grid of 150 × 150, divides every quad and writes the buffer, about
68,000 interpolated vertices.

| Vertex `position`, `uv`                  | Bundle, compressed | Time  |
| ---------------------------------------- | ------------------ | ----- |
| named tuple, `Lerp` written by hand      | 16.0 kB            | 13 ms |
| **named tuple, derived**                 | 16.3 kB            | 12 ms |
| **plain class, macro**                   | 16.7 kB            | 15 ms |
| case class, macro                        | 17.2 kB            | 14 ms |
| case class, Scala's `Mirror` and `Tuple` | 27.5 kB            | 16 ms |
| case class, Magnolia 1.4.0               | 72.0 kB            | 27 ms |

- The times vary by up to 6 ms between runs, so the first five are about equal.
  Magnolia was measured in a slower run, where the case class with the macro
  took 20 ms.
- `subdivideH`, `subdivideV`, `splitByPlane`, `Grid.subdivide`, nested tuples
  and 2 or 3 fields give the right values. For classes also `normal`, `bounds`,
  `Mesh` and `facesToBufferedGeometry`, the same buffer for a plain and a case
  class.
- `lerp` on vectors with a different `t` per component still works. That is what
  exporting instances would break.
- An instance in the companion of a class wins over the derived one.
- A field of type `String`, and a class with a private parameter, do not
  compile. **The message for the private parameter does not say why**, the
  compiler hides the one of the macro.
- The tests of trivalibs for `geometry`, `math`, `graphics` and `shader` pass
  unchanged with the prototype.
- **The move**, with `Lerp` for named tuples and without the macro: the tests
  for `geometry`, `math` and `shader` pass, 634 in all. `lerpIn` with plain
  tuples still links to plain arithmetic.
- **Not checked:** a generated normal for a class, a class vertex in a shade, a
  look at compile times.

## Steps

| #   | Step                                                                                                                                                                                  | Check                                                                                                                                                                                                                                            |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | The package `graphics.interpolation`: the move, the instances for plain tuples written with numbers, the prelude, the imports, _Source Layout_ in `trivalibs/CLAUDE.md`               | `bun run check`, `bun run test`; all sketches compile without a change; `lerpIn` with numbers, vectors and plain tuples links to the same code as before                                                                                         |
| 2   | `Lerp` for named tuples; `subdivideH` / `V` without a position; the comments in `interpolation.scala`; `geometry.md`; the to-do in `independent-todos.md` loses its part about `Lerp` | tests: 1 to 8 fields, nested, more than 8, a field without `Lerp`, an own instance; `Quad` in 2D and 3D, `Triangle`, `Grid`, `Line` with data; vector `lerp` unchanged; in a `full` link one class per number of fields; `bun run bench:compile` |
| 3   | `Fields` with its macro, used by `Lerp`, `Pos2d` / `Pos3d`, `F32Layout` and the generated normal. After `form-attributes-plan.md`, steps 1 to 3                                       | tests: plain and case class, with a type parameter, `var` fields; the same buffers as the named tuple, also with a normal; what must not compile, with a message that says why; a headless test that draws a class vertex                        |
| 4   | `geometry.md`: classes as vertices, and when they are worth it                                                                                                                        | snippets compile                                                                                                                                                                                                                                 |

## Relation to other plans

- **`room-passages-plan.md`**: its step 1 needs step 2 here, to cut walls with
  `position` and `uv`. Nothing else of it changes.
- **`gallery-api-plan.md`**: does not need it. `SurfaceAtlas` and walls with
  `edges` per vertex can be cut later without extra code. Values that are the
  same on all vertices of a wall stay the same.
- **`canvas-frames-plan.md`**: frames with up to six more attributes can be
  divided without extra code.
- **`form-attributes-plan.md`**: independent of steps 1 and 2, comes before
  step 3.
