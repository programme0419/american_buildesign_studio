import DetailDialog from "./DetailDialog.jsx";

export default function ServiceDialog({ service, onClose, onDiscuss }) {
  return (
    <DetailDialog
      titleId="service-name"
      image={service.image}
      alt={`Illustrative ${service.name.toLowerCase()} visualization`}
      onClose={onClose}
    >
      <p className="eyebrow">{service.tag}</p>
      <h2 id="service-name">{service.name}</h2>
      <p>{service.description}</p>
      <h3>Typical deliverables</h3>
      <ul>{service.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
      <a
        className="btn btn-primary"
        href="#contact"
        onClick={(e) => {
          onDiscuss();
          e.currentTarget.closest("dialog").close();
        }}
      >
        Discuss this service
      </a>
    </DetailDialog>
  );
}
