import { Plus } from "lucide-react";
import { questions } from "../data/questions.js";

export default function Questions() {
  return (
    <section id="questions" className="questions">
      <div className="wrap section grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div>
          <h2>Ask about my work</h2>
          <p className="mt-4 max-w-sm">Short answers to what recruiters and engineers usually want to know.</p>
        </div>
        <div>
          {questions.map(({ q, a }, i) => (
            <details key={q} open={i === 0}>
              <summary>{q} <Plus aria-hidden="true" size={22} /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
