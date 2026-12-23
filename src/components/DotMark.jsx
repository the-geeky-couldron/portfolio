import { useEffect, useRef } from "react";
import { COUNT, scenes } from "../lib/scenes.js";
import { finePointer, motionOn, useMotion } from "../lib/motion.js";

// A project's dot picture at card size, in the card's text colour. It draws
// once, then moves while hovered or focused, or on touch screens while in view.
export default function DotMark({ scene }) {
  const canvas = useRef(null);
  const motion = useMotion();
  useEffect(() => {
    const el = canvas.current, ctx = el.getContext("2d"), card = el.closest(".entry");
    let raf = 0, t = 7, last = 0, side = 0, drawn = false;
    const draw = () => {
      const levels = [[], [], [], []];
      for (let i = 0; i < COUNT; i++) {
        const [x, y, size, , alpha] = scenes[scene](i, t);
        const shade = Math.min(3, Math.round(alpha * 3));
        if (shade > 0) levels[shade].push(x, y, size);
      }
      ctx.clearRect(0, 0, side, side);
      ctx.fillStyle = getComputedStyle(card).color;
      levels.forEach((dots, n) => {
        if (!dots.length) return;
        ctx.globalAlpha = n / 3;
        ctx.beginPath();
        for (let i = 0; i < dots.length; i += 3) {
          const r = (dots[i + 2] * side) / 480, x = dots[i] * side, y = dots[i + 1] * side;
          ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 6.283);
        }
        ctx.fill();
      });
    };
    const fit = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      side = el.clientWidth;
      if (!side) return;
      el.width = el.height = side * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (drawn) draw();
    };
    // Thirty frames a second is plenty at this size.
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 30) return;
      t += Math.min((now - last) / 1000, 0.05); last = now;
      draw();
    };
    const stop = () => cancelAnimationFrame(raf);
    const play = () => { stop(); if (motionOn()) { last = performance.now(); raf = requestAnimationFrame(loop); } };
    const hover = finePointer();
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !drawn) { drawn = true; draw(); }
      if (!hover) entry.intersectionRatio > 0.6 ? play() : stop();
    }, { rootMargin: hover ? "200px" : "0px", threshold: [0, 0.6, 0.7] });
    const size = new ResizeObserver(fit);
    fit();
    size.observe(el);
    seen.observe(el);
    const events = [["pointerenter", play], ["pointerleave", stop], ["focusin", play], ["focusout", stop]];
    if (hover) events.forEach(([name, run]) => card.addEventListener(name, run));
    return () => { stop(); seen.disconnect(); size.disconnect(); events.forEach(([name, run]) => card.removeEventListener(name, run)); };
  }, [scene, motion]);
  return <canvas ref={canvas} className="dot-mark" aria-hidden="true" />;
}
