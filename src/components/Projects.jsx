import { PROJECTS } from "../data.js";
import Section from "./Section.jsx";
import TechLogo from "./TechLogo.jsx";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="project-grid">
        {PROJECTS.map((p) => (
          <article className="project" key={p.title}>
            <div className="project-thumb" style={{ "--c": `${p.accent}55` }}>
              {p.image ? <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" /> : <span>{p.title}</span>}
            </div>
            <div className="project-body">
              <div className="project-head"><h3>{p.title}</h3><span className="year">{p.year}</span></div>
              <p>{p.description}</p>
              <ul className="tags">{p.tech.map((t) => <li key={t}><TechLogo name={t} />{t}</li>)}</ul>
              <div className="project-links">
                {p.live && <a href={p.live} target="_blank" rel="noopener">Live ↗</a>}
                {p.source && <a href={p.source} target="_blank" rel="noopener">Source ↗</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
