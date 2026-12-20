import { useEffect, useRef, useState } from "react";
import Brand from "./Brand.jsx";
import { services } from "../data.js";

const sections = ["home", "about", "services", "markets", "projects", "process", "contact"];

export default function Header({ onOpenService }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [listOpen, setListOpen] = useState(false);
  const [active, setActive] = useState("home");
  const dropdown = useRef(null);

  const closeMenu = () => {
    setMenuOpen(false);
    setListOpen(false);
  };

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closeMenu();
    const onClick = (e) => !dropdown.current?.contains(e.target) && setListOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // Underline the link for the section currently on screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-22% 0px -53% 0px" }
    );
    sections.forEach((id) => observer.observe(document.getElementById(id)));
    return () => observer.disconnect();
  }, []);

  const link = (id, label) => (
    <a href={`#${id}`} aria-current={active === id ? "page" : undefined} onClick={closeMenu}>
      {label}
    </a>
  );

  const openService = (e, service) => {
    e.preventDefault();
    closeMenu();
    document.getElementById("services").scrollIntoView();
    onOpenService(service);
  };

  return (
    <header className="header" id="header">
      <div className="header-inner">
        <Brand />
        <nav className={menuOpen ? "nav open" : "nav"} id="navigation" aria-label="Main navigation">
          {link("home", "Home")}
          {link("about", "About")}
          <div className="nav-services" ref={dropdown}>
            <button
              type="button"
              className="nav-dropdown"
              aria-expanded={listOpen}
              aria-controls="nav-service-list"
              onClick={() => setListOpen(!listOpen)}
            >
              Services <span className="chevron" aria-hidden="true" />
            </button>
            <div id="nav-service-list" className="nav-service-list" hidden={!listOpen}>
              {services.map((s) => (
                <a key={s.id} href="#services" onClick={(e) => openService(e, s)}>{s.name}</a>
              ))}
            </div>
          </div>
          {link("markets", "Markets")}
          {link("projects", "Projects")}
          {link("process", "Process")}
        </nav>
        <a className="btn btn-header" href="#contact">Request a review</a>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
