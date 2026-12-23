import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../gsap.js";
import { profile } from "../data/profile.js";

const panels = [
  { id: "waypoint", name: "Waypoint", what: "Navigation app", img: "waypoint-night-city", w: 484, h: 842 },
  { id: "stow", name: "Stow", what: "Phone backup", img: "stow-phone", w: 338, h: 716 },
  { id: "signalbound", name: "Signalbound", what: "Audiobook studio", img: "signalbound", w: 1224, h: 636 },
  { id: "wallmuse", name: "WallMuse Studio", what: "Poster maker", img: "wallmuse-poster", w: 538, h: 418 },
];

export default function Hero() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      // Text is never hidden; only the colour panels open.
      gsap.timeline({ defaults: { ease: "expo.out" } })
        .from(".hero-panel", { clipPath: "inset(100% 0% 0% 0%)", duration: 0.8, stagger: 0.07, clearProps: "clipPath" })
        .from(".hero-panel img", { yPercent: 28, duration: 0.95, stagger: 0.07, clearProps: "transform" }, 0);
    });
  }, { scope: root });

  return (
    <section id="top" ref={root} className="hero">
      <div className="wrap hero-copy">
        <h1>{profile.name}</h1>
        <div>
          <p className="hero-statement">
            I lead a team building agentic AI, and ship whole products on my own time.
          </p>
          <p className="hero-role">{profile.role} at {profile.company}, based in {profile.location}.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#work" className="button">See projects</a>
            <a href={profile.resume} download className="button button-quiet">Download résumé</a>
          </div>
        </div>
      </div>
      <ul className="hero-panels" aria-label="Featured projects">
        {panels.map((panel) => (
          <li key={panel.id}>
            <a href={`#${panel.id}`} className={`hero-panel field-${panel.id}`}>
              <span className="hero-panel-label">
                <strong>{panel.name}</strong>
                <span>{panel.what}</span>
              </span>
              <img src={`./projects/${panel.img}.webp`} width={panel.w} height={panel.h} alt="" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
