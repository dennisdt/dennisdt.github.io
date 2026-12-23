export type Pt = [x: number, y: number];
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const r = (v: number) => +v.toFixed(1);

/** Smooth path through the points (Catmull-Rom as cubic Béziers). */
export const curve = (p: Pt[]) => p.slice(1).reduce((d, c, i) => {
  const b = p[i], a = p[i - 1] ?? b, e = p[i + 2] ?? c;
  return `${d}C${r(b[0] + (c[0] - a[0]) / 6)} ${r(b[1] + (c[1] - a[1]) / 6)} ${r(c[0] - (e[0] - b[0]) / 6)} ${r(c[1] - (e[1] - b[1]) / 6)} ${r(c[0])} ${r(c[1])}`;
}, `M${r(p[0][0])} ${r(p[0][1])}`);

/** One edge of a drop of dye: from x0 to x1, swelling to height h and tapering back to y. */
const edge = (x0: number, x1: number, y: number, h: number, t: number) =>
  `C${r(mix(x0, t, .5))} ${r(y)} ${r(mix(x0, t, .5))} ${r(y - h)} ${r(t)} ${r(y - h)}H${r(x0 + x1 - t)}C${r(mix(x1, x0 + x1 - t, .5))} ${r(y - h)} ${r(mix(x1, x0 + x1 - t, .5))} ${r(y)} ${r(x1)} ${r(y)}`;

/** A closed drop, or with `closed` off, a single streakline riding inside it. */
export const drop = (x0: number, x1: number, y: number, h: number, closed = true) => {
  const t = Math.min((x1 - x0) / 2, Math.abs(h) * 6);
  const top = `M${r(x0)} ${r(y)}${edge(x0, x1, y, h, x0 + t)}`;
  return closed ? `${top}${edge(x1, x0, y, -h, x1 - t)}Z` : top;
};
