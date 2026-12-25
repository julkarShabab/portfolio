import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export function Dialog({ title, children, onDismiss, styleName = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    const previous = document.activeElement;
    node.showModal();
    node.querySelector("input")?.focus({ preventScroll: true });
    return () => {
      node.close();
      previous?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={styleName}
      aria-labelledby="dialog-title"
      onCancel={onDismiss}
      onClick={(event) => {
        if (event.target === ref.current) onDismiss();
      }}
    >
      <div className="dialog-inner">
        <header className="dialog-head">
          <h2 id="dialog-title">{title}</h2>
          <button type="button" className="icon-button" onClick={onDismiss} aria-label="Close dialog">
            <X />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
