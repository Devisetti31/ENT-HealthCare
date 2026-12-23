import { useState, useMemo } from "react";
import { useHospital } from "../../context/HospitalContext";
import { StatusBadge } from "../../components/common/StatusBadge";
import { EmptyState } from "../../components/common/EmptyState";
import { formatDate, getTodayISO } from "../../utils/formatters";
const DoctorAppointments = () => {
  const { currentUser, doctors, appointments, updateAppointmentStatus, requestConfirm } = useHospital();
  const doctor = doctors.find((d) => d.id === currentUser?.linkedId) || doctors[0];
  const today = getTodayISO();
  const [viewMode, setViewMode] = useState("all");
  const [statusFilter, setStatusFilter] = useState("All");
  const [detailApt, setDetailApt] = useState(null);
  const filtered = useMemo(() => {
    return appointments.filter((a) => {
      if (a.doctorId !== doctor.id) return false;
      if (viewMode === "daily" && a.date !== today) return false;
      if (viewMode === "weekly") {
        const diff = Math.abs(new Date(a.date).getTime() - new Date(today).getTime()) / (1e3 * 60 * 60 * 24);
        if (diff > 7) return false;
      }
      if (statusFilter !== "All" && a.status !== statusFilter) return false;
      return true;
    });
  }, [appointments, doctor.id, viewMode, statusFilter, today]);
  return <div className="space-y-6 animate-page-enter">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#292344]">Appointment Management</h1>
        <p className="text-sm text-[#77718A]">
          Review daily or weekly consultations, inspect patient notes, and update visit status.
        </p>
      </div>

      <div className="glass-card-strong rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F3F0FA]/80 rounded-xl border border-[#E8E3F2]">
          {[
    { key: "daily", label: "Today" },
    { key: "weekly", label: "This Week" },
    { key: "all", label: "All Scheduled" }
  ].map((opt) => <button
    key={opt.key}
    type="button"
    onClick={() => setViewMode(opt.key)}
    className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors ${viewMode === opt.key ? "bg-[#6956A5] text-white shadow-xs" : "text-[#292344] hover:text-[#6956A5]"}`}
  >
              {opt.label}
            </button>)}
        </div>

        <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] text-sm bg-white/90 text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Checked-In">Checked-In</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {filtered.length === 0 ? <EmptyState
    title="No appointments in this view"
    description="Try switching to 'All Scheduled' or clearing the status filter."
    actionLabel="View All"
    onAction={() => {
      setViewMode("all");
      setStatusFilter("All");
    }}
  /> : <div className="bg-white border border-[#E8E3F2] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(105,86,165,0.06)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F3F0FA] border-b border-[#E8E3F2] text-xs text-[#77718A]">
                <tr>
                  <th className="py-3 px-4 font-medium">ID</th>
                  <th className="py-3 px-4 font-medium">Patient</th>
                  <th className="py-3 px-4 font-medium">Schedule</th>
                  <th className="py-3 px-4 font-medium">Type</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E3F2]">
                {filtered.map((apt) => <tr key={apt.id} className="hover:bg-[#FAF9FF] transition-colors">
                    <td className="py-3 px-4 font-mono text-xs font-semibold text-[#6956A5]">{apt.id}</td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-[#292344]">{apt.patientName}</p>
                      <p className="text-xs text-[#77718A]">{apt.patientPhone}</p>
                    </td>
                    <td className="py-3 px-4 text-xs tabular-nums text-[#77718A]">
                      {formatDate(apt.date)} · {apt.timeSlot}
                    </td>
                    <td className="py-3 px-4 text-xs text-[#77718A]">{apt.consultationType}</td>
                    <td className="py-3 px-4">
                      <StatusBadge status={apt.status} />
                    </td>
                    <td className="py-3 px-4 text-right space-x-2.5 whitespace-nowrap">
                      <button
    type="button"
    onClick={() => setDetailApt(apt)}
    className="text-xs font-semibold text-[#292344] hover:underline"
  >
                        Details
                      </button>
                      {apt.status === "Pending" && <button
    type="button"
    onClick={() => updateAppointmentStatus(apt.id, "Confirmed")}
    className="text-xs font-semibold text-[#6956A5] hover:underline"
  >
                          Confirm
                        </button>}
                      {(apt.status === "Confirmed" || apt.status === "Checked-In") && <button
    type="button"
    onClick={() => updateAppointmentStatus(apt.id, "Completed")}
    className="text-xs font-semibold text-[#23866A] hover:underline"
  >
                          Complete
                        </button>}
                      {apt.status !== "Cancelled" && apt.status !== "Completed" && <button
    type="button"
    onClick={() => requestConfirm({
      title: "Cancel Consultation",
      message: `Cancel appointment ${apt.id} for ${apt.patientName}?`,
      confirmLabel: "Cancel Appointment",
      destructive: true,
      onConfirm: () => updateAppointmentStatus(apt.id, "Cancelled")
    })}
    className="text-xs font-semibold text-[#C94C5C] hover:underline"
  >
                          Cancel
                        </button>}
                    </td>
                  </tr>)}
              </tbody>
            </table>
          </div>
        </div>}

      {detailApt && <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-[#292344]/35 backdrop-blur-sm p-4">
          <div className="glass-modal rounded-2xl max-w-md w-full max-h-[calc(100dvh-2rem)] overflow-y-auto p-5 sm:p-6 space-y-3 text-sm break-words">
            <h3 className="font-display text-lg font-bold text-[#292344]">
              Visit Details — {detailApt.id}
            </h3>
            <p className="text-[#292344]"><strong>Patient:</strong> {detailApt.patientName} ({detailApt.patientId})</p>
            <p className="text-[#292344]"><strong>Contact:</strong> {detailApt.patientPhone} · {detailApt.patientEmail}</p>
            <p className="text-[#292344]"><strong>Schedule:</strong> {formatDate(detailApt.date)} at {detailApt.timeSlot}</p>
            <p className="text-[#292344]"><strong>Service Interest:</strong> {detailApt.serviceName || detailApt.departmentName}</p>
            <p className="text-[#77718A]"><strong className="text-[#292344]">Patient Notes:</strong> {detailApt.notes || "None provided."}</p>
            <div className="pt-3 flex justify-end">
              <button
    type="button"
    onClick={() => setDetailApt(null)}
    className="glass-pill-primary px-5 py-2 rounded-full text-sm font-semibold"
  >
                Close
              </button>
            </div>
          </div>
        </div>}
    </div>;
};
export {
  DoctorAppointments
};
