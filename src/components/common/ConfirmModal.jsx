import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";

const ConfirmModal = () => {
  const { confirmState, closeConfirm } = useHospital();
  const isOpen = Boolean(confirmState && confirmState.isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeConfirm();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeConfirm]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#292344]/35 backdrop-blur-sm p-4 no-print"
    >
      <div className="glass-modal max-w-md w-full max-h-[calc(100dvh-2rem)] overflow-y-auto p-5 sm:p-6 animate-page-enter">
        <div className="flex items-start gap-3.5 mb-5">
          <div
            className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${confirmState.destructive ? "bg-[#C94C5C]/12 text-[#C94C5C]" : "bg-[#EDE9FE] text-[#6956A5]"}`}
          >
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h3 id="confirm-modal-title" className="text-base font-semibold text-[#292344] break-words">
              {confirmState.title}
            </h3>
            <p className="text-sm text-[#77718A] mt-1 leading-relaxed break-words">{confirmState.message}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={closeConfirm}
            className="glass-btn px-5 py-2.5 rounded-full text-sm font-semibold text-[#292344] min-h-[44px]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              confirmState.onConfirm();
              closeConfirm();
            }}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold text-white min-h-[44px] transition-colors ${confirmState.destructive ? "bg-[#C94C5C] hover:bg-[#B23E4E]" : "glass-pill-primary"}`}
          >
            {confirmState.confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

export {
  ConfirmModal
};
