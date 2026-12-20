const highlights = [
  ["8", "Integrated service disciplines"],
  ["Design + Engineering", "Coordinated project delivery"],
  ["Concept to permit", "Drawing and documentation support"],
  ["Residential & commercial", "Built environment solutions"],
];

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-main">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow">DESIGN · ENGINEERING · TECHNICAL SERVICES</p>
          <h1>Every discipline.<br />One design partner.</h1>
          <p className="hero-copy">
            Integrated building design, civil and structural engineering, MEP, HVAC, interior and exterior
            design — coordinated from concept to construction documentation.
          </p>
          <div className="hero-actions">
            <a className="btn btn-light" href="#contact">Start your project</a>
            <a className="btn btn-outline" href="#services">Explore services</a>
          </div>
        </div>
        <div className="hero-photo">
          <img
            src="/assets/daylight-hero.webp"
            alt="Conceptual visualization of a modern commercial building with a glass and concrete façade"
            fetchPriority="high"
            width="1600"
            height="900"
          />
          <span className="image-label">Conceptual architectural visualization</span>
        </div>
      </div>
      <div className="hero-strip">
        {highlights.map(([title, text]) => (
          <div key={title}><strong>{title}</strong><span>{text}</span></div>
        ))}
      </div>
    </section>
  );
}
