import SectionHeading from "./SectionHeading.jsx";
import { services } from "../data.js";

export default function Services({ onOpen }) {
  return (
    <section className="services section band" id="services">
      <div className="wrap">
        <SectionHeading eyebrow="OUR CAPABILITIES" title="Integrated design & engineering services.">
          Choose an individual discipline or combine services for a broader project package. Each scope is
          tailored to the site, building type and applicable jurisdiction.
        </SectionHeading>
        <div className="service-grid">
          {services.map((s) => (
            <button key={s.id} className="service-card" type="button" aria-label={`Explore ${s.name}`} onClick={() => onOpen(s)}>
              <img
                src={`/assets/${s.image}`}
                alt={`Illustrative ${s.name.toLowerCase()} visualization`}
                loading="lazy"
                decoding="async"
                width="640"
                height="410"
              />
              <div className="service-card-body">
                <span className="tag">{s.tag}</span>
                <h3>{s.name}</h3>
                <p>{s.summary}</p>
                <span className="card-link">View service details</span>
              </div>
            </button>
          ))}
        </div>
        <div className="scope-note">
          <span className="scope-icon" aria-hidden="true">i</span>
          <p>
            Professional review, engineering calculations and seals, where required, are subject to the
            engagement scope and applicable state licensing requirements.
          </p>
        </div>
      </div>
    </section>
  );
}
