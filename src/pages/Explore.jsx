import { useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import CodeWalk from "../components/CodeWalk.jsx";
import { demos } from "../components/demos.jsx";
import DotScene from "../components/DotScene.jsx";
import Img from "../components/Img.jsx";
import { explore } from "../data/explore.js";
import { projects } from "../data/projects.js";
import { usePageMotion } from "../lib/effects.js";
import { Link } from "../lib/router.jsx";
import { Viewer } from "./Product.jsx";

const ids = Object.keys(explore);
const named = (id) => projects.find((p) => p.id === id);

export default function Explore({ id }) {
  const root = useRef(null);
  usePageMotion(root);
  const info = explore[id];
  const project = named(id);
  const next = named(ids[(ids.indexOf(id) + 1) % ids.length]);
  const Demo = info.demo && demos[info.demo.kind];
  const { wide } = info;

  return (
    <div ref={root} style={{ "--case": info.colors[0] }}>
      <section className="wrap product-hero explore-hero">
        <div>
          <h1 tabIndex={-1} data-split>{project.title}</h1>
          <p className="hero-statement">{info.line}</p>
          <p className="lead">{info.intro}</p>
          <div className="actions">
            <a className="button" data-magnetic href={project.repo} target="_blank" rel="noreferrer">View code <ArrowUpRight aria-hidden="true" size={18} /></a>
            {project.extra && <a className="button button-quiet" data-magnetic href={project.extra.href} target="_blank" rel="noreferrer">{project.extra.label} <ArrowUpRight aria-hidden="true" size={18} /></a>}
          </div>
        </div>
        <DotScene scene={info.scene} colors={info.colors} />
      </section>

      {Demo && (
        <section className="wrap section demo" aria-labelledby="demo">
          <h2 id="demo" data-split>{info.demo.title}</h2>
          <p className="lead">{info.demo.text}</p>
          <div className="demo-body" data-rise><Demo color={info.colors[0]} /></div>
        </section>
      )}

      {info.viewer && <Viewer viewer={info.viewer} />}

      {wide && (
        <section className="wrap section wide" aria-labelledby="wide">
          <div className="wide-frame" data-tilt="6"><Img name={wide.img[0]} w={wide.img[1]} h={wide.img[2]} alt={wide.img[3]} /></div>
          <div><h2 id="wide" data-split>{wide.title}</h2><p className="lead">{wide.text}</p></div>
        </section>
      )}

      {info.code && <CodeWalk code={info.code} />}

      <section className="wrap section" aria-labelledby="know">
        <h2 id="know" data-split>Worth knowing</h2>
        <dl className="features" data-rise="children">
          {info.steps.map(([name, text, to]) => <div key={name}><dt>{name}</dt><dd>{text} {to && <Link to={`/work/${to}/`} className="text-link">See that project</Link>}</dd></div>)}
        </dl>
        {info.note && <p className="lead explore-note">{info.note}</p>}
        <p className="muted built">Built with {project.tech}.</p>
      </section>

      <Link to={`/work/${next.id}/`} className={`next field-${next.id}`}>
        <span className="wrap"><span>Next project</span><strong>{next.title}</strong><ArrowRight aria-hidden="true" size={48} /></span>
      </Link>
    </div>
  );
}
