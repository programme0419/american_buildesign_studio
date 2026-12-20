import DetailDialog from "./DetailDialog.jsx";

export default function ProjectDialog({ project, onClose }) {
  return (
    <DetailDialog titleId="project-name" image={project.image} alt={project.alt} onClose={onClose}>
      <p className="eyebrow">{project.category} / CONCEPT STUDY</p>
      <h2 id="project-name">{project.name}</h2>
      <p>{project.description}</p>
      <ul>{project.scope.map((s) => <li key={s}>{s}</li>)}</ul>
      <p className="section-footnote">Concept illustration only — not a completed client project.</p>
    </DetailDialog>
  );
}
