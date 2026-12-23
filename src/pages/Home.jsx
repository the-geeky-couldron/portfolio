import { useRef } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { ask } from "../components/Chat.jsx";
import Img from "../components/Img.jsx";
import { profile } from "../data/profile.js";
import { cases } from "../data/cases.js";
import { featured } from "../data/projects.js";
import { usePageMotion } from "../lib/effects.js";
import { Link } from "../lib/router.jsx";
import { starters } from "../lib/answers.js";

const phone = { w: 483, h: 838 };
const screens = {
  waypoint: (
    <div className="devices devices-fan">
      <Img name="waypoint-los-santos" {...phone} alt="Waypoint's black and white Los Santos map" data-depth />
      <Img name="waypoint-night-city" {...phone} alt="The same streets in red and cyan Night City style" data-depth />
      <Img name="waypoint-pixel-world" {...phone} alt="The same streets as a blocky green Pixel World map" data-depth />
    </div>
  ),
  stow: (
    <div className="devices devices-dock">
      <Img name="stow-desktop" w="1304" h="814" alt="Stow's desktop app backing up a phone over USB-C" data-depth />
      <Img name="stow-phone-dark" w="331" h="710" alt="Stow on Android, choosing what to back up" data-depth />
    </div>
  ),
  signalbound: (
    <div className="devices">
      <Img name="signalbound" w="1224" h="636" alt="Signalbound's workbench, with steps for book, chapters, cast and master" data-depth />
    </div>
  ),
  wallmuse: (
    <div className="devices">
      <Img name="wallmuse-studio" w="1280" h="640" alt="WallMuse Studio's editor with a quote poster in progress" data-depth />
    </div>
  ),
};

export default function Home() {
  const root = useRef(null);
  usePageMotion(root);

  return (
    <div ref={root}>
      <section className="hero">
        <div className="hero-copy">
          <h1 tabIndex={-1} data-split>{profile.name}</h1>
          <p className="hero-statement">I lead a team building agentic AI, and ship whole products on my own time.</p>
          <p className="muted">{profile.role} at {profile.company}, based in {profile.location}</p>
          <div className="actions">
            <Link to="/work/" className="button" data-magnetic>See projects</Link>
            <button type="button" className="button button-quiet" data-magnetic onClick={() => ask()}><MessageCircle aria-hidden="true" size={19} /> Ask my chatbot</button>
          </div>
        </div>
      </section>

      <section className="wrap panels" aria-labelledby="made">
        <h2 id="made" data-split>Things I made</h2>
        {featured.map((p) => (
          <article key={p.id} id={p.id} className={`panel panel-${p.id} field-${p.id}`} data-swing>
            <div className="panel-copy">
              <h3>{p.title}</h3>
              <p className="panel-line">{p.line}</p>
              {p.proof && <p>{p.proof}</p>}
              <Link to={`/${p.id}/`} className="button button-field" data-magnetic>Explore {p.title} <ArrowRight aria-hidden="true" size={18} /></Link>
            </div>
            <div className="stage" data-tilt="7">{screens[p.id]}</div>
          </article>
        ))}
      </section>

      <section className="wrap section now" aria-labelledby="now">
        <div>
          <h2 id="now" data-split>By day, I run a data science team</h2>
        </div>
        <div data-rise>
          <p className="lead">I joined Brainlabs as a specialist in April 2025 and was promoted to manager 17 months later. My team of 5 builds agentic AI for time series forecasting and SEO audits.</p>
          <Link to="/about/" className="text-link">Read my story <ArrowRight aria-hidden="true" size={18} /></Link>
        </div>
      </section>

      <section className="wrap section case-section" aria-labelledby="cases">
        <h2 id="cases" data-split>How the work gets done</h2>
        <ul className="case-list" data-rise="children">
          {cases.map((c) => (
            <li key={c.id}>
              <Link to={`/work/${c.id}/`} style={{ "--case": c.colors[0] }}>
                <h3>{c.title}</h3>
                <p>{c.line}</p>
                <p className="case-figure">{c.figure}</p>
                <ArrowRight aria-hidden="true" size={26} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section ask" aria-labelledby="ask">
        <h2 id="ask" data-split>Ask, instead of scrolling</h2>
        <div className="ask-list" data-rise="children">
          {starters.map((s) => <button key={s} type="button" data-magnetic onClick={() => ask(s)}>{s}</button>)}
        </div>
      </section>
    </div>
  );
}
