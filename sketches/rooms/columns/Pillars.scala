package sketches.rooms.columns

import trivalibs.graphics.geometry.Quad
import trivalibs.prelude.core.{*, given}
import trivalibs.prelude.painter.{*, given}
import trivalibs.utils.random.*

// ---------------------------------------------------------------------------
// Tunables — the pillar algorithm, all relative to the pillar's own size
// ---------------------------------------------------------------------------

val PaletteHueCount = 6

// segment height, as a fraction of the height still to fill
val MinSegment = 0.1
val MaxSegment = 0.45
val SegmentGap = 0.004

// segment rect variation, as a fraction of the pillar width
val SegmentWidthJitter = 0.06
val SegmentShiftJitter = 0.06

// reference block corner displacement, as a fraction of the pillar width
val VertexJitter = 0.015

// each of a block's two quads against its reference block, as a fraction of
// the pillar width: a whole-quad shift in any direction, then its own corners
val InstanceShift = 0.022
val InstanceVertexJitter = 0.015

val HueJitter = 0.015
val SaturationJitter = 0.21
val ValueJitter = 0.28

// how far jittered corners can reach past the pillar rect, as a fraction of width
val PillarMarginRatio =
  (VertexJitter + InstanceShift + InstanceVertexJitter + SegmentShiftJitter
    + SegmentWidthJitter * 0.5) * 2.0

// ---------------------------------------------------------------------------
// Palette
// ---------------------------------------------------------------------------

class RoomPalette:
  val hueOffset = rand() * (1.0 / PaletteHueCount)

  val choices = Arr[Vec3]()
  for
    i <- 0 until PaletteHueCount
    n = i.toDouble + hueOffset
    j <- 0 to 1
  do
    choices.push(
      Vec3(
        n / PaletteHueCount + randNormal11() * 0.1,
        (randNormal01() * 0.8 + 0.45).clamp01,

        // tested with hsl
        if j == 0 then randNormal01() * 0.35 + 0.08
        else (randNormal01() * 0.16 + 0.47).clamp01,

        // good woth hsv
        // if j == 0 then randNormal01() * 0.65 + 0.03
        // else (randNormal01() * 0.75 + 0.45).clamp01,
      ),
    )

def pickMany(from: Arr[Vec3], count: Int): Arr[Vec3] =
  val picked = Arr[Vec3]()
  for _ <- 0 until count do picked.push(from.pick())
  picked

def pickDistinct(from: Arr[Vec3], count: Int): Arr[Vec3] =
  val shuffled = from.shuffled()
  val picked = Arr[Vec3]()
  for i <- 0 until count.min(shuffled.length) do picked.push(shuffled(i))
  picked

// ---------------------------------------------------------------------------
// Color strategies
// ---------------------------------------------------------------------------

trait PillarColorStrategy:
  def next(): Arr[Vec3]

def pillarColorStrategy(palette: RoomPalette): PillarColorStrategy =
  DriftingColors(palette)
  // GroupedColors(palette)

class GroupedColors(
    palette: RoomPalette,
    pillarsPerGroup: Int = 5,
    groupColorCount: Int = 4,
    pillarColorCount: Int = 3,
    dropFromPalette: Int = 3,
) extends PillarColorStrategy:
  private val candidates =
    palette.choices.shuffled().jsSlice(dropFromPalette)
  private var group = pickDistinct(candidates, groupColorCount)
  private var pillarsInGroup = 0

  def next(): Arr[Vec3] =
    if pillarsInGroup == pillarsPerGroup then
      group = pickDistinct(candidates, groupColorCount)
      pillarsInGroup = 0
    pillarsInGroup += 1
    pickMany(group, pillarColorCount)

class DriftingColors(
    palette: RoomPalette,
    selectionSize: Int = 4,
    swapsPerPillar: Int = 1,
    dropFromPalette: Int = 3,
) extends PillarColorStrategy:
  private val candidates =
    palette.choices.shuffled().jsSlice(dropFromPalette)
  private val selection = pickDistinct(candidates, selectionSize)

  private def swapCandidates(index: Int): Arr[Vec3] =
    candidates.filter: c =>
      c == selection(index) || selection.indexOf(c) < 0

  def next(): Arr[Vec3] =
    for _ <- 0 until swapsPerPillar do
      val index = randInt(selection.length)
      selection(index) = swapCandidates(index).pick()
    selection.jsSlice()

// ---------------------------------------------------------------------------
// Pillar
// ---------------------------------------------------------------------------

class PaintedQuad(val quad: Quad[Vec2], val hsl: Vec3)

class PillarPainting(val width: Double, val height: Double, colors: Arr[Vec3]):
  private def randomOffset(scale: Double): Vec2 =
    Vec2(rand().fit0111, rand().fit0111) * (scale * width)

  private def segmentSpan(): (left: Double, right: Double) =
    val segmentWidth = width * (1.0 + randNormal11() * SegmentWidthJitter)
    val center = width * (0.5 + randNormal11() * SegmentShiftJitter)
    (left = center - segmentWidth * 0.5, right = center + segmentWidth * 0.5)

  private def referenceBlock(
      span: (left: Double, right: Double),
      bottom: Double,
      segment: Double,
  ): Quad[Vec2] =
    val gap = SegmentGap * height
    val top = bottom + segment - gap
    val low = bottom + gap
    def corner(x: Double, y: Double) = Vec2(x, y) + randomOffset(VertexJitter)
    Quad(
      corner(span.left, top),
      corner(span.left, low),
      corner(span.right, low),
      corner(span.right, top),
    )

  private def instanceOf(reference: Quad[Vec2]): Quad[Vec2] =
    val shift = randomOffset(InstanceShift)
    def corner(c: Vec2) = c + shift + randomOffset(InstanceVertexJitter)
    Quad(
      corner(reference.tl),
      corner(reference.bl),
      corner(reference.br),
      corner(reference.tr),
    )

  private def variedColor(hsv: Vec3): Vec3 =
    Vec3(
      hsv.x + randNormal11() * HueJitter,
      (hsv.y + randNormal11() * SaturationJitter).clamp01,
      (hsv.z + randNormal11() * ValueJitter).clamp01,
    )

  val segments = Arr[Double]()
  private var remaining = height
  while remaining > height * MaxSegment do
    val segment = randInRange(MinSegment, MaxSegment) * remaining
    segments.push(segment)
    remaining -= segment
  segments.push(remaining)
  segments.shuffle()

  val quads = Arr[PaintedQuad]()
  private var bottom = 0.0
  for segment <- segments do
    val pairColor = colors.pick()
    val reference = referenceBlock(segmentSpan(), bottom, segment)
    for _ <- 0 to 1 do
      quads.push(PaintedQuad(instanceOf(reference), variedColor(pairColor)))
    bottom += segment

  quads.sort((a, b) => if a.hsl.z < b.hsl.z then -1 else 1)
