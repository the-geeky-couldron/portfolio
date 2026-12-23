import { testimonials, teamNotes } from "../data/testimonials.js";

const [first, ...rest] = testimonials;

const Quote = ({ item, className }) => (
  <figure className={className}>
    <blockquote>“{item.text}”</blockquote>
    <figcaption>{item.name}{item.role && `, ${item.role.toLowerCase()}`} <span>{item.date}</span></figcaption>
  </figure>
);

export default function Testimonials() {
  return (
    <section id="accolades" className="wrap section">
      <h2 className="mb-10">From colleagues</h2>
      <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <Quote item={first} className="quote quote-large" />
        <div className="grid content-start gap-8">
          {rest.map((item) => <Quote key={item.text} item={item} className="quote" />)}
        </div>
      </div>
      <details className="team-notes">
        <summary>Show {teamNotes.length} team shoutouts</summary>
        <div className="grid gap-8 pt-6 md:grid-cols-2 lg:grid-cols-3">
          {teamNotes.map((item) => <Quote key={item.text} item={item} className="quote" />)}
        </div>
      </details>
    </section>
  );
}
