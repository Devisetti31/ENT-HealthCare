import { CheckCircle2, Clock, AlertCircle, XCircle, UserCheck } from "lucide-react";
const StatusBadge = ({ status }) => {
  const normalized = status.toLowerCase();
  if (normalized === "confirmed" || normalized === "paid" || normalized === "active" || normalized === "published" || normalized === "approved") {
    return <span className="inline-flex items-center gap-1.5 text-xs font-semibold leading-[1.4] tracking-[0.01em] text-[#23866A] whitespace-nowrap shrink-0">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
        <span>{status}</span>
      </span>;
  }
  if (normalized === "completed") {
    return <span className="inline-flex items-center gap-1.5 text-xs font-semibold leading-[1.4] tracking-[0.01em] text-[#6956A5] whitespace-nowrap shrink-0">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
        <span>{status}</span>
      </span>;
  }
  if (normalized === "checked-in" || normalized === "in progress") {
    return <span className="inline-flex items-center gap-1.5 text-xs font-semibold leading-[1.4] tracking-[0.01em] text-[#5A7EC7] whitespace-nowrap shrink-0">
        <UserCheck className="h-3.5 w-3.5 shrink-0" />
        <span>{status}</span>
      </span>;
  }
  if (normalized === "pending" || normalized === "draft" || normalized === "awaiting review") {
    return <span className="inline-flex items-center gap-1.5 text-xs font-semibold leading-[1.4] tracking-[0.01em] text-[#D69A35] whitespace-nowrap shrink-0">
        <Clock className="h-3.5 w-3.5 shrink-0" />
        <span>{status}</span>
      </span>;
  }
  if (normalized === "cancelled" || normalized === "inactive" || normalized === "overdue") {
    return <span className="inline-flex items-center gap-1.5 text-xs font-semibold leading-[1.4] tracking-[0.01em] text-[#C94C5C] whitespace-nowrap shrink-0">
        <XCircle className="h-3.5 w-3.5 shrink-0" />
        <span>{status}</span>
      </span>;
  }
  return <span className="inline-flex items-center gap-1.5 text-xs font-semibold leading-[1.4] tracking-[0.01em] text-[#292344] whitespace-nowrap shrink-0">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
      <span>{status}</span>
    </span>;
};
export {
  StatusBadge
};
