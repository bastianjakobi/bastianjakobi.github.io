/**
 * Geometry of the scallop shell. Used at build time to render the static SVG and in the browser to
 * animate it, so the shell is complete without JavaScript.
 *
 * A shell is a fan of ribs around a hinge. Each rib carries one word whose letters grow with the
 * distance from the hinge, so every word fills its wedge.
 */

export type Orientation = 'up' | 'right';

export interface ShellSpec {
  orientation: Orientation;
  width: number;
  height: number;
  /** Position of the hinge. */
  cx: number;
  cy: number;
  /** Radius along the axis of the shell, and perpendicular to it. */
  axis: number;
  cross: number;
  /** Half of the opening angle in radians. */
  spread: number;
  /** Scale of the ears on both sides of the hinge. */
  ears: number;
  /** Radius at which the ribs start, and the closest a letter may get to the hinge. */
  hinge: number;
  textStart: number;
  /** Distance between the rim and the group labels, and their size. */
  labelGap: number;
  labelSize: number;
}

export const shellSpecs: Record<Orientation, ShellSpec> = {
  up: {
    orientation: 'up',
    width: 1440,
    height: 652,
    cx: 720,
    cy: 650,
    axis: 568,
    cross: 664,
    spread: (82 * Math.PI) / 180,
    ears: 0.8,
    hinge: 34,
    textStart: 104,
    labelGap: 38,
    labelSize: 17,
  },
  right: {
    orientation: 'right',
    width: 390,
    height: 652,
    cx: 0,
    cy: 330,
    axis: 344,
    cross: 304,
    spread: (83 * Math.PI) / 180,
    ears: 0.5,
    hinge: 18,
    textStart: 48,
    labelGap: 20,
    labelSize: 12.5,
  },
};

/** Growth lines, as fractions of the radius. They get closer towards the rim, as on a real shell. */
const growthLines = [0.36, 0.57, 0.74, 0.87, 0.96];

/** Units per em of the outlines from `glyphs.ts`. */
const unitsPerEm = 2000;

const round = (value: number) => Math.round(value * 100) / 100;
const degrees = (angle: number) => round((angle * 180) / Math.PI);

/** Places an outline with its origin at `x` on the baseline. Font outlines have their y axis up. */
const letterTransform = (x: number, size: number) => {
  const scale = (size / unitsPerEm).toFixed(5);
  return `translate(${round(x)} 0) scale(${scale} -${scale})`;
};

function radiusAt(spec: ShellSpec, angle: number): number {
  return 1 / Math.hypot(Math.cos(angle) / spec.axis, Math.sin(angle) / spec.cross);
}

/** `angle` is measured from the axis of the shell, clockwise. */
function pointAt(spec: ShellSpec, angle: number, radius: number): string {
  const direction = spec.orientation === 'up' ? angle - Math.PI / 2 : angle;
  return `${round(spec.cx + Math.cos(direction) * radius)} ${round(spec.cy + Math.sin(direction) * radius)}`;
}

/** Maps a boundary between 0 and 1 to an angle. */
export function toAngle(spec: ShellSpec, boundary: number): number {
  return (boundary * 2 - 1) * spec.spread;
}

/** Position on the shell of a point in SVG coordinates, or null when it is beside the shell. */
export function locate(
  spec: ShellSpec,
  x: number,
  y: number,
): { boundary: number; onLabels: boolean } | null {
  const dx = x - spec.cx;
  const dy = y - spec.cy;
  const angle = spec.orientation === 'up' ? Math.atan2(dx, -dy) : Math.atan2(dy, dx);
  const beyondRim = Math.hypot(dx, dy) - radiusAt(spec, angle);

  if (Math.abs(angle) > spec.spread || beyondRim > spec.labelGap + spec.labelSize) return null;
  return {
    boundary: (angle / spec.spread + 1) / 2,
    onLabels: beyondRim > spec.labelGap - spec.labelSize * 0.4,
  };
}

export interface RibGeometry {
  lit: string;
  shade: string;
  /** Transform of the word, and of each letter in it. */
  word: string;
  letters: string[];
}

export function ribGeometry(
  spec: ShellSpec,
  advances: readonly number[],
  start: number,
  end: number,
): RibGeometry {
  const from = toAngle(spec, start);
  const to = toAngle(spec, end);
  const middle = (from + to) / 2;
  const span = to - from;
  const rim = radiusAt(spec, middle);
  const bulge = Math.min(rim * span * 0.4, spec.axis * 0.055);
  const apex = pointAt(spec, middle, rim + bulge);

  const half = (edge: number) => {
    const edgeRim = radiusAt(spec, edge);
    // The control point sits on the tangent at the apex, so that both halves join smoothly.
    const turn = (middle - edge) * 0.82;
    const control = pointAt(spec, middle - turn, (rim + bulge) / Math.cos(turn));
    return (
      `M${pointAt(spec, edge, spec.hinge)}L${pointAt(spec, edge, edgeRim)}` +
      `Q${control} ${apex}L${pointAt(spec, middle, spec.hinge)}Z`
    );
  };

  // Letters grow by the factor (1 + advance * scale) from one to the next. Find the largest scale
  // that fits the width of the rib and still ends before the hinge.
  const outer = rim * 0.985;
  const growth = (scale: number) =>
    advances.reduce((total, advance) => total * (1 + advance * scale), 1);
  const available = outer / spec.textStart;
  let scale = 2 * Math.tan(Math.min(span, 1.2) / 2) * 0.93;

  if (growth(scale) > available) {
    let low = 0;
    for (let step = 0; step < 18; step += 1) {
      const candidate = (low + scale) / 2;
      if (growth(candidate) > available) scale = candidate;
      else low = candidate;
    }
    scale = low;
  }

  // Words on the left side of an upright shell run from the rim to the hinge to stay readable.
  const inwards = spec.orientation === 'up' && middle < 0;
  const letters: RibGeometry['letters'] = [];
  let radius = inwards ? outer : outer / growth(scale);

  for (const advance of advances) {
    const factor = 1 + advance * scale;
    if (inwards) {
      letters.push(letterTransform(-radius, (radius / factor) * scale));
      radius /= factor;
    } else {
      letters.push(letterTransform(radius, radius * scale));
      radius *= factor;
    }
  }

  // The cap height is about 0.7em. Turning the baseline by this angle centres every letter.
  const baseline = Math.atan(0.34 * scale);
  const direction = spec.orientation === 'up' ? middle - Math.PI / 2 : middle;
  const rotation = inwards ? direction + Math.PI - baseline : direction + baseline;

  return {
    lit: half(from),
    shade: half(to),
    word: `translate(${spec.cx} ${spec.cy}) rotate(${degrees(rotation)})`,
    letters,
  };
}

export function growthLinePaths(spec: ShellSpec, boundaries: readonly number[]): string[] {
  return growthLines.map((fraction) => {
    let path = '';

    for (let index = 0; index < boundaries.length - 1; index += 1) {
      const from = toAngle(spec, boundaries[index]!);
      const to = toAngle(spec, boundaries[index + 1]!);
      const middle = (from + to) / 2;
      const radius = radiusAt(spec, middle) * fraction;
      const bulge = Math.min(radius * (to - from) * 0.55, spec.axis * 0.1);

      if (index === 0) path += `M${pointAt(spec, from, radiusAt(spec, from) * fraction)}`;
      path += `Q${pointAt(spec, middle, radius + bulge)} ${pointAt(spec, to, radiusAt(spec, to) * fraction)}`;
    }

    return path;
  });
}

/** Transforms of the letters of a group name, centred on its ribs along the outside of the rim. */
export function labelLetters(
  spec: ShellSpec,
  advances: readonly number[],
  start: number,
  end: number,
): string[] {
  const tracking = 0.035;
  const middle = toAngle(spec, (start + end) / 2);
  // On the lower ribs, a name would stand on its head. There it runs the other way around.
  const turned = spec.orientation === 'right' && middle > 0.6;
  const turn = turned ? -1 : 1;
  const offset = spec.labelGap + (turned ? spec.labelSize * 0.7 : 0);
  const radius = radiusAt(spec, middle) + offset;
  const total = advances.reduce((sum, advance) => sum + advance + tracking, 0);
  let angle = middle - (turn * total * spec.labelSize) / radius / 2;

  return advances.map((advance) => {
    const step = (turn * (advance + tracking) * spec.labelSize) / (radiusAt(spec, angle) + offset);
    const centre = angle + step / 2;
    const direction = spec.orientation === 'up' ? centre - Math.PI / 2 : centre;
    const position = pointAt(spec, centre, radiusAt(spec, centre) + offset);

    angle += step;
    return `translate(${position}) rotate(${degrees(direction + (turn * Math.PI) / 2)}) ${letterTransform((-advance / 2) * spec.labelSize, spec.labelSize)}`;
  });
}

export function evenBoundaries(count: number): number[] {
  return Array.from({ length: count + 1 }, (_, index) => index / count);
}

/** Widens the ribs around `focus` (0 to 1) while the outer edges of the shell stay in place. */
export function magnify(boundaries: readonly number[], focus: number, strength: number): number[] {
  return boundaries.map((boundary) => {
    const range = boundary < focus ? focus : 1 - focus;
    if (range <= 0) return boundary;

    const distance = Math.abs(boundary - focus) / range;
    const moved = ((strength + 1) * distance) / (strength * distance + 1);
    return focus + Math.sign(boundary - focus) * moved * range;
  });
}

/** Gives the ribs from `first` to `last` more room than the others. */
export function widen(count: number, first: number, last: number, factor: number): number[] {
  const weights = Array.from({ length: count }, (_, index) =>
    index >= first && index <= last ? factor : 1,
  );
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  let position = 0;

  return [0, ...weights.map((weight) => (position += weight / total))];
}
