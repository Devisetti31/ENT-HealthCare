import { AlertTriangle } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
const ConfirmModal = () => {
  const { confirmState, closeConfirm } = useHospital();
  if (!confirmState || !confirmState.isOpen) return null;
  return <div
    role="dialog"
    aria-modal="true"
    aria-labelledby="confirm-modal-title"
    className="fixed inset-0 z-50 flex items-center justify-center bg-[#292344]/35 backdrop-blur-sm p-4 no-print"
  >
      <div className="glass-modal max-w-md w-full p-6 animate-page-enter">
        <div className="flex items-start gap-3.5 mb-5">
          <div
    className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${confirmState.destructive ? "bg-[#C94C5C]/12 text-[#C94C5C]" : "bg-[#EDE9FE] text-[#6956A5]"}`}
  >
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <h3 id="confirm-modal-title" className="text-base font-semibold text-[#292344]">
              {confirmState.title}
            </h3>
            <p className="text-sm text-[#77718A] mt-1 leading-relaxed">{confirmState.message}</p>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
    type="button"
    onClick={closeConfirm}
    font-semibold
  >
            Cancel
          </button>
          <button
    type="button"
    onClick={() => {
      confirmState.onConfirm();
      closeConfirm();
    }}
    className={`px-5 py-2 rounded-full text-sm font-semibold text-white transition-colors ${confirmState.destructive ? "bg-[#C94C5C] hover:bg-[#B23E4E]" : "glass-pill-primary"}`}
  >
            {confirmState.confirmLabel}
          </button>
        </div>
      </div>
    </div>;
};
export {
  ConfirmModal
};
