import { useEffect, useRef, useState } from "react";
import { services } from "../data.js";

const projectTypes = ["Residential", "Commercial / tenant improvement", "Hospitality / retail", "Industrial", "Site / land development", "Other"];
const Required = () => <span className="required">*</span>;

function buildBrief(form) {
  const f = new FormData(form);
  return [
    "AMERICAN DESIGNBUILD STUDIO — PROJECT BRIEF",
    "",
    `Name: ${f.get("name")}`,
    `Email: ${f.get("email")}`,
    `Project location: ${f.get("location")}`,
    `Project type: ${f.get("projectType")}`,
    `Services: ${f.getAll("services").join(", ") || "To be discussed"}`,
    "",
    "Project description:",
    f.get("description"),
    "",
    "Prepared locally. No information has been transmitted.",
  ].join("\n");
}

export default function Contact({ projectType, onProjectType, selectedServices, onToggleService }) {
  const [brief, setBrief] = useState("");
  const [status, setStatus] = useState("");
  const result = useRef(null);

  useEffect(() => {
    if (brief) result.current.scrollIntoView({ block: "nearest" });
  }, [brief]);

  const submit = (e) => {
    e.preventDefault();
    setBrief(buildBrief(e.currentTarget));
    setStatus("");
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([brief], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "american-designbuild-project-brief.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(brief);
      setStatus("Copied to clipboard.");
    } catch {
      setStatus("Clipboard access is unavailable. Please download the brief instead.");
    }
  };

  return (
    <section className="contact section band" id="contact">
      <div className="wrap contact-layout">
        <div className="contact-intro">
          <p className="eyebrow">PROJECT INQUIRY</p>
          <h2>Let's discuss your next project.</h2>
          <p>
            Tell us what you are planning. A clear brief helps establish the right disciplines and expected
            deliverables from the outset.
          </p>
          <div className="contact-callout">
            <h3>Helpful starting information</h3>
            <ul>
              <li>Project address and building type</li>
              <li>Existing plans or site survey</li>
              <li>Desired design and technical services</li>
              <li>Target submission or construction date</li>
            </ul>
          </div>
        </div>
        <form className="inquiry-form" onSubmit={submit}>
          <div className="form-grid">
            <label>Your name <Required /><input name="name" required autoComplete="name" placeholder="Full name" /></label>
            <label>Email <Required /><input name="email" type="email" required autoComplete="email" placeholder="you@example.com" /></label>
            <label>Project location <Required /><input name="location" required placeholder="City, State" /></label>
            <label>
              Project type <Required />
              <select name="projectType" required value={projectType} onChange={(e) => onProjectType(e.target.value)}>
                <option value="">Choose type</option>
                {projectTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
          </div>
          <fieldset>
            <legend>Services needed</legend>
            <div className="form-services">
              {services.map((s) => (
                <label key={s.id}>
                  <input
                    type="checkbox"
                    name="services"
                    value={s.name}
                    checked={selectedServices.includes(s.name)}
                    onChange={(e) => onToggleService(s.name, e.target.checked)}
                  />
                  <span>{s.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label>
            Project description <Required />
            <textarea name="description" required rows="4" placeholder="Describe the proposed work and desired timeline." />
          </label>
          <div className="form-bottom">
            <button type="submit" className="btn btn-primary">Prepare project brief</button>
            <p>Your brief is created locally. No information is transmitted yet.</p>
          </div>
          {brief && (
            <div className="form-result" ref={result}>
              <h3>Your brief is ready.</h3>
              <p>Download or copy it to share with your chosen project contact.</p>
              <div>
                <button type="button" className="btn btn-primary" onClick={download}>Download brief</button>
                <button type="button" className="btn btn-secondary" onClick={copy}>Copy brief</button>
              </div>
              <p role="status">{status}</p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
