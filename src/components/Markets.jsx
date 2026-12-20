import SectionHeading from "./SectionHeading.jsx";

// `type` must match an option in the inquiry form's project type list.
const markets = [
  { name: "Residential", text: "New homes, remodels, additions, ADUs and interior upgrades.", link: "Discuss a residential project", type: "Residential" },
  { name: "Commercial", text: "Offices, retail, restaurants and tenant improvements.", link: "Discuss a commercial project", type: "Commercial / tenant improvement" },
  { name: "Development", text: "Site planning, land development, infrastructure and multi-unit projects.", link: "Discuss development", type: "Site / land development" },
  { name: "Project partners", text: "Drawing support and coordination for architects, consultants and contractors.", link: "Discuss collaboration" },
];

export default function Markets({ onChooseType }) {
  return (
    <section className="markets wrap section" id="markets">
      <SectionHeading eyebrow="WHO WE SERVE" title="Design solutions for every stage of development.">
        Support for the diverse people, project types and decisions that shape the built environment.
      </SectionHeading>
      <div className="market-grid">
        {markets.map((m) => (
          <article key={m.name}>
            <h3>{m.name}</h3>
            <p>{m.text}</p>
            <a href="#contact" onClick={() => m.type && onChooseType(m.type)}>{m.link}</a>
          </article>
        ))}
      </div>
    </section>
  );
}
