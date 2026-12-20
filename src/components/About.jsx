export default function About() {
  return (
    <section className="about wrap section" id="about">
      <div className="about-visual">
        <img
          src="/assets/team.webp"
          loading="lazy"
          decoding="async"
          alt="Illustration of design professionals reviewing construction drawings together"
          width="1100"
          height="650"
        />
        <div className="about-caption">
          <strong>Designed together. Documented clearly.</strong>
          <span>Illustrative engineering workflow</span>
        </div>
      </div>
      <div className="about-text">
        <p className="eyebrow">ABOUT OUR STUDIO</p>
        <h2>All the pieces of a project, working together.</h2>
        <p>
          American DesignBuild Studio is positioned around one goal: bringing the design and technical
          disciplines together to support practical, well-coordinated buildings and sites.
        </p>
        <p>
          From homeowners and developers to contractors and design professionals, we help define the required
          scope and organize each discipline around a consistent project brief.
        </p>
        <ul className="check-list">
          <li>Architectural design and visualization</li>
          <li>Civil, structural and building systems coordination</li>
          <li>Construction drawings, calculations and permit support</li>
          <li>Design revisions and interdisciplinary review</li>
        </ul>
        <a className="text-link" href="#process">See how we work <span aria-hidden="true">+</span></a>
      </div>
    </section>
  );
}
