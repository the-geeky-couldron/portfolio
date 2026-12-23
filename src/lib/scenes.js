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

const blobs = [[0.23, 0.24, 0.13, 0], [0.7, 0.19, 0.11, 1.3], [0.48, 0.5, 0.14, 2.6], [0.84, 0.56, 0.1, 3.9], [0.19, 0.74, 0.12, 5.2], [0.64, 0.83, 0.13, 6.1]];
const tags = [[0.17, 0.36], [0.35, 0.24], [0.53, 0.4], [0.71, 0.29]];
const tray = (n) => n * 0.325;

const crack = [[0.36, 0.33], [0.42, 0.44], [0.37, 0.53], [0.47, 0.62], [0.44, 0.72], [0.5, 0.84]];
const branch = [[0.42, 0.44], [0.55, 0.49], [0.68, 0.43], [0.8, 0.5]];
const seams = Array.from({ length: COUNT }, (_, i) => {
  const [x, y] = cell(i);
  const [a, at] = nearest(crack, x, y), [b, bt] = nearest(branch, x, y);
  return a < 0.0135 ? at * 0.6 : b < 0.0135 ? 0.3 + bt * 0.7 : -1;
});
const CAT = ["..#........#..", ".###......###.", ".####....####.", ".############.", "##############", "##############", "###oo####oo###", "###oo####oo###", "##############", "######oo######", "#####o##o#####", ".############.", "..##########..", "....######...."];
// Recorded attacks by region, from the notebook, as a share of the largest.
const shares = [1, 0.89, 0.376, 0.348, 0.33, 0.247, 0.205, 0.102, 0.068];
const posts = [[0, 28], [1, 20], [1, 24], [2, 14], [0, 24], [1, 18], [0, 30], [1, 12]];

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
  // Phrases gathering into topics, with a search passing over them.
  cluster(i, t) {
    const [x, y] = cell(i);
    let best = 0, which = 0;
    blobs.forEach(([bx, by, size, turn], n) => {
      const cx = bx + Math.sin(t * 0.35 + turn) * 0.055, cy = by + Math.cos(t * 0.3 + turn * 2) * 0.055;
      const near = Math.exp(-(((x - cx) ** 2 + (y - cy) ** 2) / (size * size)));
      if (near > best) { best = near; which = n; }
    });
    const chosen = ((t / 2.4) | 0) % blobs.length === which;
    if (best < 0.3) return [x, y, 1.1, 0, 0.35];
    return [x, y, 1.6 + best * 2.9, chosen ? 2 : which % 2, chosen ? 1 : 0.8];
  },
  // A bottle being scanned, and its tags lighting up one by one.
  tagging(i, t) {
    const [x, y] = cell(i), scan = fract(t * 0.13) * 1.35;
    const half = y < 0.13 || y > 0.9 ? 0 : y < 0.22 ? 0.06 : y < 0.38 ? 0.06 + ((y - 0.22) / 0.16) * 0.1 : 0.16;
    const off = Math.abs(x - 0.25);
    if (off < half) {
      const label = y > 0.52 && y < 0.74;
      const line = Math.abs(y - (0.1 + scan * 0.82)) < 0.013;
      return [x, y, line ? 4.6 : label ? 2.2 : 3.6, line ? 2 : 0, y < 0.1 + scan * 0.82 ? 1 : 0.5];
    }
    for (let n = 0; n < tags.length; n++) {
      const [top, length] = tags[n];
      if (x > 0.56 && x < 0.56 + length && y > top && y < top + 0.09) {
        const on = scan > 0.3 + n * 0.2;
        return [x, y, on ? 4 : 1.8, on ? 1 : 2, on ? 1 : 0.4];
      }
    }
    return [x, y, 1, 2, 0.22];
  },
  // Mixed phrases dropping into three topics.
  sort(i, t) {
    const n = i % 432, topic = n % 3, slot = (n / 3) | 0, start = (n * 175) % 432;
    const from = [0.0975 + (start % 36) * 0.023, 0.06 + ((start / 36) | 0) * 0.023];
    if (i >= 864) {
      // Whole steps, so each tray's outline reads as separate dots.
      const j = i - 864, bin = j % 3, k = Math.round((((j / 3) | 0) / 356) * 54);
      const left = 0.04 + tray(bin), wide = 0.28;
      return k < 18 ? [left, 0.58 + k * 0.021, 1.7, 2, 0.7] : k < 36 ? [left + ((k - 18) / 18) * wide, 0.958, 1.7, 2, 0.7] : [left + wide, 0.958 - (k - 36) * 0.021, 1.7, 2, 0.7];
    }
    if (i >= 432) return [from[0], from[1], 1.2, 2, 0.3];
    const u = fract(t * 0.06 - (slot / 144) * 0.55), k = smooth((u - 0.12) / 0.16);
    const to = [0.0535 + tray(topic) + (slot % 12) * 0.023, 0.93 - ((slot / 12) | 0) * 0.026];
    return [lerp(from[0], to[0], k), lerp(from[1], to[1], k * k), 3, topic, Math.min(1, u / 0.05, (1 - u) / 0.08)];
  },
  // Uneven data on the left, a check in the middle, clean data on the right.
  stream(i, t) {
    const [x, y] = cell(i), c = i % SIDE, r = (i / SIDE) | 0, gate = 21;
    if (c === gate || c === gate + 1) return [x, y, r > 5 && r < 38 ? 2.8 : 1, 2, r > 5 && r < 38 ? 0.95 : 0.25];
    const flow = Math.floor(c - t * 7), roll = fract(Math.sin(r * 127.1 + flow * 311.7) * 43758.5);
    if (c < gate) {
      if (r < 5 || r > 38 || roll > 0.52) return [x, y, 1, 0, 0.25];
      return roll < 0.09 ? [x, y, 3.9, 1, 1] : [x, y, 2 + roll * 3, 0, 0.8];
    }
    const lane = r > 13 && r < 30 && r % 4 !== 1, block = (((flow % 6) + 6) % 6) < 5;
    return lane && block ? [x, y, 3.5, 0, 1] : [x, y, 1, 0, 0.25];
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
  // A bowl whose broken seam is filled with gold.
  mend(i, t) {
    const [x, y] = cell(i), dx = (x - 0.5) / 0.44, dy = (y - 0.33) / 0.5;
    const bowl = (y > 0.33 && dx * dx + dy * dy < 1) || (y >= 0.82 && y < 0.88 && Math.abs(x - 0.5) < 0.16);
    if (!bowl) return [x, y, 1, 2, 0.2];
    const at = seams[i], head = fract(t * 0.13) * 1.7;
    if (at >= 0) return at <= head ? [x, y, 4.4 + 1.2 * Math.exp(-(((at - head) * 9) ** 2)), 0, 1] : [x, y, 1, 2, 0.12];
    const patch = x > 0.42 && y < 0.5 - Math.abs(x - 0.68) * 0.12;
    return [x, y, 3, patch ? 1 : 2, patch ? 0.85 : 0.5];
  },
  // A page being read, with the matching words picked out.
  resume(i, t) {
    const [x, y] = cell(i), c = i % SIDE, r = (i / SIDE) | 0;
    if (c < 8 || c > 35 || r < 2 || r > 41) return [x, y, 1, 2, 0.2];
    if (c === 8 || c === 35 || r === 2 || r === 41) return [x, y, 2.2, 2, 0.7];
    const scan = 3 + fract(t * 0.11) * 50;
    if (Math.abs(r - scan) < 0.6) return [x, y, 4.2, 0, 1];
    if (r === 5 || r === 6) return [x, y, c > 14 && c < 29 ? 3.4 : 0.9, 2, c > 14 && c < 29 ? 0.95 : 0.2];
    const line = r - 9, wide = 10 + fract(Math.sin(line * 7.7) * 91) * 14, inset = line % 8 === 0 ? 10 : 12;
    if (line < 0 || line % 2 || r > 38 || c < inset || c > inset + wide) return [x, y, 0.9, 2, 0.18];
    const word = ((c - inset) / 4) | 0, hit = fract(Math.sin(line * 3.1 + word * 12.9) * 437) > 0.68;
    return hit && scan > r ? [x, y, 3.6, 1, 1] : [x, y, 2.5, 2, 0.6];
  },
  // Two ranked lists feeding a third.
  fusion(i, t) {
    const [x, y] = cell(i), c = i % SIDE, r = (i / SIDE) | 0;
    const side = c < 13 ? 0 : c > 30 ? 1 : c > 15 && c < 28 ? 2 : -1, row = ((r - 4) / 5) | 0, inRow = r > 3 && (r - 4) % 5 < 3 && row < 8;
    const beat = (t * 0.9) | 0, k = fract(t * 0.9);
    if (side < 0 || !inRow) {
      const travel = (c === 14 || c === 15 || c === 28 || c === 29 || c === 13 || c === 30) && inRow && row === beat % 8;
      return [x, y, travel ? 3 : 1, travel ? 1 : 2, travel ? 0.9 : 0.2];
    }
    const from = side === 0 ? 0 : side === 1 ? 31 : 16, reach = side === 2 ? 12 - row * 1.1 : 6 + fract(Math.sin(row * 5.3 + side * 9) * 77) * 7;
    if (c - from > reach) return [x, y, 1, 2, 0.2];
    const lit = side === 2 ? row <= beat % 8 : row === beat % 8;
    return [x, y, lit ? 3.4 + (side < 2 ? 1 - k : 0) : 2.4, side === 2 ? 1 : 0, lit ? 1 : 0.5];
  },
  // A TV whose clutter goes dark, tile by tile.
  tv(i, t) {
    const [x, y] = cell(i), c = i % SIDE, r = (i / SIDE) | 0;
    const stand = r > 34 && r < 38 && c > 15 && c < 28;
    if (c < 1 || c > 42 || r < 6 || r > 34) return [x, y, stand ? 2.6 : 1, 2, stand ? 0.8 : 0.2];
    if (c === 1 || c === 42 || r === 6 || r === 34) return [x, y, 2.4, 2, 0.85];
    const tc = ((c - 4) / 7.5) | 0, tr = ((r - 9) / 8) | 0;
    if (c < 4 || r < 9 || tr > 2 || tc > 4 || (c - 4) % 7.5 >= 6 || (r - 9) % 8 >= 6) return [x, y, 0.9, 2, 0.15];
    const n = tr * 5 + tc, order = (n * 7) % 15, keep = n === 6 || n === 8;
    const off = !keep && fract(t * 0.07) * 21 > order + 1;
    return keep ? [x, y, 3.8, 0, 1] : off ? [x, y, 1, 2, 0.25] : [x, y, 3, 1, 0.8];
  },
  // A question, and a reply arriving word by word.
  chat(i, t) {
    const [x, y] = cell(i), c = i % SIDE, r = (i / SIDE) | 0, at = fract(t * 0.09) * 1.25;
    if (r >= 5 && r <= 13 && c >= 16 && c <= 41) {
      const words = (r === 8 && c > 18 && c < 39) || (r === 10 && c > 18 && c < 31);
      return [x, y, words ? 3.6 : 1.9, words ? 2 : 0, words ? 1 : 0.55];
    }
    if (r >= 17 && r <= 38 && c >= 2 && c <= 34) {
      const line = (r - 19) / 2, spot = line * 28 + c - 4, text = line >= 0 && line % 1 === 0 && line < 9 && c > 3 && c < 32 - (line * 5) % 7 && fract(Math.sin(((c / 4) | 0) * 9.1 + line * 3.7) * 53) > 0.12;
      const head = at * 252;
      if (text && spot <= head) return [x, y, 3.4 + (head - spot < 3 ? 1.4 : 0), 1, 1];
      return [x, y, 1.5, 0, 0.4];
    }
    return [x, y, 1, 2, 0.18];
  },
  // Two fingertips, the gap between them, and the volume it sets.
  pinch(i, t) {
    const [x, y] = cell(i), gap = 0.07 + (Math.sin(t * 1.1) * 0.5 + 0.5) * 0.25;
    if (x < 0.2) {
      const bar = x > 0.05 && y > 0.12 && y < 0.88, on = (0.88 - y) / 0.76 < (gap - 0.07) / 0.25;
      return bar ? [x, y, on ? 4 : 1.8, on ? 0 : 2, on ? 1 : 0.4] : [x, y, 1, 2, 0.18];
    }
    const cx = 0.6, cy = 0.48, a = [cx - gap * 0.75, cy + gap * 0.65], b = [cx + gap * 0.75, cy - gap * 0.65];
    const thumb = Math.hypot(x - a[0], y - a[1]), finger = Math.hypot(x - b[0], y - b[1]);
    const near = Math.min(thumb, finger);
    if (near < 0.075) return [x, y, 4.4, thumb < finger ? 1 : 0, 1];
    if (nearest([a, b], x, y)[0] < 0.0135) return [x, y, 3, 2, 0.9];
    const ripple = Math.abs(near - 0.09 - fract(t * 0.5) * 0.12) < 0.012;
    return [x, y, ripple ? 2.4 : 1.1, 2, ripple ? 0.6 : 0.24];
  },
  // A beating heart, with its trace running underneath.
  pulse(i, t) {
    const [x, y] = cell(i), c = i % SIDE, r = (i / SIDE) | 0, beat = fract(t * 0.95);
    if (r > 32) {
      const head = fract(t * 0.24) * 1.1, p = c % 15;
      const level = p === 6 ? -1 : p === 7 ? -5 : p === 8 ? 3 : p === 9 ? -1 : 0, prev = p === 7 ? -1 : p === 8 ? -5 : p === 9 ? 3 : level;
      const on = r - 38 >= Math.min(level, prev) && r - 38 <= Math.max(level, prev), past = head - x;
      if (on && past > 0 && past < 0.75) return [x, y, 3.2 + (past < 0.03 ? 1.4 : 0), past < 0.03 ? 2 : 0, 1 - past];
      return [x, y, 1, 2, 0.2];
    }
    const swell = 0.28 + 0.026 * Math.exp(-beat * 7) + 0.016 * Math.exp(-(((beat - 0.28) * 14) ** 2));
    const hx = (x - 0.5) / swell, hy = -(y - 0.41) / swell;
    const inside = (hx * hx + hy * hy - 1) ** 3 - hx * hx * hy ** 3;
    return inside < 0 ? [x, y, 2.6 + Math.min(1.8, -inside * 2), inside > -0.16 ? 1 : 0, 1] : [x, y, 1, 2, 0.2];
  },
  // A cat, forming out of pixels as training goes on.
  cat(i, t) {
    const [x, y] = cell(i), c = i % SIDE, r = (i / SIDE) | 0;
    const mark = CAT[((r - 1) / 3) | 0]?.[((c - 1) / 3) | 0] ?? ".", learned = Math.min(1, fract(t * 0.08) * 1.5);
    const noise = fract(Math.sin(i * 12.9898) * 43758.5), wobble = 0.5 + 0.5 * Math.sin(t * 2.2 + noise * 40);
    const known = smooth((learned - noise * 0.75) * 5), blink = fract(t * 0.31) > 0.94;
    const size = mark === "o" ? (blink ? 1.2 : 4.4) : mark === "#" ? 3.2 : 1;
    return [x, y, lerp(0.9 + wobble * 2.8, size, known), known < 0.5 ? (noise > 0.5 ? 1 : 2) : mark === "o" ? 1 : 0, lerp(0.35 + wobble * 0.3, mark === "." ? 0.2 : 1, known)];
  },
  // One bar for each region, longest first.
  regions(i, t) {
    const [x, y] = cell(i), c = i % SIDE, r = (i / SIDE) | 0, row = ((r - 2) / 4.5) | 0;
    if (r < 2 || row > 8 || (r - 2) % 4.5 >= 3 || c < 2 || c > 41) return [x, y, 1, 2, 0.18];
    const grow = smooth((fract(t * 0.06) * 14 - row * 0.5) / 2.5), length = Math.max(1, shares[row] * 40) * grow;
    return c - 2 < length ? [x, y, 3.4, row ? 0 : 1, 1] : [x, y, 1.2, 2, 0.3];
  },
  // Questions and replies, posted one after another.
  thread(i, t) {
    const [x, y] = cell(i), c = i % SIDE, r = (i / SIDE) | 0, row = ((r - 2) / 5) | 0, post = posts[row], line = (r - 2) % 5;
    if (r < 2 || !post || line > 3) return [x, y, 1, 2, 0.18];
    const left = 2 + post[0] * 5, on = fract(t * 0.08) * 13 > row + 0.4;
    if (!on) return [x, y, 1, 2, 0.18];
    if (c >= left && c < left + 3 && line < 3) return [x, y, 4, post[0] ? 0 : 1, 1];
    const text = c > left + 4 && c < left + 4 + post[1] - (line === 2 ? 7 : 0) && (line === 0 || line === 2);
    return text ? [x, y, 2.8, post[0] ? 0 : 2, 0.9] : [x, y, 1, 2, 0.18];
  },
  // A plain question lighting up the rows that answer it.
  table(i, t) {
    const [x, y] = cell(i), c = i % SIDE, r = (i / SIDE) | 0, at = fract(t * 0.1) * 1.6;
    if (r >= 3 && r <= 7) {
      const text = r > 3 && r < 7 && c > 3 && c < 37 && c % 7 !== 3 && (c - 4) / 33 < at * 3;
      return [x, y, text ? 3 : c > 1 && c < 42 ? 1.6 : 1, text ? 1 : 2, text ? 1 : 0.35];
    }
    const row = ((r - 12) / 4) | 0, col = ((c - 2) / 8) | 0;
    if (r < 12 || row > 6 || (r - 12) % 4 > 1 || c < 2 || col > 4 || (c - 2) % 8 > 5) return [x, y, 1, 2, 0.18];
    const hit = row > 0 && [2, 3, 6].includes(row) && at > 0.4 + row * 0.08;
    return row === 0 ? [x, y, 3, 2, 0.9] : hit ? [x, y, 3.9, 0, 1] : [x, y, 2, 2, 0.45];
  },
  // Belief about a number, narrowing as evidence arrives.
  posterior(i, t) {
    const [x, y] = cell(i), k = 0.5 - 0.5 * Math.cos(t * 0.55), mean = 0.36 + k * 0.2, wide = 0.21 - k * 0.13;
    const height = (0.3 + k * 0.5) * Math.exp(-(((x - mean) / wide) ** 2) / 2), up = 0.92 - y;
    if (up < 0) return [x, y, 1, 2, 0.2];
    if (up < height) return [x, y, 3.4, Math.abs(x - mean) < 0.013 ? 2 : up > height - 0.05 ? 1 : 0, 1];
    const old = 0.3 * Math.exp(-(((x - 0.36) / 0.21) ** 2) / 2);
    return Math.abs(up - old) < 0.013 ? [x, y, 2.2, 2, 0.7] : [x, y, 1, 2, 0.2];
  },
  // Two sets sliding together, with the overlap lit.
  overlap(i, t) {
    const [x, y] = cell(i), gap = 0.15 + Math.sin(t * 0.6) * 0.08;
    const a = Math.hypot(x - 0.5 + gap, y - 0.5) < 0.29, b = Math.hypot(x - 0.5 - gap, y - 0.5) < 0.29;
    return a && b ? [x, y, 4.3, 1, 1] : a ? [x, y, 2.9, 0, 0.9] : b ? [x, y, 2.9, 2, 0.65] : [x, y, 1, 2, 0.2];
  },
};
