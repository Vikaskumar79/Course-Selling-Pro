import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

function AdminModal({ title, description, onClose, children, size = "max-w-2xl" }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const dialog = dialogRef.current;
    const focusableSelector =
      'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';
    const firstFocusable = dialog?.querySelector(focusableSelector);
    firstFocusable?.focus();
    return () => {
      previousFocus?.focus?.();
    };
  }, []);

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      onClose();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = [...event.currentTarget.querySelectorAll(
      'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
    )];
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-modal-title"
        aria-describedby={description ? "admin-modal-description" : undefined}
        className={`max-h-[92vh] w-full ${size} overflow-y-auto rounded-t-2xl border border-[#8DB9F0]/25 bg-[#1A2338] shadow-2xl sm:rounded-2xl`}
        onMouseDown={(event) => event.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#8DB9F0]/15 bg-[#1A2338]/95 px-5 py-4 backdrop-blur sm:px-6">
          <div className="min-w-0">
            <h2 id="admin-modal-title" className="text-lg font-black">{title}</h2>
            {description && <p id="admin-modal-description" className="mt-1 text-xs leading-5 text-[#E9E8F8]/60">{description}</p>}
          </div>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
            className="shrink-0 rounded-lg border border-[#8DB9F0]/20 p-2 text-[#E9E8F8]/70 hover:border-[#F5B69E] hover:text-[#F5B69E]"
          >
            <X size={17} />
          </button>
        </div>
        <div className="p-5 sm:p-6">{children}</div>
      </section>
    </div>,
    document.body
  );
}

export default AdminModal;
