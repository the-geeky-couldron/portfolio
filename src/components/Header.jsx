import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "../data/profile.js";

const links = [
  ["Projects", "#work"],
  ["Experience", "#experience"],
  ["Questions", "#questions"],
  ["Contact", "#contact"],
];

export default function Header({ onResume }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <a href="#top" className="font-bold tracking-tight">{profile.name}</a>
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="nav-link">{label}</a>
          ))}
          <button type="button" className="button button-small" onClick={onResume}>Résumé</button>
        </nav>
        <button
          ref={toggle}
          type="button"
          className="icon-button md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" className="mobile-menu md:hidden" data-open={open}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <button type="button" onClick={() => { setOpen(false); onResume(); }}>Résumé</button>
      </nav>
    </header>
  );
}
