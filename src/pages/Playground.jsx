import { useEffect, useMemo, useRef, useState } from "react";
import DotScene from "../components/DotScene.jsx";
import { products } from "../data/products.js";
import { search } from "../lib/answers.js";
import { defaults, refreshField, settings } from "../lib/field.js";
import { usePageMotion } from "../lib/effects.js";
import { useMotion } from "../lib/motion.js";

const modes = [["ring", "Ring"], ["gather", "Gather"], ["scatter", "Scatter"]];
const sliders = [["ring", "Reach", 0.5, 1.8], ["density", "Dots", 0.4, 1.8], ["speed", "Speed", 0.2, 3]];
const shapes = [["waypoint", "Map"], ["stow", "Transfer"], ["signalbound", "Voice"], ["wallmuse", "Poster"]];
const samples = ["phone backup", "audiobok", "lower cloud cost", "agents"];

function FieldControls() {
  const [values, setValues] = useState({ ...defaults });
  const motion = useMotion();
  const change = (key, value) => {
    settings[key] = value;
    setValues((v) => ({ ...v, [key]: value }));
    if (key === "density") refreshField();
  };
  useEffect(() => () => { Object.assign(settings, defaults); refreshField(); }, []);

  return (
    <div className="controls">
      <div className="choices" role="group" aria-label="How the dots react">
        {modes.map(([key, label]) => <button key={key} type="button" aria-pressed={values.mode === key} onClick={() => change("mode", key)}>{label}</button>)}
      </div>
      {sliders.map(([key, label, min, max]) => (
        <label key={key}>{label}<input type="range" min={min} max={max} step="0.1" value={values[key]} onChange={(e) => change(key, Number(e.target.value))} /></label>
      ))}
      {!motion && <p className="muted">Motion is paused. Use the play button at the top to start the dots.</p>}
    </div>
  );
}

function Results({ title, note, list, field }) {
  const top = list[0]?.[field] || 1;
  return (
    <div>
      <h3>{title}</h3>
      <p className="muted">{note}</p>
      <ol>
        {list.slice(0, 4).map((r) => (
          <li key={r.doc.title}><span>{r.doc.title}</span><i style={{ transform: `scaleX(${r[field] / top})` }} aria-hidden="true" /></li>
        ))}
        {!list.length && <li className="muted">No matches</li>}
      </ol>
    </div>
  );
}

export default function Playground() {
  const root = useRef(null);
  const [shape, setShape] = useState("signalbound");
  const [query, setQuery] = useState(samples[0]);
  const found = useMemo(() => search(query), [query]);
  usePageMotion(root);

  return (
    <div ref={root}>
      <header className="wrap page-head play-head">
        <h1 tabIndex={-1} data-split>Playground</h1>
        <p className="lead">The dots behind this page are yours. Move through them, click to send a ripple, and change how they behave.</p>
        <FieldControls />
      </header>

      <section className="wrap section shapes" aria-labelledby="shapes">
        <div>
          <h2 id="shapes" data-split>One set of dots, four shapes</h2>
          <p className="lead">Each of my products has its own shape. Switch between them, or push the dots out of place and watch them recover.</p>
          <div className="choices" role="group" aria-label="Shape">
            {shapes.map(([id, label]) => <button key={id} type="button" aria-pressed={shape === id} onClick={() => setShape(id)}>{label}</button>)}
          </div>
        </div>
        <DotScene scene={products[shape].scene} colors={products[shape].colors} />
      </section>

      <section id="retrieval" className="wrap section" aria-labelledby="ret">
        <h2 id="ret" data-split>How the chat finds an answer</h2>
        <p className="lead">It runs two searches over my notes and merges the rankings. My larger projects use the same idea, with AI embeddings in place of letter patterns. Try the misspelling to see why two are better than one.</p>
        <label className="search">
          <span className="sr-only">Search my notes</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type anything" />
        </label>
        <div className="choices" role="group" aria-label="Example searches">
          {samples.map((s) => <button key={s} type="button" aria-pressed={query === s} onClick={() => setQuery(s)}>{s}</button>)}
        </div>
        <div className="results">
          <Results title="Exact words" note="BM25 rewards rare words that match." list={found.exact} field="exact" />
          <Results title="Similar spelling" note="Compares groups of three letters." list={found.fuzzy} field="fuzzy" />
          <Results title="Combined" note="Reciprocal rank fusion merges both lists." list={found.combined} field="score" />
        </div>
      </section>
    </div>
  );
}
