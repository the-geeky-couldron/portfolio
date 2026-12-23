import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, Flip);

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
// Must match the stage media query in index.css.
export const STAGE = `${MOTION_OK} and (min-width: 1024px) and (min-height: 640px)`;

export { gsap, ScrollTrigger, Flip, useGSAP };
