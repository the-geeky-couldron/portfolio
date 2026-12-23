import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Lock, Search } from "lucide-react";
import { featured, groups, projects } from "../data/projects.js";
import DotMark from "../components/DotMark.jsx";
import { cases } from "../data/cases.js";
import { explore } from "../data/explore.js";
import { products } from "../data/products.js";
import { usePageMotion } from "../lib/effects.js";
import { gsap, Flip, ScrollTrigger, useGSAP } from "../lib/gsap.js";
import { motionOn } from "../lib/motion.js";
import { Link } from "../lib/router.jsx";

const group = { waypoint: "Tools and apps", stow: "Tools and apps", signalbound: "GenAI", wallmuse: "GenAI" };
const all = [...featured.map((p) => ({ ...p, desc: p.line, group: group[p.id], page: `/${p.id}/`, scene: products[p.id].scene, wide: true })), ...projects.map((p) => ({
  ...p,
  page: explore[p.id] && `/work/${p.id}/`,
  scene: explore[p.id]?.scene ?? cases.find((c) => c.id === p.study)?.scene ?? { "nl-to-sql": "table", pymc: "posterior", "seo-similarity": "overlap" }[p.id],
  wide: p.lead,
}))];
const count = (name) => all.filter((p) => name === "All" || p.group === name).length;

export default function Work() {
  const root = useRef(null);
  const before = useRef(null);
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  usePageMotion(root);
  const { contextSafe } = useGSAP({ scope: root });

  const shown = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    return new Set(all.filter((p) => {
      const text = `${p.title} ${p.desc} ${p.tech} ${p.group}`.toLowerCase();
      return (active === "All" || p.group === active) && terms.every((t) => text.includes(t));
    }).map((p) => p.id));
  }, [active, query]);

  const remember = () => { if (motionOn()) before.current = Flip.getState(root.current.querySelectorAll(".entry")); };

  useLayoutEffect(() => {
    const state = before.current;
    before.current = null;
    if (!state) return;
    contextSafe(() => Flip.from(state, {
      duration: 0.45, ease: "power3.out", absolute: false,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out", clearProps: "opacity,transform" }),
      onComplete: () => ScrollTrigger.refresh(),
    }))();
  }, [shown, contextSafe]);

  return (
    <div ref={root} className="wrap page">
      <header className="page-head">
        <h1 tabIndex={-1} data-split>Projects</h1>
        <p className="lead">Apps you can install, tools you can run, and work I've done for clients.</p>
      </header>
      <div className="finder">
        <label className="search">
          <Search aria-hidden="true" size={20} />
          <span className="sr-only">Search projects</span>
          <input type="search" value={query} placeholder="Search by name or technology" onChange={(e) => { remember(); setQuery(e.target.value); }} />
        </label>
        <div className="filters" role="group" aria-label="Filter projects">
          {groups.map((name) => (
            <button key={name} type="button" aria-pressed={active === name} onClick={() => { if (name !== active) { remember(); setActive(name); } }}>
              {name} <span>{count(name)}</span>
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">{shown.size} projects shown</p>
      <ul className="entries">
        {all.map((p) => (
          <li key={p.id} data-flip-id={p.id} className={`entry ${p.wide ? "entry-main" : ""} field-${p.id}`} hidden={!shown.has(p.id)}>
            <DotMark scene={p.scene} />
            <h2>{p.title}</h2>
            <p>{p.desc}</p>
            <p className="entry-tech">{p.tech}</p>
            <p className="entry-links">
              {p.page && <Link to={p.page}>Explore<span className="sr-only"> {p.title}</span> <ArrowRight aria-hidden="true" size={16} /></Link>}
              {p.study && <Link to={`/work/${p.study}/`}>Read case study<span className="sr-only"> on {p.title}</span> <ArrowRight aria-hidden="true" size={16} /></Link>}
              {p.repo ? (
                <a href={p.repo} target="_blank" rel="noreferrer">View code<span className="sr-only"> for {p.title}</span> <ArrowUpRight aria-hidden="true" size={16} /></a>
              ) : (
                <span className="entry-private"><Lock aria-hidden="true" size={14} /> Company work, code is private</span>
              )}
              {p.extra && <a href={p.extra.href} target="_blank" rel="noreferrer">{p.extra.label} <ArrowUpRight aria-hidden="true" size={16} /></a>}
            </p>
          </li>
        ))}
      </ul>
      {shown.size === 0 && <p className="lead">No projects match “{query}”. <button type="button" className="text-link" onClick={() => { setQuery(""); setActive("All"); }}>Show all projects</button></p>}
    </div>
  );
}
