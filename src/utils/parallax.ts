export interface ParallaxRange {
  from: number;
  to: number;
}

/**
 * Returns alternating staggered vertical parallax ranges for project columns on desktop,
 * collapsing to neutral [0, 0] on stacked single-column mobile viewports to prevent card overlap.
 */
export function getProjectColumnParallaxRange(
  index: number,
  isDesktopGrid: boolean,
  prefersReduced: boolean
): [number, number] {
  if (prefersReduced || !isDesktopGrid) {
    return [0, 0];
  }
  return index % 2 === 0 ? [22, -22] : [-18, 18];
}

/**
 * Returns [from, to] scroll parallax range gated by reduced-motion preference.
 */
export function getParallaxRange(
  from: number,
  to: number,
  prefersReduced: boolean
): [number, number] {
  return prefersReduced ? [0, 0] : [from, to];
}
