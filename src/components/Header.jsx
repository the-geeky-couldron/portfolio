import { useEffect, useRef, useState } from "react";
import { Menu, Pause, Play, X } from "lucide-react";
import { profile } from "../data/profile.js";
import { Link, usePath } from "../lib/router.jsx";
import { toggleMotion, useMotion } from "../lib/motion.js";

const links = [["Projects", "/work/"], ["About", "/about/"], ["Playground", "/playground/"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const path = usePath();
  const motion = useMotion();

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const items = links.map(([label, to]) => (
    <Link key={to} to={to} aria-current={path === to ? "page" : path.startsWith(to) ? "true" : undefined}>{label}</Link>
  ));

  return (
    <header className="site-header">
      <div className="wrap">
        <Link to="/" className="brand">{profile.name}</Link>
        <nav aria-label="Main" className="desktop-nav">{items}</nav>
        <div className="header-actions">
          <button type="button" className="icon-button" onClick={toggleMotion} aria-label={motion ? "Pause motion" : "Play motion"} title={motion ? "Pause motion" : "Play motion"}>
            {motion ? <Pause aria-hidden="true" size={18} /> : <Play aria-hidden="true" size={18} />}
          </button>
          <a href={profile.resume} download className="button button-small desktop-only" data-magnetic>Résumé</a>
          <button ref={toggle} type="button" className="icon-button mobile-only" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" className="mobile-menu mobile-only" data-open={open} onClick={() => setOpen(false)}>
        {items}
        <a href={profile.resume} download>Résumé</a>
      </nav>
    </header>
  );
}
