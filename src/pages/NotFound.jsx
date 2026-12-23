import { Link } from "../lib/router.jsx";

export default function NotFound() {
  return (
    <div className="wrap page page-head">
      <h1 tabIndex={-1}>This page doesn't exist</h1>
      <p className="lead">The link may be old. Everything I've made is on the projects page.</p>
      <Link to="/work/" className="button">See projects</Link>
    </div>
  );
}
