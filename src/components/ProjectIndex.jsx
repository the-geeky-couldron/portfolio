import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { gsap, Flip, ScrollTrigger, useGSAP, MOTION_OK } from "../gsap.js";
import { groups, projects } from "../data/projects.js";

const count = (group) => projects.filter((p) => group === "All" || p.group === group).length;

export default function ProjectIndex() {
  const root = useRef(null);
  const before = useRef(null);
  const [active, setActive] = useState("All");
  const { contextSafe } = useGSAP({ scope: root });

  const choose = (group) => {
    if (group === active) return;
    if (window.matchMedia(MOTION_OK).matches) {
      before.current = Flip.getState(root.current.querySelectorAll(".entry"));
    }
    setActive(group);
  };

  useLayoutEffect(() => {
    const state = before.current;
    before.current = null;
    if (!state) {
      ScrollTrigger.refresh();
      return;
    }
    contextSafe(() => {
      Flip.from(state, {
        duration: 0.3,
        ease: "power3.out",
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out", clearProps: "all" }),
        onComplete: () => ScrollTrigger.refresh(),
      });
    })();
  }, [active, contextSafe]);

  return (
    <section id="more-work" ref={root} className="wrap section">
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <h2>More projects</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {groups.map((group) => (
            <button key={group} type="button" aria-pressed={active === group} onClick={() => choose(group)}>
              {group} <span>{count(group)}</span>
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">{count(active)} projects shown</p>
      <ul className="entries">
        {projects.map((p) => (
          <li key={p.id} data-flip-id={p.id} className={`entry ${p.lead ? "entry-lead" : ""}`} hidden={active !== "All" && p.group !== active}>
            <h3>{p.title}</h3>
            <p className="entry-desc">{p.desc}</p>
            <p className="entry-tech">{p.tech}</p>
            <p className="entry-links">
              {p.repo ? (
                <a href={p.repo} target="_blank" rel="noreferrer">
                  View code<span className="sr-only"> for {p.title}</span> <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              ) : (
                <span className="entry-private"><Lock aria-hidden="true" size={14} /> Company work, code is private</span>
              )}
              {p.extra && (
                <a href={p.extra.href} target="_blank" rel="noreferrer">{p.extra.label} <ArrowUpRight aria-hidden="true" size={16} /></a>
              )}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
