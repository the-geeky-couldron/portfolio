// The site-wide dot matrix: an even grid of small round dots. They swell and
// light up in a loose ring around the pointer and lean out of its way.
// One canvas, one loop.
import { motionOn, onMotionChange } from "./motion.js";
import { worlds } from "./tint.js";

export const defaults = { ring: 1, density: 1, speed: 1, mode: "ring" };
export const settings = { ...defaults };

// Dots fade out behind these, so text and drawings stay clear.
const QUIET = "main :is(h1, h2, h3, p, dt, dd, blockquote, figcaption, label, summary), main .timeline ul, main .results ol, main .dot-scene, main .hundred";

const LEVELS = 7;
const CLEAR = 30; // px of fade around text
const COLOURS = 5;
let instance = null;
let world = "home"; // kept here because a page can choose before the field starts

export const setWorld = (name) => { world = name; instance?.setWorld(name); };
export const refreshField = () => instance?.resize();

export function startField(canvas) {
  const ctx = canvas.getContext("2d");
  let w, h, dots = [], raf = 0, last = 0, clock = 0;
  let palette = worlds[world] ?? worlds.home;
  let strength = 1;
  const pointer = { x: 0, y: 0, seen: -1e9 };
  const focus = { x: 0, y: 0 };
  const ripples = [];
  const range = document.createRange();
  let zones = [], measured = -1e9;
  let gap = 10, cols = 0, rows = 0, open = new Float32Array(0), openAt = NaN;
  const buckets = Array.from({ length: LEVELS * COLOURS }, () => []);

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.75);
    w = innerWidth; h = innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    gap = Math.max(10, Math.sqrt((w * h) / 13000)) / Math.sqrt(settings.density);
    cols = Math.ceil(w / gap) + 1; rows = Math.ceil(h / gap) + 1;
    open = new Float32Array(cols * rows);
    measured = -1e9;
    dots = [];
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) dots.push({ x: i * gap, y: j * gap, c: (Math.random() * COLOURS) | 0 });
    }
    if (!focus.x) { focus.x = w * 0.5; focus.y = h * 0.45; }
    if (!motionOn()) draw(0);
  };

  const measure = (now) => {
    if (now - measured < 300) return;
    measured = now;
    openAt = NaN;
    zones = [];
    for (const el of document.querySelectorAll(QUIET)) {
      // Measure the words, not the full-width box around them.
      range.selectNodeContents(el);
      const r = (el.firstChild ? range : el).getBoundingClientRect();
      if (r.bottom < -h || r.top > h * 2 || !r.width || el.closest(".panel, .entry, .sr-only")) continue;
      zones.push([r.left, r.top + scrollY, r.right, r.bottom + scrollY]);
    }
  };
  // One value per grid cell: 0 on top of text, rising to 1 a short way outside it.
  const clearText = () => {
    if (openAt === scrollY) return;
    openAt = scrollY;
    open.fill(1);
    for (const [left, top, right, bottom] of zones) {
      const y0 = top - scrollY, y1 = bottom - scrollY;
      if (y1 < -CLEAR || y0 > h + CLEAR) continue;
      const i0 = Math.max(0, Math.floor((left - CLEAR) / gap)), i1 = Math.min(cols - 1, Math.ceil((right + CLEAR) / gap));
      const j0 = Math.max(0, Math.floor((y0 - CLEAR) / gap)), j1 = Math.min(rows - 1, Math.ceil((y1 + CLEAR) / gap));
      for (let j = j0; j <= j1; j++) {
        const oy = Math.max(y0 - j * gap, 0, j * gap - y1);
        for (let i = i0; i <= i1; i++) {
          const ox = Math.max(left - i * gap, 0, i * gap - right);
          const k = Math.hypot(ox, oy) / CLEAR, at = j * cols + i;
          if (k < open[at]) open[at] = k;
        }
      }
    }
  };

  const draw = (dt) => {
    measure(performance.now());
    clearText();
    clock += dt * settings.speed;
    const t = clock;
    const idle = performance.now() - pointer.seen > 2600;
    // With no pointer, the ring wanders on its own so phones see it move too.
    const tx = idle ? w * (0.5 + 0.3 * Math.sin(t * 0.32)) : pointer.x;
    const ty = idle ? h * (0.46 + 0.24 * Math.sin(t * 0.47 + 1)) : pointer.y;
    const ease = 1 - Math.pow(idle ? 0.985 : 0.9, dt * 60);
    focus.x += (tx - focus.x) * ease;
    focus.y += (ty - focus.y) * ease;

    const want = 1 - Math.min(scrollY / (h * 0.9), 1) * 0.55;
    strength += (want - strength) * (dt ? 0.08 : 1);
    const base = Math.min(w, h) * 0.27 * settings.ring;
    const radius = base * (1 + 0.1 * Math.sin(t * 0.9));
    const width = Math.max(58, base * 0.42);
    for (let i = ripples.length; i--;) {
      ripples[i].r += dt * 720;
      if (ripples[i].r > Math.max(w, h) * 1.2) ripples.splice(i, 1);
    }
    for (const b of buckets) b.length = 0;

    for (const d of dots) {
      const hx = d.x, hy = d.y;
      const dx = hx - focus.x, dy = hy - focus.y;
      const dist = Math.hypot(dx, dy) || 1;
      const ux = dx / dist, uy = dy / dist;
      const a = Math.atan2(dy, dx);
      const edge = radius + Math.sin(a * 3 + t * 0.7) * base * 0.13 + Math.sin(a * 5 - t * 0.5) * base * 0.07;
      const off = (dist - edge) / width;
      let glow = Math.exp(-off * off);
      let push = 0;
      if (settings.mode === "gather") {
        glow = Math.exp(-dist / (base * 1.1));
        push = -Math.min(dist * 0.45, base * glow * 0.5);
      } else {
        const inside = Math.max(0, 1 - dist / edge);
        push = inside * inside * base * (settings.mode === "scatter" ? 1.2 : 0.22) + glow * Math.sin(t * 2 - dist * 0.03) * 4;
      }
      for (const r of ripples) {
        const k = Math.hypot(hx - r.x, hy - r.y) - r.r;
        const g = Math.exp(-(k * k) / 2600) * Math.max(0, 1 - r.r / 1100);
        glow = Math.min(1, glow + g);
        push += g * 16;
      }
      const px = hx + ux * push, py = hy + uy * push;
      const i = Math.round(px / gap), j = Math.round(py / gap);
      if (i < 0 || j < 0 || i >= cols || j >= rows) continue;
      const v = (0.17 + glow * 0.83) * strength * open[j * cols + i];
      if (v < 0.03) continue;
      buckets[Math.min(LEVELS - 1, (v * LEVELS) | 0) * COLOURS + d.c].push(px, py);
    }

    ctx.clearRect(0, 0, w, h);
    for (let l = 0; l < LEVELS; l++) {
      const k = l / (LEVELS - 1), size = 0.75 + k * 1.45;
      ctx.globalAlpha = 0.4 + k * 0.58;
      for (let c = 0; c < COLOURS; c++) {
        const b = buckets[l * COLOURS + c];
        if (!b.length) continue;
        ctx.fillStyle = palette[c];
        ctx.beginPath();
        for (let i = 0; i < b.length; i += 2) {
          ctx.moveTo(b[i] + size, b[i + 1]);
          ctx.arc(b[i], b[i + 1], size, 0, 6.2832);
        }
        ctx.fill();
      }
    }
  };

  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    // Half rate while nobody is interacting, to spare batteries.
    if (now - last < (now - pointer.seen > 4000 ? 30 : 0)) return;
    draw(Math.min((now - last) / 1000, 0.05));
    last = now;
  };
  const sync = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    if (motionOn() && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); }
    else if (!motionOn()) draw(0);
  };
  // The grid stays put on screen, so a paused field still has to clear moving text.
  let queued = 0;
  const scrolled = () => {
    if (motionOn() || queued) return;
    queued = requestAnimationFrame(() => { queued = 0; draw(0); });
  };
  const move = (e) => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.seen = performance.now(); };
  const touch = (e) => move(e.touches[0]);
  const down = (e) => { move(e); if (motionOn() && ripples.length < 4) ripples.push({ x: e.clientX, y: e.clientY, r: 0 }); };

  addEventListener("pointermove", move, { passive: true });
  addEventListener("touchmove", touch, { passive: true });
  addEventListener("pointerdown", down, { passive: true });
  addEventListener("scroll", scrolled, { passive: true });
  addEventListener("resize", resize);
  document.addEventListener("visibilitychange", sync);
  const off = onMotionChange(sync);
  instance = {
    resize,
    setWorld(name) { palette = worlds[name] ?? worlds.home; measured = -1e9; if (!motionOn()) draw(0); },
  };
  resize();
  sync();

  return () => {
    cancelAnimationFrame(raf);
    removeEventListener("pointermove", move);
    removeEventListener("touchmove", touch);
    removeEventListener("pointerdown", down);
    cancelAnimationFrame(queued);
    removeEventListener("scroll", scrolled);
    removeEventListener("resize", resize);
    document.removeEventListener("visibilitychange", sync);
    off();
    instance = null;
  };
}
