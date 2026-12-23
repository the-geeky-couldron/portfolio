import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import DotScene from "../components/DotScene.jsx";
import Img from "../components/Img.jsx";
import { products } from "../data/products.js";
import { featured } from "../data/projects.js";
import { usePageMotion } from "../lib/effects.js";
import { gsap, useGSAP } from "../lib/gsap.js";
import { motionOn } from "../lib/motion.js";
import { Link } from "../lib/router.jsx";

export function Viewer({ viewer }) {
  const [index, setIndex] = useState(0);
  const frame = useRef(null);
  const started = useRef(false);
  const [name, img, alt, w = 483, h = 838] = viewer.items[index];

  useGSAP(() => {
    if (!started.current) { started.current = true; return; }
    if (!motionOn()) return;
    gsap.fromTo("img", { clipPath: "circle(0% at 50% 50%)", scale: 0.94 }, { clipPath: "circle(75% at 50% 50%)", scale: 1, duration: 0.5, ease: "power3.out", clearProps: "clipPath,transform" });
  }, { scope: frame, dependencies: [index] });

  return (
    <section className={`wrap section viewer viewer-${viewer.kind}`} aria-labelledby="viewer">
      <div className="viewer-copy">
        <h2 id="viewer" data-split>{viewer.title}</h2>
        <p className="lead">{viewer.note}</p>
        <div className="choices" role="group" aria-label={viewer.title}>
          {viewer.items.map(([label], i) => (
            <button key={label} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{label}</button>
          ))}
        </div>
        <p className="muted" role="status">{alt}.</p>
      </div>
      <div className="viewer-frame" ref={frame} data-tilt="9">
        <Img key={img} name={img} w={w} h={h} alt={`${name}: ${alt}`} className={h > w ? "tall" : "wide"} eager />
      </div>
    </section>
  );
}

export default function Product({ id }) {
  const root = useRef(null);
  usePageMotion(root);
  const at = featured.findIndex((p) => p.id === id);
  const project = featured[at];
  const next = featured[(at + 1) % featured.length];
  const info = products[id];

  return (
    <div ref={root}>
      <section className="wrap product-hero">
        <div>
          <h1 tabIndex={-1} data-split>{project.title}</h1>
          <p className="hero-statement">{project.line}</p>
          <p className="lead">{info.intro}</p>
          {project.proof && <p className="proof">{project.proof}</p>}
          <div className="actions">
            {project.release && <a className="button" data-magnetic href={project.release} target="_blank" rel="noreferrer"><Download aria-hidden="true" size={18} /> Download {project.title}</a>}
            <a className={`button ${project.release ? "button-quiet" : ""}`} data-magnetic href={project.repo} target="_blank" rel="noreferrer">View code <ArrowUpRight aria-hidden="true" size={18} /></a>
          </div>
        </div>
        <DotScene scene={info.scene} colors={info.colors} />
      </section>

      <Viewer viewer={info.viewer} />

      {info.wide && (
        <section className="wrap section wide" aria-labelledby="wide">
          <div className="wide-frame" data-tilt="6"><Img name={info.wide[0]} w={info.wide[1]} h={info.wide[2]} alt={info.wide[3]} /></div>
          <div>
            <h2 id="wide" data-split>{info.wideTitle}</h2>
            <p className="lead">{info.wideText}</p>
          </div>
        </section>
      )}

      <section className="wrap section" aria-labelledby="does">
        <h2 id="does" data-split>What it does</h2>
        <dl className="features" data-rise="children">
          {info.features.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
        </dl>
        <p className="muted built">Built with {project.tech}.</p>
      </section>

      <Link to={`/${next.id}/`} className={`next field-${next.id}`}>
        <span className="wrap"><span>Next project</span><strong>{next.title}</strong><ArrowRight aria-hidden="true" size={48} /></span>
      </Link>
    </div>
  );
}
