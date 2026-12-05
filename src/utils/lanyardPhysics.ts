export interface Point2D {
  x: number;
  y: number;
}

export interface LanyardRibbonPaths {
  leftStrap: string;
  leftStitch: string;
  rightStrap: string;
  rightStitch: string;
  topArch: string;
}

export interface FlexibleClothPaths {
  collarArch: string;
  leftFoldOuter: string;
  leftFoldAccent: string;
  rightFoldOuter: string;
  rightFoldAccent: string;
  leftStrap: string;
  leftUpperBlue: string;
  leftLowerBatik: string;
  leftTextPath: string;
  rightStrap: string;
  rightUpperBlue: string;
  rightLowerBatik: string;
  rightTextPath: string;
  leftShoulderPoint: Point2D;
  leftLowerPoint: Point2D;
  rightShoulderPoint: Point2D;
  rightLowerPoint: Point2D;
  leftSlopeAngle: number;
  rightSlopeAngle: number;
  rightLowerAngle: number;
}

/**
 * Applies gentle rubber-band resistance so dragging feels tethered to the top mount.
 */
export function clampLanyardOffset(
  dx: number,
  dy: number,
  maxHorizontal = 84,
  maxDown = 58,
  maxUp = 20
): Point2D {
  const soften = (value: number, limit: number) => {
    const sign = value < 0 ? -1 : 1;
    const abs = Math.abs(value);
    if (abs <= limit * 0.55) return value;
    const extra = abs - limit * 0.55;
    return sign * Math.min(limit, limit * 0.55 + extra * 0.45);
  };

  const clampedX = soften(dx, maxHorizontal);
  const clampedY =
    dy >= 0 ? soften(dy, maxDown) : -soften(Math.abs(dy), maxUp);

  return {
    x: Number(clampedX.toFixed(2)),
    y: Number(clampedY.toFixed(2)),
  };
}

/**
 * Derives realistic pendulum swing angle (degrees) from horizontal clasp offset and idle breeze.
 */
export function computePendulumAngle(
  offsetX: number,
  breezeDeg = 0,
  restingTiltDeg = -3.5
): number {
  const dragRotation = Math.max(-24, Math.min(24, -offsetX * 0.24));
  return Number((restingTiltDeg + breezeDeg + dragRotation).toFixed(2));
}

/**
 * Generates continuous, unbroken Bezier ribbon paths from the top apex loop down to the moving buckle.
 */
export function buildLanyardRibbonPaths(
  buckleX: number,
  buckleY: number
): LanyardRibbonPaths {
  const bx = Number(buckleX.toFixed(1));
  const by = Number(buckleY.toFixed(1));

  const apexX = 130;
  const apexY = 14;

  const deltaX = bx - 130;
  const deltaY = by - 106;

  const leftCtrlX = Number((88 + deltaX * 0.42).toFixed(1));
  const leftCtrlY = Number((54 + deltaY * 0.5).toFixed(1));

  const rightCtrlX = Number((172 + deltaX * 0.42).toFixed(1));
  const rightCtrlY = Number((54 + deltaY * 0.5).toFixed(1));

  return {
    topArch: `M108 32 C108 12 152 12 152 32`,
    leftStrap: `M${apexX} ${apexY} C${leftCtrlX} ${leftCtrlY - 26} ${leftCtrlX + 10} ${leftCtrlY + 24} ${bx - 5} ${by}`,
    leftStitch: `M${apexX} ${apexY + 2} C${leftCtrlX} ${leftCtrlY - 24} ${leftCtrlX + 10} ${leftCtrlY + 22} ${bx - 5} ${by - 2}`,
    rightStrap: `M${apexX} ${apexY} C${rightCtrlX} ${rightCtrlY - 26} ${rightCtrlX - 10} ${rightCtrlY + 24} ${bx + 5} ${by}`,
    rightStitch: `M${apexX} ${apexY + 2} C${rightCtrlX} ${rightCtrlY - 24} ${rightCtrlX - 10} ${rightCtrlY + 22} ${bx + 5} ${by - 2}`,
  };
}

function lerpPt(a: Point2D, b: Point2D, t: number): Point2D {
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
  };
}

function fmt(p: Point2D): string {
  return `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
}

function splitCubicBezier(
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  p3: Point2D,
  t: number
) {
  const q0 = lerpPt(p0, p1, t);
  const q1 = lerpPt(p1, p2, t);
  const q2 = lerpPt(p2, p3, t);
  const r0 = lerpPt(q0, q1, t);
  const r1 = lerpPt(q1, q2, t);
  const s = lerpPt(r0, r1, t);

  return {
    point: s,
    firstPts: [p0, q0, r0, s] as const,
    secondPts: [s, r1, q2, p3] as const,
    full: `M${fmt(p0)} C${fmt(p1)} ${fmt(p2)} ${fmt(p3)}`,
    first: `M${fmt(p0)} C${fmt(q0)} ${fmt(r0)} ${fmt(s)}`,
    firstReversed: `M${fmt(s)} C${fmt(r0)} ${fmt(q0)} ${fmt(p0)}`,
    second: `M${fmt(s)} C${fmt(r1)} ${fmt(q2)} ${fmt(p3)}`,
  };
}

function subCubicBezier(
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  p3: Point2D,
  tStart: number,
  tEnd: number,
  reversed = false
): string {
  const firstCut = splitCubicBezier(p0, p1, p2, p3, tEnd);
  const [a0, a1, a2, a3] = firstCut.firstPts;
  const relT = tStart / tEnd;
  const secondCut = splitCubicBezier(a0, a1, a2, a3, relT);
  const [s0, s1, s2, s3] = secondCut.secondPts;
  return reversed
    ? `M${fmt(s3)} C${fmt(s2)} ${fmt(s1)} ${fmt(s0)}`
    : `M${fmt(s0)} C${fmt(s1)} ${fmt(s2)} ${fmt(s3)}`;
}

function evalCubicAt(
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  p3: Point2D,
  t: number
): { point: Point2D; angleDeg: number } {
  const mt = 1 - t;
  const x = mt ** 3 * p0.x + 3 * mt ** 2 * t * p1.x + 3 * mt * t ** 2 * p2.x + t ** 3 * p3.x;
  const y = mt ** 3 * p0.y + 3 * mt ** 2 * t * p1.y + 3 * mt * t ** 2 * p2.y + t ** 3 * p3.y;
  const tx = 3 * mt ** 2 * (p1.x - p0.x) + 6 * mt * t * (p2.x - p1.x) + 3 * t ** 2 * (p3.x - p2.x);
  const ty = 3 * mt ** 2 * (p1.y - p0.y) + 6 * mt * t * (p2.y - p1.y) + 3 * t ** 2 * (p3.y - p2.y);

  return {
    point: { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) },
    angleDeg: Number(((Math.atan2(ty, tx) * 180) / Math.PI).toFixed(1)),
  };
}

function rotOffset(origin: Point2D, dx: number, dy: number, rad: number): Point2D {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return {
    x: origin.x + dx * c - dy * s,
    y: origin.y + dx * s + dy * c,
  };
}

/**
 * Generates flexible fabric-like Bezier paths for the Graphic Designer Purple Tech lanyard.
 * Both upper neck collar/shoulders and lower straps flex dynamically with cursor hover & drag.
 */
export function buildFlexibleLanyardPaths(
  offsetX: number,
  offsetY: number,
  lagX = offsetX,
  lagY = offsetY
): FlexibleClothPaths {
  const restJoinX = 140;
  const restJoinY = 190;

  const bx = restJoinX + offsetX;
  const by = restJoinY + offsetY;

  // Cloth inertia lag creates a soft S-wave when moving or swinging
  const inertiaX = (lagX - offsetX) * 0.6;
  const inertiaY = (lagY - offsetY) * 0.35;

  // Vertical slack when lifted upward makes both ribbons bow gently outward
  const liftSlack = Math.max(0, -offsetY) * 0.55;
  // Asymmetric cloth slack: pulling right slackens the right ribbon and pulls the left ribbon taut
  const leftSlack = Math.max(0, -offsetX * 0.24) + liftSlack;
  const rightSlack = Math.max(0, offsetX * 0.24) + liftSlack;

  // Flexible upper neck loop & shoulder anchors (softly respond to cursor/drag instead of staying rigid)
  const archTilt = offsetX * 0.045 + inertiaX * 0.06;
  const leftP0: Point2D = {
    x: Number((60 + offsetX * 0.14 + inertiaX * 0.22 - leftSlack * 0.18).toFixed(1)),
    y: Number((24 + Math.max(-4, Math.min(7, offsetY * 0.1)) + leftSlack * 0.14 - archTilt).toFixed(1)),
  };
  const rightP0: Point2D = {
    x: Number((220 + offsetX * 0.14 + inertiaX * 0.22 + rightSlack * 0.18).toFixed(1)),
    y: Number((24 + Math.max(-4, Math.min(7, offsetY * 0.1)) + rightSlack * 0.14 + archTilt).toFixed(1)),
  };

  const leftP1: Point2D = {
    x: leftP0.x + 12 + offsetX * 0.16 + inertiaX * 0.45 - leftSlack * 0.45,
    y: leftP0.y + 54 + offsetY * 0.25 + inertiaY * 0.3 + leftSlack * 0.35,
  };
  const leftP2: Point2D = {
    x: bx - 24 - offsetX * 0.1 + inertiaX * 0.75 - leftSlack * 0.65,
    y: by - 54 + offsetY * 0.15 + leftSlack * 0.55,
  };
  const leftP3: Point2D = { x: bx - 5.5, y: by + 6 };

  const rightP1: Point2D = {
    x: rightP0.x - 12 + offsetX * 0.16 + inertiaX * 0.45 + rightSlack * 0.45,
    y: rightP0.y + 54 + offsetY * 0.25 + inertiaY * 0.3 + rightSlack * 0.35,
  };
  const rightP2: Point2D = {
    x: bx + 24 - offsetX * 0.1 + inertiaX * 0.75 + rightSlack * 0.65,
    y: by - 54 + offsetY * 0.15 + rightSlack * 0.55,
  };
  const rightP3: Point2D = { x: bx + 5.5, y: by + 6 };

  // Dynamic shoulder fold angles aligned to top tangent of each flexible strap
  const leftFoldRad =
    (Math.atan2(leftP1.y - leftP0.y, leftP1.x - leftP0.x) - Math.atan2(54, 12)) * 0.65;
  const rightFoldRad =
    (Math.atan2(rightP1.y - rightP0.y, rightP1.x - rightP0.x) - Math.atan2(54, -12)) * 0.65;

  const crownTop: Point2D = {
    x: 140 + offsetX * 0.08 + inertiaX * 0.15,
    y: 6 + Math.max(-3.5, Math.min(6, offsetY * 0.07 + inertiaY * 0.12)),
  };
  const crownInner: Point2D = { x: crownTop.x, y: crownTop.y + 12 };

  const archLO = rotOffset(leftP0, -8, 0, leftFoldRad);
  const archRO = rotOffset(rightP0, 8, 0, rightFoldRad);
  const archRI = rotOffset(rightP0, -6, 5, rightFoldRad);
  const archLI = rotOffset(leftP0, 6, 5, leftFoldRad);

  const collarArch = [
    `M${fmt(archLO)}`,
    `C${fmt({ x: archLO.x + 4, y: crownTop.y + 2 })} ${fmt({ x: crownTop.x - 54, y: crownTop.y })} ${fmt(crownTop)}`,
    `C${fmt({ x: crownTop.x + 54, y: crownTop.y })} ${fmt({ x: archRO.x - 4, y: crownTop.y + 2 })} ${fmt(archRO)}`,
    `L${fmt(archRI)}`,
    `C${fmt({ x: archRI.x - 4, y: crownInner.y + 3 })} ${fmt({ x: crownInner.x + 48, y: crownInner.y })} ${fmt(crownInner)}`,
    `C${fmt({ x: crownInner.x - 48, y: crownInner.y })} ${fmt({ x: archLI.x + 4, y: crownInner.y + 3 })} ${fmt(archLI)}`,
    'Z',
  ].join(' ');

  const leftFoldOuter = [
    `M${fmt(rotOffset(leftP0, -11, -1, leftFoldRad))}`,
    `C${fmt(rotOffset(leftP0, -10, -9, leftFoldRad))} ${fmt(rotOffset(leftP0, -5, -14, leftFoldRad))} ${fmt(rotOffset(leftP0, 1, -14, leftFoldRad))}`,
    `L${fmt(rotOffset(leftP0, 11, -3, leftFoldRad))}`,
    `C${fmt(rotOffset(leftP0, 9, 2, leftFoldRad))} ${fmt(rotOffset(leftP0, 8, 6, leftFoldRad))} ${fmt(rotOffset(leftP0, 8, 9, leftFoldRad))}`,
    `L${fmt(rotOffset(leftP0, -10.5, 3.5, leftFoldRad))}`,
    `C${fmt(rotOffset(leftP0, -11.2, 2, leftFoldRad))} ${fmt(rotOffset(leftP0, -11.2, 0.5, leftFoldRad))} ${fmt(rotOffset(leftP0, -11, -1, leftFoldRad))}`,
    'Z',
  ].join(' ');

  const leftFoldAccent = [
    `M${fmt(rotOffset(leftP0, -9.5, -2, leftFoldRad))}`,
    `C${fmt(rotOffset(leftP0, -8, -9, leftFoldRad))} ${fmt(rotOffset(leftP0, -4, -12.5, leftFoldRad))} ${fmt(rotOffset(leftP0, 0.5, -12.5, leftFoldRad))}`,
    `L${fmt(rotOffset(leftP0, 6.5, -5.5, leftFoldRad))}`,
    `C${fmt(rotOffset(leftP0, 3, -2, leftFoldRad))} ${fmt(rotOffset(leftP0, 0, 2.5, leftFoldRad))} ${fmt(rotOffset(leftP0, -2.5, 5.5, leftFoldRad))}`,
    'Z',
  ].join(' ');

  const rightFoldOuter = [
    `M${fmt(rotOffset(rightP0, 11, -1, rightFoldRad))}`,
    `C${fmt(rotOffset(rightP0, 10, -9, rightFoldRad))} ${fmt(rotOffset(rightP0, 5, -14, rightFoldRad))} ${fmt(rotOffset(rightP0, -1, -14, rightFoldRad))}`,
    `L${fmt(rotOffset(rightP0, -11, -3, rightFoldRad))}`,
    `C${fmt(rotOffset(rightP0, -9, 2, rightFoldRad))} ${fmt(rotOffset(rightP0, -8, 6, rightFoldRad))} ${fmt(rotOffset(rightP0, -8, 9, rightFoldRad))}`,
    `L${fmt(rotOffset(rightP0, 10.5, 3.5, rightFoldRad))}`,
    `C${fmt(rotOffset(rightP0, 11.2, 2, rightFoldRad))} ${fmt(rotOffset(rightP0, 11.2, 0.5, rightFoldRad))} ${fmt(rotOffset(rightP0, 11, -1, rightFoldRad))}`,
    'Z',
  ].join(' ');

  const rightFoldAccent = [
    `M${fmt(rotOffset(rightP0, 9.5, -2, rightFoldRad))}`,
    `C${fmt(rotOffset(rightP0, 8, -9, rightFoldRad))} ${fmt(rotOffset(rightP0, 4, -12.5, rightFoldRad))} ${fmt(rotOffset(rightP0, -0.5, -12.5, rightFoldRad))}`,
    `L${fmt(rotOffset(rightP0, -6.5, -5.5, rightFoldRad))}`,
    `C${fmt(rotOffset(rightP0, -3, -2, rightFoldRad))} ${fmt(rotOffset(rightP0, 0, 2.5, rightFoldRad))} ${fmt(rotOffset(rightP0, 2.5, 5.5, rightFoldRad))}`,
    'Z',
  ].join(' ');

  const leftSplit = splitCubicBezier(leftP0, leftP1, leftP2, leftP3, 0.72);
  const rightSplit = splitCubicBezier(rightP0, rightP1, rightP2, rightP3, 0.72);

  const leftShoulder = evalCubicAt(leftP0, leftP1, leftP2, leftP3, 0.16);
  const leftLower = evalCubicAt(leftP0, leftP1, leftP2, leftP3, 0.84);
  const rightShoulder = evalCubicAt(rightP0, rightP1, rightP2, rightP3, 0.18);
  const rightLower = evalCubicAt(rightP0, rightP1, rightP2, rightP3, 0.83);

  return {
    collarArch,
    leftFoldOuter,
    leftFoldAccent,
    rightFoldOuter,
    rightFoldAccent,
    leftStrap: leftSplit.full,
    leftUpperBlue: leftSplit.first,
    leftLowerBatik: leftSplit.second,
    leftTextPath: subCubicBezier(leftP0, leftP1, leftP2, leftP3, 0.34, 0.74, false),
    rightStrap: rightSplit.full,
    rightUpperBlue: rightSplit.first,
    rightLowerBatik: rightSplit.second,
    rightTextPath: subCubicBezier(rightP0, rightP1, rightP2, rightP3, 0.33, 0.74, true),
    leftShoulderPoint: leftShoulder.point,
    leftLowerPoint: leftLower.point,
    rightShoulderPoint: rightShoulder.point,
    rightLowerPoint: rightLower.point,
    leftSlopeAngle: leftShoulder.angleDeg,
    rightSlopeAngle: rightShoulder.angleDeg,
    rightLowerAngle: rightLower.angleDeg,
  };
}
