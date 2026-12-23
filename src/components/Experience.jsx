import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../gsap.js";
import { experience } from "../data/experience.js";

export default function Experience() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.from(".timeline-line", {
        scaleY: 0, ease: "none",
        scrollTrigger: { trigger: ".timeline", start: "top 70%", end: "bottom 60%", scrub: 0.4 },
      });
    });
  }, { scope: root });

  return (
    <section id="experience" ref={root} className="wrap section">
      <h2 className="mb-12">Experience</h2>
      <div className="relative">
        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.dates}>
              <div>
                <h3>{job.role}</h3>
                {job.org && <p>{job.org}</p>}
                <p className="muted">{job.dates}</p>
              </div>
              <ul>
                {job.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </li>
          ))}
        </ol>
        <span className="timeline-line" aria-hidden="true" />
      </div>
    </section>
  );
}
