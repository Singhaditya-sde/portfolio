import { EDUCATION } from "../data.js";
import { initials } from "../utils.js";
import Section from "./Section.jsx";

function EducationCard({ e }) {
  const pct = e.cgpa && e.outOf ? Math.min(100, (e.cgpa / e.outOf) * 100) : null;
  return (
    <article className="edu">
      <header className="edu-head">
        <div className="job-logo">{initials(e.school)}</div>
        <div className="edu-title">
          <h3>{e.school}</h3>
          <p>{e.degree}</p>
        </div>
        <span className="edu-date">{e.start} – {e.end}</span>
      </header>

      <div className="edu-meta">
        {e.location && <span className="edu-pill">📍 {e.location}</span>}
        {pct !== null && (
          <span className="edu-pill edu-cgpa">
            CGPA <strong>{e.cgpa}</strong><span className="muted">/ {e.outOf}</span>
            <span className="edu-bar" aria-hidden="true"><span style={{ width: `${pct}%` }} /></span>
          </span>
        )}
      </div>

      {e.coursework?.length > 0 && (
        <div className="edu-block">
          <h4>Relevant coursework</h4>
          <ul className="tags">{e.coursework.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      )}

      {e.highlights?.length > 0 && (
        <div className="edu-block">
          <h4>Highlights</h4>
          <ul className="edu-highlights">{e.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        </div>
      )}
    </article>
  );
}

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="edu-list">
        {EDUCATION.map((e) => <EducationCard key={e.degree} e={e} />)}
      </div>
    </Section>
  );
}
