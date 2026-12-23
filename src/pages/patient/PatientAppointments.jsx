import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Printer, Calendar } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { StatusBadge } from "../../components/common/StatusBadge";
import { EmptyState } from "../../components/common/EmptyState";
import { PrintDocumentModal } from "../../components/modals/PrintDocumentModal";
import { formatCurrency, formatDate } from "../../utils/formatters";
const PatientAppointments = () => {
  const navigate = useNavigate();
  const {
    currentUser,
    appointments,
    doctors,
    isSlotOccupied,
    rescheduleAppointment,
    updateAppointmentStatus,
    requestConfirm
  } = useHospital();
  const [tab, setTab] = useState("upcoming");
  const [printApt, setPrintApt] = useState(null);
  const [rescheduleTarget, setRescheduleTarget] = useState(null);
  const [newDate, setNewDate] = useState("2026-12-24");
  const [newSlot, setNewSlot] = useState("");
  const [error, setError] = useState("");
  const myAppointments = useMemo(
    () => appointments.filter((a) => a.patientId === currentUser?.linkedId),
    [appointments, currentUser]
  );
  const filtered = useMemo(() => {
    if (tab === "upcoming") {
      return myAppointments.filter((a) => a.status === "Confirmed" || a.status === "Pending" || a.status === "Checked-In");
    }
    if (tab === "completed") {
      return myAppointments.filter((a) => a.status === "Completed");
    }
    return myAppointments.filter((a) => a.status === "Cancelled");
  }, [myAppointments, tab]);
  const handleSaveReschedule = () => {
    if (!rescheduleTarget || !newDate || !newSlot) {
      setError("Select a new date and open time slot.");
      return;
    }
    const res = rescheduleAppointment(rescheduleTarget.id, newDate, newSlot);
    if (!res.ok) {
      setError(res.error || "Could not reschedule.");
      return;
    }
    setRescheduleTarget(null);
    setError("");
  };
  return <div className="space-y-6 animate-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#292344]">My Appointments</h1>
          <p className="text-sm text-[#77718A]">
            View details, reschedule to open slots, cancel, or print receipts.
          </p>
        </div>
        <Link
    to="/book-appointment"
    className="glass-pill-primary inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap shrink-0"
  >
          <Calendar className="h-4 w-4" />
          <span>Book Appointment</span>
        </Link>
      </div>

      <div className="glass-card-strong flex flex-wrap items-center gap-1 p-1 rounded-xl w-fit max-w-full">
        {["upcoming", "completed", "cancelled"].map((key) => <button
    key={key}
    type="button"
    onClick={() => setTab(key)}
    className={`px-4 py-2 rounded-lg text-xs font-semibold capitalize transition-colors ${tab === key ? "bg-[#6956A5] text-white shadow-xs" : "text-[#292344] hover:text-[#6956A5]"}`}
  >
            {key}
          </button>)}
      </div>

      {filtered.length === 0 ? <EmptyState
    title={`No ${tab} appointments`}
    description="Use the online booking wizard to schedule an ENT specialist consultation."
    actionLabel="Schedule Appointment"
    onAction={() => navigate("/book-appointment")}
  /> : <div className="space-y-4">
          {filtered.map((apt) => <div
    key={apt.id}
    className="glass-card rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#A78BFA]/70 transition-colors"
  >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-[#6956A5]">{apt.id}</span>
                  <StatusBadge status={apt.status} />
                  <span className="text-xs text-[#77718A]">{apt.consultationType}</span>
                </div>
                <h2 className="font-sans text-lg font-bold text-[#292344]">{apt.doctorName}</h2>
                <p className="text-sm text-[#77718A]">
                  {apt.departmentName} {apt.serviceName ? `\xB7 ${apt.serviceName}` : ""}
                </p>
                <p className="text-xs text-[#292344] tabular-nums">
                  Scheduled: <strong>{formatDate(apt.date)}</strong> at <strong>{apt.timeSlot}</strong> · Fee {formatCurrency(apt.fee)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
    type="button"
    onClick={() => setPrintApt(apt)}
    className="glass-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#292344] min-h-[38px]"
  >
                  <Printer className="h-3.5 w-3.5 text-[#6956A5]" />
                  <span>Receipt</span>
                </button>
                {tab === "upcoming" && <>
                    <button
    type="button"
    onClick={() => {
      setRescheduleTarget(apt);
      setNewDate(apt.date);
      setNewSlot("");
      setError("");
    }}
    className="glass-btn px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#292344] min-h-[38px]"
  >
                      Reschedule
                    </button>
                    <button
    type="button"
    onClick={() => requestConfirm({
      title: "Cancel Appointment",
      message: `Are you sure you want to cancel ${apt.id} with ${apt.doctorName}?`,
      confirmLabel: "Confirm Cancellation",
      destructive: true,
      onConfirm: () => updateAppointmentStatus(apt.id, "Cancelled")
    })}
    className="px-3.5 py-2 rounded-full border border-[#F3CCD0] bg-white/80 text-xs font-semibold text-[#C94C5C] hover:bg-[#FDF2F3] transition-colors"
  >
                      Cancel
                    </button>
                  </>}
              </div>
            </div>)}
        </div>}

      {rescheduleTarget && <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-[#292344]/35 backdrop-blur-sm p-4">
          <div className="glass-modal rounded-2xl max-w-md w-full max-h-[calc(100dvh-2rem)] overflow-y-auto p-5 sm:p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#292344]">
              Reschedule {rescheduleTarget.id}
            </h3>
            <div>
              <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">New Date</label>
              <input
    type="date"
    min="2026-12-22"
    value={newDate}
    onChange={(e) => {
      setNewDate(e.target.value);
      setNewSlot("");
    }}
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            </div>
            <div>
              <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1.5">Available Slots</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {(doctors.find((d) => d.id === rescheduleTarget.doctorId)?.timeSlots || []).map((slot) => {
    const taken = isSlotOccupied(rescheduleTarget.doctorId, newDate, slot, rescheduleTarget.id);
    return <button
      key={slot}
      type="button"
      disabled={taken}
      onClick={() => setNewSlot(slot)}
      className={`py-2 px-2 rounded-xl border text-xs font-mono tabular-nums transition-colors ${taken ? "bg-[#F3F0FA]/60 text-[#9892A6] cursor-not-allowed line-through border-[#E8E3F2]" : newSlot === slot ? "bg-[#6956A5] border-[#6956A5] text-white" : "bg-white/80 border-[#E8E3F2] text-[#292344] hover:border-[#6956A5]"}`}
    >
                      {slot}
                    </button>;
  })}
              </div>
            </div>
            {error && <p className="text-xs text-[#C94C5C]">{error}</p>}
            <div className="flex justify-end gap-2">
              <button
    type="button"
    onClick={() => setRescheduleTarget(null)}
    className="glass-btn px-4 py-2 rounded-full text-sm text-[#292344]"
  >
                Close
              </button>
              <button
    type="button"
    onClick={handleSaveReschedule}
    className="glass-pill-primary px-5 py-2 rounded-full text-sm font-semibold"
  >
                Confirm Reschedule
              </button>
            </div>
          </div>
        </div>}

      <PrintDocumentModal isOpen={!!printApt} onClose={() => setPrintApt(null)} appointment={printApt} />
    </div>;
};
export {
  PatientAppointments
};
