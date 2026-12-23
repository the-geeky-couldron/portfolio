import { useEffect } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "./gsap.js";
import { finePointer, motionOn, useMotion } from "./motion.js";

// Magnetic buttons and tilting panels, delegated from one listener.
//   data-magnetic: moves a little towards the pointer
//   data-tilt="8": turns in 3D, up to that many degrees; children with
//   data-depth="40" sit forward of the surface
export function usePointerEffects() {
  const motion = useMotion();
  useEffect(() => {
    if (!motion || !finePointer()) return;
    const live = new Map();
    const release = (el) => {
      live.delete(el);
      gsap.to(el, { x: 0, y: 0, rotationX: 0, rotationY: 0, duration: 0.6, ease: "power3.out", overwrite: "auto" });
    };
    const move = (event) => {
      if (!(event.target instanceof Element)) return;
      const hits = [event.target.closest("[data-magnetic]"), event.target.closest("[data-tilt]")].filter(Boolean);
      for (const el of live.keys()) if (!hits.includes(el)) release(el);
      for (const el of hits) {
        // Measure once per hover, so the element's own movement can't feed back.
        if (!live.has(el)) live.set(el, el.getBoundingClientRect());
        const box = live.get(el);
        const px = (event.clientX - box.left) / box.width - 0.5;
        const py = (event.clientY - box.top) / box.height - 0.5;
        if ("magnetic" in el.dataset) {
          gsap.to(el, { x: px * 14, y: py * 12, duration: 0.35, ease: "power3.out", overwrite: "auto" });
        } else {
          const max = Number(el.dataset.tilt) || 8;
          gsap.to(el, { rotationY: px * max * 2, rotationX: -py * max * 2, transformPerspective: 1100, duration: 0.5, ease: "power3.out", overwrite: "auto" });
        }
      }
    };
    const clear = () => { for (const el of live.keys()) release(el); };
    addEventListener("pointermove", move, { passive: true });
    addEventListener("scroll", clear, { passive: true });
    document.documentElement.addEventListener("pointerleave", clear);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("scroll", clear);
      document.documentElement.removeEventListener("pointerleave", clear);
      clear();
    };
  }, [motion]);
}

// Scroll entrances. data-rise: comes up into place. data-swing: a panel that
// turns up from lying back. data-split: a headline whose letters rise.
export function usePageMotion(scope) {
  const motion = useMotion();
  useGSAP((context) => {
    if (!motionOn()) return;
    const q = context.selector;
    q("[data-split]").forEach((el) => {
      SplitText.create(el, {
        type: "words,chars", mask: "words", autoSplit: true,
        onSplit: (split) => gsap.from(split.chars, {
          yPercent: 110, duration: 0.8, ease: "expo.out", stagger: { amount: 0.3, ease: "power1.in" },
          scrollTrigger: el.closest(".hero, .page-head, .product-hero") ? undefined : { trigger: el, start: "top 88%", once: true },
          onComplete: () => split.revert(),
        }),
      });
    });
    q("[data-rise]").forEach((el) => {
      const kids = el.dataset.rise === "children" ? [...el.children] : el;
      gsap.from(kids, {
        y: 44, opacity: 0, duration: 0.8, ease: "expo.out", clearProps: "transform,opacity",
        stagger: { amount: Math.min(0.3, (kids.length ?? 1) * 0.06) },
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    });
    q("[data-swing]").forEach((el) => {
      gsap.fromTo(el, { rotationX: 24, scale: 0.92, y: 60, transformPerspective: 1200 }, {
        rotationX: 0, scale: 1, y: 0, ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "top 45%", scrub: 0.5 },
      });
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, { scope, dependencies: [motion], revertOnUpdate: true });
}
