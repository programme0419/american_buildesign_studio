export default function Brand({ className = "" }) {
  return (
    <a className={`brand ${className}`.trim()} href="#home" aria-label="American DesignBuild Studio home">
      <img src="/assets/mark.svg" alt="" width="46" height="46" />
      <span className="brand-word">
        <strong>AMERICAN</strong>
        <span>DESIGNBUILD STUDIO</span>
      </span>
    </a>
  );
}
