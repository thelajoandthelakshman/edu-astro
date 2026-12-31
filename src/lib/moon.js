// Lit part of a waxing Moon of radius r, as an SVG path.
export function moonPath(lit, r = 20) {
  if (lit <= 0) return '';
  const rx = r * Math.abs(1 - 2 * lit);
  return `M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${rx} ${r} 0 0 ${lit < 0.5 ? 0 : 1} 0 ${-r}Z`;
}
