import SectionHeading from "./SectionHeading.jsx";

const steps = [
  ["Project intake", "Location, existing conditions, scope and project goals."],
  ["Scope definition", "Confirm disciplines, deliverables, fees and schedule."],
  ["Design development", "Develop coordinated plans, layouts and technical details."],
  ["Review", "Coordinate applicable technical and professional reviews."],
  ["Permit support", "Prepare agreed corrections and documentation for next steps."],
];

export default function Process() {
  return (
    <section className="process section" id="process">
      <div className="wrap">
        <SectionHeading eyebrow="OUR PROCESS" title="A transparent route from concept to documentation.">
          Clear deliverables and coordinated milestones help everyone understand what comes next.
        </SectionHeading>
        <ol className="steps">
          {steps.map(([title, text], i) => (
            <li key={title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ol>
        <a className="btn btn-primary" href="#contact">Request a project review</a>
      </div>
    </section>
  );
}
