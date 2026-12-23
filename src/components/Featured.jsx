import { useRef } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { gsap, useGSAP, MOTION_OK, STAGE } from "../gsap.js";
import { featured } from "../data/projects.js";

const Img = ({ name, ...props }) => (
  <img src={`./projects/${name}.webp`} loading="lazy" decoding="async" {...props} />
);

const media = {
  waypoint: (
    <div className="media media-waypoint">
      <Img name="waypoint-los-santos" width="486" height="842" alt="Waypoint's black and white Los Santos map of central London" />
      <Img name="waypoint-pixel-world" width="482" height="842" alt="The same streets as a blocky green Pixel World map" />
      <Img name="waypoint-night-city" width="484" height="842" alt="The same streets in red and cyan Night City style" />
    </div>
  ),
  stow: (
    <div className="media media-stow">
      <Img name="stow-desktop" width="1304" height="814" alt="Stow's desktop app backing up a phone over USB-C, 68% complete" />
      <Img name="stow-phone" width="338" height="716" alt="Stow on Android, listing photos, documents and contacts to back up" />
    </div>
  ),
  signalbound: (
    <div className="media media-signalbound">
      <Img name="signalbound" width="1224" height="636" alt="Signalbound's workbench, with steps for book, chapters, cast and master" />
    </div>
  ),
  wallmuse: (
    <div className="media media-wallmuse">
      <Img name="wallmuse-gallery" width="1280" height="640" alt="WallMuse Studio's gallery of six measured poster layouts" />
      <Img name="wallmuse-studio" width="1280" height="640" alt="The poster editor, with a quote set in large serif type and controls for paper, colour and grain" />
    </div>
  ),
};

// How each product's pictures arrive. Progress follows the scroll position.
const enter = {
  waypoint: (tl, q) => {
    const [left, right] = q(".media-waypoint img");
    tl.from(left, { xPercent: 62, rotation: 0 }, 0).from(right, { xPercent: -62, rotation: 0 }, 0);
  },
  stow: (tl, q) => {
    const [desktop, phone] = q(".media-stow img");
    tl.from(desktop, { xPercent: 14 }, 0).from(phone, { xPercent: -70, yPercent: 12 }, 0);
  },
  signalbound: (tl, q) => {
    tl.from(q(".media-signalbound img"), { clipPath: "inset(46% 0% 46% 0% round 10px)" }, 0);
  },
  wallmuse: (tl, q) => {
    const [gallery, studio] = q(".media-wallmuse img");
    tl.from(gallery, { xPercent: -16, yPercent: 26 }, 0).from(studio, { xPercent: 10, yPercent: -18 }, 0);
  },
};

export default function Featured() {
  const root = useRef(null);

  useGSAP((context) => {
    const mm = gsap.matchMedia();
    const q = context.selector;

    mm.add(STAGE, () => {
      const anchors = q(".stage-anchor");
      featured.forEach(({ id }, i) => {
        const tl = gsap.timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: anchors[i],
            // Waypoint follows the hero; the rest play while sliding over the one before.
            start: "top 85%",
            end: "top top+=64",
            scrub: 0.4,
          },
        });
        enter[id](tl, q);
      });
      // The covered panel settles back as the next one arrives.
      q(".product-inner").slice(0, -1).forEach((inner, i) => {
        gsap.to(inner, {
          yPercent: -8, opacity: 0.25, ease: "none",
          scrollTrigger: { trigger: anchors[i + 1], start: "top bottom", end: "top top+=64", scrub: true },
        });
      });
    });

    mm.add(`${MOTION_OK} and (max-width: 1023px)`, () => {
      featured.forEach(({ id }) => {
        const tl = gsap.timeline({
          defaults: { ease: "expo.out", duration: 0.9 },
          scrollTrigger: { trigger: q(`.media-${id}`)[0], start: "top 82%", once: true },
        });
        enter[id](tl, q);
      });
    });
  }, { scope: root });

  // Stacked panels all count as "in view", so bring a focused one to the front.
  const revealFocused = (event) => {
    if (!event.target.matches(":focus-visible")) return;
    const id = event.target.closest(".product")?.dataset.id;
    const anchor = document.getElementById(id);
    if (anchor && window.matchMedia(STAGE).matches) anchor.scrollIntoView({ behavior: "instant" });
  };

  return (
    <section id="work" ref={root} className="stage" aria-labelledby="work-title" onFocus={revealFocused}>
      <h2 id="work-title" className="sr-only">Featured projects</h2>
      {featured.map((project, i) => (
        <span key={project.id} id={project.id} className="stage-anchor" style={{ "--i": i }} />
      ))}
      {featured.map((project) => (
        <article key={project.id} data-id={project.id} className={`product field-${project.id}`}>
          <div className="wrap product-inner">
            <div className="product-copy">
              <h3>{project.title}</h3>
              <p className="product-line">{project.line}</p>
              <p className="product-desc">{project.desc}</p>
              {project.proof && <p className="product-proof">{project.proof}</p>}
              <p className="product-tech">{project.tech}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {project.release && (
                  <a className="button button-field" href={project.release} target="_blank" rel="noreferrer">
                    <Download aria-hidden="true" size={18} /> Download {project.title}
                  </a>
                )}
                <a className={`button ${project.release ? "button-field-quiet" : "button-field"}`} href={project.repo} target="_blank" rel="noreferrer">
                  View code<span className="sr-only"> for {project.title}</span> <ArrowUpRight aria-hidden="true" size={18} />
                </a>
              </div>
            </div>
            {media[project.id]}
          </div>
        </article>
      ))}
    </section>
  );
}
