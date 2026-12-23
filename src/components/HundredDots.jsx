import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap.js";
import { motionOn, useMotion } from "../lib/motion.js";

// A hundred dots, one per percent. Lit dots fill from the bottom left.
export default function HundredDots({ lit, color }) {
  const root = useRef(null);
  const motion = useMotion();
  useGSAP(() => {
    if (!motionOn()) return;
    gsap.from(".lit", {
      scale: 0, transformOrigin: "50% 50%", duration: 0.45, ease: "back.out(2)", stagger: { amount: 0.8 },
      scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
    });
  }, { scope: root, dependencies: [motion], revertOnUpdate: true });

  return (
    <svg ref={root} className="hundred" viewBox="0 0 100 100" aria-hidden="true">
      {Array.from({ length: 100 }, (_, i) => {
        const at = { cx: (i % 10) * 10 + 5, cy: 95 - ((i / 10) | 0) * 10 };
        return (
          <g key={i}>
            <circle {...at} r="1.3" fill="#5b6773" />
            {i < lit && <circle {...at} r="3.7" fill={color} className="lit" />}
          </g>
        );
      })}
    </svg>
  );
}
