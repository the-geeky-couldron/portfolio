// Pictures on a dot matrix, in a unit square. Each returns [x, y, size, colour, alpha].
const lerp = (a, b, k) => a + (b - a) * k;
const fract = (n) => n - Math.floor(n);
const smooth = (k) => { const c = Math.min(1, Math.max(0, k)); return c * c * (3 - 2 * c); };

const roads = [
  [[0.02, 0.2], [0.36, 0.3], [0.62, 0.22], [0.98, 0.34]],
  [[0.04, 0.55], [0.3, 0.52], [0.58, 0.6], [0.97, 0.56]],
  [[0.1, 0.86], [0.42, 0.8], [0.7, 0.88], [0.95, 0.8]],
  [[0.2, 0.03], [0.24, 0.4], [0.18, 0.7], [0.26, 0.98]],
  [[0.5, 0.02], [0.47, 0.35], [0.56, 0.66], [0.5, 0.97]],
  [[0.8, 0.04], [0.78, 0.36], [0.84, 0.64], [0.78, 0.97]],
  [[0.03, 0.96], [0.4, 0.6], [0.66, 0.4], [0.97, 0.05]],
];
const route = [[0.1, 0.86], [0.24, 0.835], [0.2, 0.6], [0.24, 0.53], [0.47, 0.565], [0.5, 0.5], [0.66, 0.4], [0.79, 0.27], [0.8, 0.13]];
const SIDE = 44;
export const COUNT = SIDE * SIDE;
// The shared 44 by 44 grid.
const cell = (i) => [((i % SIDE) + 0.5) / SIDE, (((i / SIDE) | 0) + 0.5) / SIDE];

// Distance from a point to a line, and how far along it the nearest spot is.
const nearest = (line, x, y) => {
  let best = [9, 0];
  for (let n = 0; n < line.length - 1; n++) {
    const [ax, ay] = line[n], dx = line[n + 1][0] - ax, dy = line[n + 1][1] - ay;
    const k = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
    const d = Math.hypot(x - ax - dx * k, y - ay - dy * k);
    if (d < best[0]) best = [d, (n + k) / (line.length - 1)];
  }
  return best;
};
const streets = Array.from({ length: COUNT }, (_, i) => {
  const [x, y] = cell(i);
  const [off, at] = nearest(route, x, y);
  const road = roads.findIndex((line) => nearest(line, x, y)[0] < 0.0125);
  return { x, y, at: off < 0.0155 ? at : -1, road };
});

export const scenes = {
  // Streets, with a route being driven across them.
  map(i, t) {
    const { x, y, at, road } = streets[i];
    if (at >= 0) {
      const head = fract(t * 0.12) * 1.15;
      const near = Math.exp(-(((at - head) * 12) ** 2));
      return [x, y, 3.3 + near * 2, 0, at <= head ? 1 : 0.5];
    }
    return road < 0 ? [x, y, 1.1, 2, 0.28] : [x, y, 2.4, road === 6 ? 2 : 1, 0.85];
  },
  // Blocks leave the phone and land, in order, on the drive.
  transfer(i, t) {
    const n = i % 480, u = fract(t * 0.07 - n / 480 * 0.62);
    if (i >= 960) {
      const k = (i - 960) / (COUNT - 960), big = k > 0.5, q = fract(k * 2) * 4, side = q | 0;
      // Whole steps, so the outline reads as separate dots.
      const f = Math.round((q - side) * 28) / 28;
      const [x, y, w, h] = big ? [0.55, 0.24, 0.42, 0.42] : [0.03, 0.13, 0.36, 0.74];
      const p = [[x + w * f, y], [x + w, y + h * f], [x + w - w * f, y + h], [x, y + h - h * f]][side];
      return [p[0], p[1], 1.6, 2, 0.7];
    }
    const from = [0.063 + (n % 15) * 0.021, 0.174 + ((n / 15) | 0) * 0.021];
    const to = [0.576 + (n % 24) * 0.016, 0.625 - ((n / 24) | 0) * 0.0185];
    if (i >= 480) return [from[0], from[1], 1.3, 0, 0.35];
    const k = smooth((u - 0.18) / 0.2);
    const fade = Math.min(1, u / 0.05, (1 - u) / 0.08);
    return [lerp(from[0], to[0], k), lerp(from[1], to[1], k) - Math.sin(k * Math.PI) * 0.14, 3.1, k > 0 && k < 1 ? 1 : 0, fade];
  },
  // A voice, shown like a level meter.
  wave(i, t) {
    const [x, y] = cell(i), off = Math.abs(y - 0.5) * 2;
    const env = Math.sin(Math.PI * x) ** 0.7;
    const amp = env * (0.12 + 0.82 * Math.abs(Math.sin(x * 9 - t * 1.4) * Math.sin(x * 23 + t * 2.1) * 0.7 + Math.sin(x * 4 + t * 0.8) * 0.4));
    if (off > amp) return [x, y, 1.1, 1, 0.3];
    return [x, y, 3.9 - off * 1.4, Math.abs(x - fract(t * 0.07)) < 0.012 ? 2 : off > 0.5 ? 1 : 0, 1];
  },
  // A halftone print: a low sun over moving water.
  poster(i, t) {
    const [x, y] = cell(i);
    const sy = 0.36 + Math.sin(t * 0.25) * 0.07;
    const sun = Math.hypot((x - 0.54) * 0.8, y - sy) < 0.2;
    const horizon = 0.62 + Math.sin(x * 7 + t * 0.6) * 0.022;
    const water = y > horizon;
    const size = water ? 1.6 + 2.6 * Math.abs(Math.sin(y * 34 + Math.sin(x * 6 + t) * 1.3)) : sun ? 4.3 : 0.9 + y * 1.4;
    return [0.1 + x * 0.8, y, size * 0.92, water ? 1 : sun ? 0 : 2, sun || water ? 1 : 0.5];
  },
};
