import { CheckCircle2, AlertTriangle, Info, X } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
const ToastContainer = () => {
  const { toasts, dismissToast } = useHospital();
  if (toasts.length === 0) return null;
  return <div
    aria-live="polite"
    className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none no-print"
  >
      {toasts.map((toast) => <div
    key={toast.id}
    className="pointer-events-auto glass-card-strong flex items-start gap-3 px-4 py-3 text-sm text-[#292344]"
  >
          {toast.type === "success" && <CheckCircle2 className="h-4 w-4 text-[#23866A] mt-0.5 shrink-0" />}
          {toast.type === "error" && <AlertTriangle className="h-4 w-4 text-[#C94C5C] mt-0.5 shrink-0" />}
          {toast.type === "info" && <Info className="h-4 w-4 text-[#6956A5] mt-0.5 shrink-0" />}
          <span className="flex-1 leading-snug">{toast.message}</span>
          <button
    type="button"
    onClick={() => dismissToast(toast.id)}
    aria-label="Dismiss notification"
    className="text-[#9892A6] hover:text-[#292344] p-0.5"
  >
            <X className="h-4 w-4" />
          </button>
        </div>)}
    </div>;
};
export {
  ToastContainer
};
