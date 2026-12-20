import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Reviews from "./components/Reviews.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Markets from "./components/Markets.jsx";
import Process from "./components/Process.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ServiceDialog from "./components/ServiceDialog.jsx";
import ProjectDialog from "./components/ProjectDialog.jsx";

export default function App() {
  const [service, setService] = useState(null);
  const [project, setProject] = useState(null);
  // Shared with the inquiry form so other sections can preselect options.
  const [projectType, setProjectType] = useState("");
  const [selectedServices, setSelectedServices] = useState([]);

  // The sections don't exist until React renders, so honor links like /#contact here.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  const toggleService = (name, on) =>
    setSelectedServices((list) => [...list.filter((n) => n !== name), ...(on ? [name] : [])]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header onOpenService={setService} />
      <main id="main">
        <Hero />
        <Reviews />
        <About />
        <Services onOpen={setService} />
        <Markets onChooseType={setProjectType} />
        <Process />
        <Projects onOpen={setProject} />
        <Contact
          projectType={projectType}
          onProjectType={setProjectType}
          selectedServices={selectedServices}
          onToggleService={toggleService}
        />
      </main>
      <Footer />
      {service && (
        <ServiceDialog
          service={service}
          onClose={() => setService(null)}
          onDiscuss={() => toggleService(service.name, true)}
        />
      )}
      {project && <ProjectDialog project={project} onClose={() => setProject(null)} />}
    </>
  );
}
