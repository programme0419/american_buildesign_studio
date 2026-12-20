import Brand from "./Brand.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div>
          <Brand className="footer-brand" />
          <p>Integrated architectural design, engineering coordination and technical services for the built environment.</p>
        </div>
        <div>
          <strong>Company</strong>
          <a href="#about">About the studio</a>
          <a href="#markets">Markets</a>
          <a href="#process">Our process</a>
          <a href="#projects">Project studies</a>
        </div>
        <div>
          <strong>Disciplines</strong>
          <a href="#services">Architecture & structural</a>
          <a href="#services">Civil & site design</a>
          <a href="#services">MEP & HVAC</a>
          <a href="#services">Interior & exterior</a>
        </div>
        <div>
          <strong>Start a project</strong>
          <p>Prepare a project brief to define your requirements.</p>
          <a href="#contact" className="btn btn-outline">Project inquiry</a>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} American DesignBuild Studio</span>
        <span>Concept visualizations are illustrative. Industry references are credited.</span>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  );
}
