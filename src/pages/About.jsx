import { useRef } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { education, skills } from "../data/about.js";
import { certifications } from "../data/certifications.js";
import { experience } from "../data/experience.js";
import { profile } from "../data/profile.js";
import { teamNotes, testimonials } from "../data/testimonials.js";
import { usePageMotion } from "../lib/effects.js";
import { gsap, useGSAP } from "../lib/gsap.js";
import { motionOn, useMotion } from "../lib/motion.js";

const [first, ...rest] = testimonials;
const Quote = ({ item, className = "quote" }) => (
  <figure className={className}>
    <blockquote>“{item.text}”</blockquote>
    <figcaption>{item.name}{item.role && `, ${item.role.toLowerCase()}`} <span>{item.date}</span></figcaption>
  </figure>
);

export default function About() {
  const root = useRef(null);
  const motion = useMotion();
  usePageMotion(root);
  useGSAP(() => {
    if (!motionOn()) return;
    gsap.from(".timeline-line", { scaleY: 0, ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 70%", end: "bottom 60%", scrub: 0.4 } });
  }, { scope: root, dependencies: [motion], revertOnUpdate: true });

  return (
    <div ref={root}>
      <header className="wrap page page-head">
        <h1 tabIndex={-1} data-split>From intern to manager in three years</h1>
        <p className="lead">I started in data science as an intern in June 2023. Today I'm {profile.role} at {profile.company}, leading a team of 5. In between I've built data pipelines, search tools and language model products. Outside work, I design and ship my own apps.</p>
        <a href={profile.resume} download className="button" data-magnetic><Download aria-hidden="true" size={18} /> Download résumé</a>
      </header>

      <section id="experience" className="wrap section" aria-labelledby="exp">
        <h2 id="exp" data-split>Experience</h2>
        <div className="timeline-box">
          <ol className="timeline">
            {experience.map((job) => (
              <li key={job.dates} data-rise>
                <div>
                  <h3>{job.role}</h3>
                  <p>{job.org}</p>
                  <p className="muted">{job.dates}</p>
                </div>
                <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </li>
            ))}
          </ol>
          <span className="timeline-line" aria-hidden="true" />
        </div>
      </section>

      <section id="skills" className="wrap section" aria-labelledby="skl">
        <h2 id="skl" data-split>What I work with</h2>
        <dl className="skills" data-rise="children">
          {skills.map(([name, list]) => <div key={name}><dt>{name}</dt><dd>{list}</dd></div>)}
        </dl>
      </section>

      <section id="certifications" className="wrap section" aria-labelledby="crt">
        <h2 id="crt" data-split>Education and certifications</h2>
        <div className="school" data-rise>
          <h3>{education.degree}</h3>
          <p>{education.school}</p>
          <p className="muted">{education.dates}</p>
        </div>
        <ul className="credentials">
          {certifications.map((c) => (
            <li key={c.title}>
              <h3>{c.title}</h3>
              <p>{c.issuer}</p>
              <p className="muted">{c.date}</p>
              <p>{c.link && <a href={c.link} target="_blank" rel="noreferrer" className="text-link">Verify<span className="sr-only"> {c.title}</span> <ArrowUpRight aria-hidden="true" size={16} /></a>}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="colleagues" className="wrap section" aria-labelledby="col">
        <h2 id="col" data-split>From colleagues</h2>
        <div className="quotes">
          <Quote item={first} className="quote quote-large" />
          <div data-rise="children">{rest.map((item) => <Quote key={item.text} item={item} />)}</div>
        </div>
        <details className="team-notes">
          <summary>Show {teamNotes.length} team shoutouts</summary>
          <div>{teamNotes.map((item) => <Quote key={item.text} item={item} />)}</div>
        </details>
      </section>
    </div>
  );
}
