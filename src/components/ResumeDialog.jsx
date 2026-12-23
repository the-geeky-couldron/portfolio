import { forwardRef } from "react";
import { Download, X } from "lucide-react";
import { resumes } from "../data/profile.js";

// Native <dialog>: Escape, focus containment and focus return come from the browser.
const ResumeDialog = forwardRef(function ResumeDialog(_, ref) {
  const close = (event) => event.currentTarget.closest("dialog").close();

  return (
    <dialog ref={ref} className="resume" aria-labelledby="resume-title" onClick={(e) => e.target === e.currentTarget && close(e)}>
      <div className="resume-body">
        <div className="flex items-start justify-between gap-4">
          <h2 id="resume-title">Choose a résumé</h2>
          <button type="button" className="icon-button" aria-label="Close" onClick={close}><X aria-hidden="true" /></button>
        </div>
        <ul>
          {resumes.map((r) => (
            <li key={r.file}>
              <a href={r.file} download={r.downloadName}>
                <span><strong>{r.title}</strong><span>{r.desc}</span></span>
                <Download aria-hidden="true" size={20} />
                <span className="sr-only">Download PDF</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
});

export default ResumeDialog;
