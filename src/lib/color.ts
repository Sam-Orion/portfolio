/** Rotate the hue of a #rrggbb colour by `deg` degrees. */
export function hueShift(hex: string, deg: number): string {
  if (!deg) return hex;
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const mx = Math.max(r, g, b);
  const mn = Math.min(r, g, b);
  const l = (mx + mn) / 2;
  const df = mx - mn;
  let h = 0;
  let s = 0;
  if (df) {
    s = df / (1 - Math.abs(2 * l - 1));
    h =
      mx === r
        ? ((g - b) / df) % 6
        : mx === g
          ? (b - r) / df + 2
          : (r - g) / df + 4;
    h *= 60;
  }
  h = (((h + deg) % 360) + 360) % 360;
  return `hsl(${h.toFixed(0)} ${(s * 100).toFixed(0)}% ${(l * 100).toFixed(0)}%)`;
}
