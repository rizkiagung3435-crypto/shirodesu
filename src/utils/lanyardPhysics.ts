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

  // Fixed upper apex where the continuous lanyard loop hangs
  const apexX = 130;
  const apexY = 14;

  // Dynamic control points give the ribbon natural slack and curvature as the card moves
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
