import { useState } from "react";
import SectionHeading from "./SectionHeading.jsx";
import { precedents, projects } from "../data.js";

const filters = ["All", "Architecture", "Civil", "Structural", "MEP / HVAC", "Interior", "Exterior"];

export default function Projects({ onOpen }) {
  const [filter, setFilter] = useState("All");
  const shown = projects.filter((p) => filter === "All" || p.categories.includes(filter));

  return (
    <section className="projects section wrap" id="projects">
      <SectionHeading eyebrow="PROJECT STUDIES" title="Engineering ideas. Architectural possibilities.">
        Conceptual explorations of building design, interiors, site development and systems coordination.
      </SectionHeading>
      <div className="filters" role="group" aria-label="Filter concept projects">
        {filters.map((f) => (
          <button key={f} className="filter" type="button" aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <div className="project-grid">
        {shown.map((p) => (
          <button key={p.id} className="project-card" type="button" aria-label={`Open concept study: ${p.name}`} onClick={() => onOpen(p)}>
            <img src={`/assets/${p.image}`} alt={p.alt} loading="lazy" decoding="async" width="640" height="400" />
            <div>
              <span className="project-type">{p.category} · Concept study</span>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <span className="details">Explore concept +</span>
            </div>
          </button>
        ))}
      </div>
      <div className="reference-head">
        <div>
          <p className="eyebrow">PUBLISHED INDUSTRY REFERENCES</p>
          <h3>Learning from exceptional projects.</h3>
        </div>
        <p>Independent case studies by other firms. These are references, not American DesignBuild Studio commissions.</p>
      </div>
      <div className="precedent-grid">
        {precedents.map((p) => (
          <article key={p.url} className="precedent">
            <span className="credit">Published reference · {p.credit}</span>
            <h4>{p.name}</h4>
            <p>{p.location}</p>
            <p>{p.description}</p>
            <a className="source-link" href={p.url} target="_blank" rel="noopener noreferrer">Original project source</a>
          </article>
        ))}
      </div>
    </section>
  );
}
