import { useRef } from "react";
import { ArrowRight, Lock } from "lucide-react";
import DotScene from "../components/DotScene.jsx";
import HundredDots from "../components/HundredDots.jsx";
import { cases, caseOf } from "../data/cases.js";
import { usePageMotion } from "../lib/effects.js";
import { gsap, useGSAP } from "../lib/gsap.js";
import { motionOn, useMotion } from "../lib/motion.js";
import { Link } from "../lib/router.jsx";

export default function Case({ id }) {
  const root = useRef(null);
  const motion = useMotion();
  usePageMotion(root);
  useGSAP(() => {
    if (!motionOn()) return;
    gsap.from(".timeline-line", { scaleY: 0, ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 70%", end: "bottom 60%", scrub: 0.4 } });
  }, { scope: root, dependencies: [motion], revertOnUpdate: true });

  const study = caseOf(id);
  const next = cases[(cases.indexOf(study) + 1) % cases.length];

  return (
    <div ref={root} style={{ "--case": study.colors[0] }}>
      <section className="wrap product-hero">
        <div>
          <h1 tabIndex={-1} data-split>{study.title}</h1>
          <p className="hero-statement">{study.line}</p>
          <p className="lead">{study.intro}</p>
          <p className="muted">{study.role}</p>
          <p className="muted case-private"><Lock aria-hidden="true" size={15} /> Company work, code is private</p>
        </div>
        <DotScene scene={study.scene} colors={study.colors} />
      </section>

      <section className="wrap section now case-problem" aria-labelledby="problem">
        <h2 id="problem" data-split>{study.problemTitle}</h2>
        <div data-rise>{study.problem.map((text) => <p key={text} className="lead">{text}</p>)}</div>
      </section>

      <section className="wrap section" aria-labelledby="approach">
        <h2 id="approach" data-split>How it works</h2>
        <div className="timeline-box case-steps">
          <ol className="timeline">
            {study.steps.map(([name, text]) => (
              <li key={name} data-rise><h3>{name}</h3><p className="lead">{text}</p></li>
            ))}
          </ol>
          <span className="timeline-line" aria-hidden="true" />
        </div>
        <p className="muted built">Built with {study.tech}.</p>
      </section>

      {study.results && (
        <section className="wrap section" aria-labelledby="results">
          <h2 id="results" data-split>What changed</h2>
          <p className="muted case-key">Each dot is one percent.</p>
          <ul className="case-results">
            {study.results.map(([figure, lit, text]) => (
              <li key={text}>
                <HundredDots lit={lit} color={study.colors[0]} />
                <p><strong>{figure}</strong> {text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {[study.outcome, study.after].filter(Boolean).map(([title, text]) => (
        <section key={title} className="wrap section now" aria-labelledby="after">
          <h2 id="after" data-split>{title}</h2>
          <p className="lead" data-rise>{text}</p>
        </section>
      ))}

      <Link to={`/work/${next.id}/`} className={`next field-${next.id}`}>
        <span className="wrap"><span>Next case study</span><strong>{next.title}</strong><ArrowRight aria-hidden="true" size={48} /></span>
      </Link>
    </div>
  );
}
