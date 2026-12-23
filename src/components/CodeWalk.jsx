import { useState } from "react";

// A short excerpt from the project, with a plain explanation for each part.
export default function CodeWalk({ code }) {
  const [at, setAt] = useState(0);
  const [, from, to, text] = code.marks[at];
  return (
    <section className="wrap section code-walk" aria-labelledby="code">
      <div className="code-copy">
        <h2 id="code" data-split>{code.title}</h2>
        <div className="choices" role="group" aria-label="Parts of the code">
          {code.marks.map(([label], i) => <button key={label} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{label}</button>)}
        </div>
        <p className="lead" role="status">{text}</p>
      </div>
      <figure className="code" data-rise>
        <figcaption>{code.file}</figcaption>
        <pre><code>
          {code.lines.split("\n").map((line, i) => <span key={i} className={i >= from && i <= to ? "on" : ""}>{line || " "}</span>)}
        </code></pre>
      </figure>
    </section>
  );
}
