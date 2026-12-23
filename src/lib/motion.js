import { useSyncExternalStore } from "react";

// Motion is on unless the system asks for less or the visitor pauses it.
const query = window.matchMedia("(prefers-reduced-motion: reduce)");
const KEY = "motion";
const listeners = new Set();
let choice = null;
try { choice = localStorage.getItem(KEY); } catch { /* storage can be blocked */ }

export const motionOn = () => (choice ? choice === "on" : !query.matches);

const apply = () => {
  document.documentElement.dataset.motion = motionOn() ? "on" : "off";
  listeners.forEach((fn) => fn());
};
query.addEventListener("change", apply);
apply();

export function toggleMotion() {
  choice = motionOn() ? "off" : "on";
  try { localStorage.setItem(KEY, choice); } catch { /* storage can be blocked */ }
  apply();
}

export const onMotionChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
export const useMotion = () => useSyncExternalStore(onMotionChange, motionOn);
export const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
