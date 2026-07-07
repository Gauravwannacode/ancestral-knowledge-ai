/**
 * Read a `--c-*` theme token (stored as "R G B" 0–255 channels) and return it as
 * a normalized [r, g, b] float triple for WebGL uniforms. Falls back if the var
 * is missing (e.g. during teardown).
 */
export function readTokenRGB(
  token: string,
  fallback: [number, number, number],
): [number, number, number] {
  if (typeof window === "undefined") return fallback;
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(token)
    .trim();
  if (!raw) return fallback;
  const parts = raw.split(/\s+/).map((n) => parseFloat(n) / 255);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return fallback;
  return [parts[0], parts[1], parts[2]];
}
