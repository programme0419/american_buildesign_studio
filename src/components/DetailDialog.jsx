import { useEffect, useRef } from "react";

// Shared modal. Closing always goes through the native dialog so focus returns to the card that opened it.
export default function DetailDialog({ titleId, image, alt, onClose, children }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
  }, []);

  const closeOnBackdrop = (e) => {
    if (e.target !== ref.current) return;
    const r = ref.current.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) ref.current.close();
  };

  return (
    <dialog ref={ref} className="detail-dialog" aria-labelledby={titleId} onClose={onClose} onClick={closeOnBackdrop}>
      <button className="dialog-close" type="button" aria-label="Close" onClick={() => ref.current.close()}>×</button>
      <img src={`/assets/${image}`} alt={alt} width="1000" height="600" />
      <div className="dialog-body">{children}</div>
    </dialog>
  );
}
