import { useEffect, useRef } from "react";
import { COUNT, scenes } from "../lib/scenes.js";
import { motionOn, useMotion } from "../lib/motion.js";

const SHADES = 12;

// Dots on springs that hold a shape, scatter from the pointer and re-form.
export default function DotScene({ scene, colors, className = "" }) {
  const canvas = useRef(null);
  const live = useRef({ scene, colors });
  const redraw = useRef(null);
  const motion = useMotion();

  useEffect(() => {
    live.current = { scene, colors };
    if (!motionOn()) redraw.current?.();
  }, [scene, colors]);

  useEffect(() => {
    const el = canvas.current, ctx = el.getContext("2d");
    let w = 0, h = 0, unit = 1, raf = 0, seen = true, t = 2.4, last = 0;
    const pointer = { x: -1e4, y: -1e4 };
    const dots = Array.from({ length: COUNT }, () => ({ x: Math.random() * 1.4 - 0.2, y: Math.random() * 1.4 - 0.2, vx: 0, vy: 0, a: 0, size: 1 }));

    const batches = Array.from({ length: 3 * (SHADES + 1) }, () => []);

    const frame = (dt) => {
      const { scene: name, colors: ink } = live.current;
      const still = !dt;
      const step = dt * 60;
      ctx.clearRect(0, 0, w, h);
      const side = Math.min(w, h), left = (w - side) / 2, top = (h - side) / 2;
      const px = (pointer.x - left) / side, py = (pointer.y - top) / side;
      for (let i = 0; i < COUNT; i++) {
        const d = dots[i];
        const [tx, ty, size, colour, alpha] = scenes[name](i, t);
        if (still) { d.x = tx; d.y = ty; d.a = alpha; d.size = size; }
        else {
          let fx = (tx - d.x) * 0.055, fy = (ty - d.y) * 0.055;
          const dx = d.x - px, dy = d.y - py, dist = Math.hypot(dx, dy);
          if (dist < 0.17 && dist > 0) { const k = ((1 - dist / 0.17) ** 2) * 0.02; fx += (dx / dist) * k; fy += (dy / dist) * k; }
          d.vx = (d.vx + fx * step) * Math.pow(0.8, step);
          d.vy = (d.vy + fy * step) * Math.pow(0.8, step);
          d.x += d.vx * step; d.y += d.vy * step;
          d.a += (alpha - d.a) * 0.12; d.size += (size - d.size) * 0.14;
        }
        const shade = Math.round(d.a * SHADES);
        if (shade > 0) batches[colour * (SHADES + 1) + Math.min(shade, SHADES)].push(left + d.x * side, top + d.y * side, d.size * unit);
      }
      // One fill per colour and shade is far cheaper than one per dot.
      batches.forEach((b, n) => {
        if (!b.length) return;
        ctx.globalAlpha = (n % (SHADES + 1)) / SHADES;
        ctx.fillStyle = ink[(n / (SHADES + 1)) | 0];
        ctx.beginPath();
        for (let i = 0; i < b.length; i += 3) { ctx.moveTo(b[i] + b[i + 2], b[i + 1]); ctx.arc(b[i], b[i + 1], b[i + 2], 0, 6.283); }
        ctx.fill();
        b.length = 0;
      });
    };
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = el.clientWidth; h = el.clientHeight; unit = Math.min(w, h) / 560;
      el.width = w * dpr; el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!motionOn()) frame(0);
    };
    const loop = (now) => {
      const dt = Math.min((now - last) / 1000, 0.04);
      last = now; t += dt;
      frame(dt);
      raf = requestAnimationFrame(loop);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (motionOn() && seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); }
    };
    const move = (e) => { const b = el.getBoundingClientRect(); pointer.x = e.clientX - b.left; pointer.y = e.clientY - b.top; };
    const watch = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; sync(); });
    const size = new ResizeObserver(resize);
    redraw.current = () => frame(0);
    watch.observe(el);
    size.observe(el);
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("visibilitychange", sync);
    resize();
    sync();
    return () => {
      cancelAnimationFrame(raf);
      watch.disconnect(); size.disconnect();
      removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [motion]);

  return <canvas ref={canvas} className={`dot-scene ${className}`} aria-hidden="true" />;
}
