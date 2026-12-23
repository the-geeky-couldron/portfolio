// Shapes made of dots, in a unit square. Each returns [x, y, size, colour, alpha].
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
const along = (line, k) => {
  const spot = Math.min(k, 0.9999) * (line.length - 1);
  const i = spot | 0;
  return [lerp(line[i][0], line[i + 1][0], spot - i), lerp(line[i][1], line[i + 1][1], spot - i)];
};

export const COUNT = 780;

export const scenes = {
  // Streets, with a route being driven across them.
  map(i, t) {
    if (i < 150) {
      const k = i / 150;
      const [x, y] = along(route, k);
      const head = fract(t * 0.12);
      const near = Math.exp(-(((k - head) * 14) ** 2));
      return [x, y, 2.3 + near * 5, 0, k <= head ? 1 : 0.45];
    }
    const j = i - 150, r = j % roads.length;
    const [x, y] = along(roads[r], (((j / roads.length) | 0) + 0.5) / 90);
    return [x, y, 1.6, r === 6 ? 2 : 1, 0.62];
  },
  // Blocks leave the phone and land, in order, on the drive.
  transfer(i, t) {
    const n = i % 260, u = fract(t * 0.07 - n / 260 * 0.62);
    if (i >= 520) {
      const k = (i - 520) / 260, big = k > 0.5, q = fract(k * 2) * 4, side = q | 0, f = q - side;
      const [x, y, w, h] = big ? [0.56, 0.24, 0.4, 0.52] : [0.05, 0.13, 0.32, 0.74];
      const p = [[x + w * f, y], [x + w, y + h * f], [x + w - w * f, y + h], [x, y + h - h * f]][side];
      return [p[0], p[1], 1.7, 2, 0.75];
    }
    const from = [0.09 + (n % 10) * 0.0267, 0.18 + ((n / 10) | 0) * 0.0255];
    const to = [0.595 + (n % 20) * 0.0174, 0.7 - ((n / 20) | 0) * 0.033];
    if (i >= 260) return [from[0], from[1], 1.5, 0, 0.3];
    const k = smooth((u - 0.18) / 0.2);
    const fade = Math.min(1, u / 0.05, (1 - u) / 0.08);
    return [lerp(from[0], to[0], k), lerp(from[1], to[1], k) - Math.sin(k * Math.PI) * 0.14, 2.5, k > 0 && k < 1 ? 1 : 0, fade];
  },
  // A voice, drawn as bars of dots.
  wave(i, t) {
    const cols = 52, rows = 15, c = i % cols, r = ((i / cols) | 0) - 7, x = c / (cols - 1);
    const env = Math.sin(Math.PI * x) ** 0.7;
    const amp = env * (0.25 + 0.75 * Math.abs(Math.sin(x * 9 - t * 1.4) * Math.sin(x * 23 + t * 2.1) * 0.7 + Math.sin(x * 4 + t * 0.8) * 0.4));
    const y = Math.sign(r) * Math.min(Math.abs(r) / 7, amp);
    return [0.03 + x * 0.94, 0.5 + y * 0.42, 2.4, Math.abs(x - fract(t * 0.07)) < 0.02 ? 2 : Math.abs(r) > 4 ? 1 : 0, Math.abs(r) / 7 <= amp + 0.01 ? 1 : 0.35];
  },
  // A halftone print: a low sun over moving water.
  poster(i, t) {
    const cols = 26, rows = 30, c = i % cols, r = (i / cols) | 0;
    const x = (c + 0.5) / cols, y = (r + 0.5) / rows;
    const sy = 0.36 + Math.sin(t * 0.25) * 0.07;
    const sun = Math.hypot((x - 0.54) * 0.86, y - sy) < 0.21;
    const horizon = 0.62 + Math.sin(x * 7 + t * 0.6) * 0.022;
    const water = y > horizon;
    const size = water ? 2 + 2.6 * Math.abs(Math.sin(y * 34 + Math.sin(x * 6 + t) * 1.3)) : sun ? 5.2 : 1.3 + y * 1.6;
    return [0.13 + x * 0.74, 0.03 + y * 0.94, size, water ? 1 : sun ? 0 : 2, sun || water ? 1 : 0.45];
  },
};
