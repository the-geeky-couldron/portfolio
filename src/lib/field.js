// The site-wide dot field. Dashes gather in a loose ring around the pointer,
// lean towards it and part in the middle. One canvas, one loop.
import { motionOn, onMotionChange } from "./motion.js";
import { worlds } from "./tint.js";

export const defaults = { ring: 1, density: 1, speed: 1, mode: "ring" };
export const settings = { ...defaults };

// Dots fade out behind these, so text stays easy to read.
const QUIET = "main :is(h1, h2, h3, p, dt, dd, blockquote, figcaption, label, summary), main .timeline ul, main .results ol";

const LEVELS = 6;
const COLOURS = 5;
let instance = null;

export const setWorld = (name) => instance?.setWorld(name);
export const refreshField = () => instance?.resize();

export function startField(canvas) {
  const ctx = canvas.getContext("2d");
  let w, h, dots = [], raf = 0, last = 0, clock = 0;
  let palette = worlds.home;
  let strength = 1;
  const pointer = { x: 0, y: 0, seen: -1e9 };
  const focus = { x: 0, y: 0 };
  const ripples = [];
  let zones = [], measured = -1e9;
  const buckets = Array.from({ length: LEVELS * COLOURS }, () => []);

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.75);
    w = innerWidth; h = innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(1900, Math.max(380, (w * h) / 720)) * settings.density;
    const gap = Math.sqrt((w * h) / count);
    dots = [];
    for (let y = gap / 2; y < h + gap; y += gap) {
      for (let x = gap / 2; x < w + gap; x += gap) {
        dots.push({
          x: x + (Math.random() - 0.5) * gap * 1.1,
          y: y + (Math.random() - 0.5) * gap * 1.1,
          s: Math.random() * 6.28,
          c: (Math.random() * COLOURS) | 0,
        });
      }
    }
    if (!focus.x) { focus.x = w * 0.5; focus.y = h * 0.45; }
    if (!motionOn()) draw(0);
  };

  const measure = (now) => {
    if (now - measured < 300) return;
    measured = now;
    zones = [];
    for (const el of document.querySelectorAll(QUIET)) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -h || r.top > h * 2 || !r.width || el.closest(".panel, .entry, .sr-only")) continue;
      zones.push([r.left, r.top + scrollY, r.right, r.bottom + scrollY]);
    }
  };
  // 0 on top of text, rising to 1 a short way outside it.
  const openness = (x, y) => {
    let k = 1;
    for (const z of zones) {
      const ox = Math.max(z[0] - x, 0, x - z[2]), oy = Math.max(z[1] - scrollY - y, 0, y - z[3] + scrollY);
      if (ox < 40 && oy < 40) k = Math.min(k, Math.hypot(ox, oy) / 40);
    }
    return k;
  };

  const draw = (dt) => {
    measure(performance.now());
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
    const shift = (scrollY * 0.14) % h;
    for (let i = ripples.length; i--;) {
      ripples[i].r += dt * 720;
      if (ripples[i].r > Math.max(w, h) * 1.2) ripples.splice(i, 1);
    }
    for (const b of buckets) b.length = 0;

    for (const d of dots) {
      const hx = d.x + Math.sin(t * 0.5 + d.s) * 5;
      let hy = d.y - shift;
      if (hy < -20) hy += h + 20;
      hy += Math.cos(t * 0.4 + d.s) * 5;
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
        push = -Math.min(dist * 0.55, base * glow * 0.9);
      } else {
        const inside = Math.max(0, 1 - dist / edge);
        push = inside * inside * base * (settings.mode === "scatter" ? 1.5 : 0.55) + glow * Math.sin(t * 2 + d.s) * 7;
      }
      for (const r of ripples) {
        const k = Math.hypot(hx - r.x, hy - r.y) - r.r;
        const g = Math.exp(-(k * k) / 2600) * Math.max(0, 1 - r.r / 1100);
        glow = Math.min(1, glow + g);
        push += g * 16;
      }
      const px = hx + ux * push, py = hy + uy * push;
      const open = zones.length ? openness(px, py) : 1;
      if (open < 0.12) continue;
      const v = (0.16 + glow * 0.84) * strength * open;
      const level = Math.min(LEVELS - 1, (v * LEVELS) | 0);
      const len = 0.4 + glow * 4.2;
      buckets[level * COLOURS + d.c].push(px - ux * len, py - uy * len, px + ux * len, py + uy * len);
    }

    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = "round";
    for (let l = 0; l < LEVELS; l++) {
      ctx.globalAlpha = 0.22 + (l / (LEVELS - 1)) * 0.76;
      ctx.lineWidth = 1.5 + l * 0.34;
      for (let c = 0; c < COLOURS; c++) {
        const b = buckets[l * COLOURS + c];
        if (!b.length) continue;
        ctx.strokeStyle = palette[c];
        ctx.beginPath();
        for (let i = 0; i < b.length; i += 4) { ctx.moveTo(b[i], b[i + 1]); ctx.lineTo(b[i + 2], b[i + 3]); }
        ctx.stroke();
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
  const move = (e) => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.seen = performance.now(); };
  const touch = (e) => move(e.touches[0]);
  const down = (e) => { move(e); if (motionOn() && ripples.length < 4) ripples.push({ x: e.clientX, y: e.clientY, r: 0 }); };

  addEventListener("pointermove", move, { passive: true });
  addEventListener("touchmove", touch, { passive: true });
  addEventListener("pointerdown", down, { passive: true });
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
    removeEventListener("resize", resize);
    document.removeEventListener("visibilitychange", sync);
    off();
    instance = null;
  };
}
