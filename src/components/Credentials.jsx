import { ArrowUpRight } from "lucide-react";
import { certifications } from "../data/certifications.js";

export default function Credentials() {
  return (
    <section id="certifications" className="wrap section">
      <h2 className="mb-10">Certifications and awards</h2>
      <ul className="credentials">
        {certifications.map((c) => (
          <li key={c.title}>
            <h3>{c.title}</h3>
            <p>{c.issuer}</p>
            <p className="muted">{c.date}</p>
            <p>
              {c.link && (
                <a href={c.link} target="_blank" rel="noreferrer">
                  Verify<span className="sr-only"> {c.title}</span> <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              )}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
