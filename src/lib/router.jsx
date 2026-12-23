import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { routes } from "../data/routes.js";
import { gsap, ScrollTrigger } from "./gsap.js";
import { motionOn } from "./motion.js";
import { setWorld } from "./field.js";
import { wipe, worldOf } from "./tint.js";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
const Router = createContext(null);
const clean = (path) => (path.endsWith("/") ? path : `${path}/`);
const current = () => clean(location.pathname.replace(BASE, "").replace(/index\.html$/, "") || "/");
export const href = (to) => BASE + to;
export const usePath = () => useContext(Router).path;
export const useGo = () => useContext(Router).go;

const land = (hash, y = 0) => {
  const target = hash && document.getElementById(hash.slice(1));
  if (target) target.scrollIntoView({ behavior: "instant" });
  else window.scrollTo({ top: y, behavior: "instant" });
};

export function RouterProvider({ children }) {
  const [path, setPath] = useState(current);
  const canvas = useRef(null);
  const run = useRef(null);
  const after = useRef(null);

  // Dots grow from the click until they cover the page, then shrink away.
  const cover = useCallback((world, origin, swap) => {
    run.current?.kill();
    if (!motionOn()) { swap(); return; }
    const el = canvas.current, ctx = el.getContext("2d");
    const w = (el.width = innerWidth), h = (el.height = innerHeight);
    const gap = Math.max(34, Math.min(w, h) / 16), full = gap * 0.76;
    const ox = origin?.x ?? w / 2, oy = origin?.y ?? h / 2;
    const reach = Math.hypot(Math.max(ox, w - ox), Math.max(oy, h - oy));
    const paint = (k, leaving) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = wipe[world] ?? "#f6b530";
      ctx.beginPath();
      for (let y = 0; y < h + gap; y += gap) {
        for (let x = 0; x < w + gap; x += gap) {
          const d = Math.hypot(x - ox, y - oy) / reach;
          const p = Math.min(1, Math.max(0, k * 1.7 - d * 0.7));
          const r = full * (leaving ? 1 - p : p);
          if (r > 0.3) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 6.283); }
        }
      }
      ctx.fill();
    };
    const k = { v: 0 };
    el.style.visibility = "visible";
    run.current = gsap.timeline({ onComplete: () => { el.style.visibility = "hidden"; } })
      .to(k, { v: 1, duration: 0.42, ease: "power2.out", onUpdate: () => paint(k.v, false) })
      .add(() => { swap(); k.v = 0; })
      .to(k, { v: 1, duration: 0.55, ease: "power2.inOut", onUpdate: () => paint(k.v, true) }, "+=0.04");
  }, []);

  const go = useCallback((to, origin) => {
    const [next, hash = ""] = to.split("#");
    const target = clean(next || "/");
    const url = href(target) + (hash && `#${hash}`);
    if (target === current()) {
      history.pushState({}, "", url);
      const el = hash && document.getElementById(hash);
      const behavior = motionOn() ? "smooth" : "instant";
      if (el) el.scrollIntoView({ behavior }); else window.scrollTo({ top: 0, behavior });
      return;
    }
    cover(worldOf(target), origin, () => {
      history.replaceState({ ...history.state, y: scrollY }, "");
      history.pushState({}, "", url);
      after.current = { hash: hash && `#${hash}`, focus: true };
      setPath(target);
    });
  }, [cover]);

  useEffect(() => {
    history.scrollRestoration = "manual";
    const pop = (event) => {
      const target = current();
      cover(worldOf(target), null, () => {
        after.current = { hash: location.hash, y: event.state?.y, focus: true };
        setPath(target);
      });
    };
    let timer;
    const remember = () => {
      clearTimeout(timer);
      timer = setTimeout(() => history.replaceState({ ...history.state, y: scrollY }, ""), 150);
    };
    addEventListener("popstate", pop);
    addEventListener("scroll", remember, { passive: true });
    after.current = { hash: location.hash, y: history.state?.y };
    return () => { clearTimeout(timer); removeEventListener("popstate", pop); removeEventListener("scroll", remember); };
  }, [cover]);

  useLayoutEffect(() => {
    const meta = routes.find((r) => r.path === path);
    document.title = meta?.title ?? "Page not found | Aryaroop Majumder";
    setWorld(worldOf(path));
    const plan = after.current ?? { hash: location.hash, y: history.state?.y };
    after.current = null;
    land(plan.hash, plan.y);
    if (plan.focus) document.querySelector("main h1")?.focus({ preventScroll: true });
    ScrollTrigger.refresh();
  }, [path]);

  return (
    <Router.Provider value={{ path, go }}>
      {children}
      <canvas ref={canvas} className="wipe" aria-hidden="true" />
    </Router.Provider>
  );
}

export function Link({ to, onClick, children, ...props }) {
  const go = useGo();
  return (
    <a
      href={href(to)}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        go(to, event.detail ? { x: event.clientX, y: event.clientY } : null);
      }}
      {...props}
    >
      {children}
    </a>
  );
}
