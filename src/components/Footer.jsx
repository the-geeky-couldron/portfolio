import { profile } from "../data/profile.js";
import { Link } from "../lib/router.jsx";

export default function Footer() {
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <h2>Have something to build? Write to me.</h2>
        <a href={`mailto:${profile.email}`} className="contact-email">{profile.email}</a>
        <div className="contact-links">
          <p>{profile.location}<br /><a href={`tel:${profile.phone.replaceAll(" ", "")}`}>{profile.phone}</a></p>
          <ul>
            <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href={profile.medium} target="_blank" rel="noreferrer">Medium</a></li>
            <li><a href={profile.resume} download>Résumé</a></li>
            <li><Link to="/work/">All projects</Link></li>
          </ul>
        </div>
        <p className="contact-legal">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
