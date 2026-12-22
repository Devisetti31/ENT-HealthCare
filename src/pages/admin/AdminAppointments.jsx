import { useState, useMemo } from "react";
import { useHospital } from "../../context/HospitalContext";
import { StatusBadge } from "../../components/common/StatusBadge";
import { formatDate } from "../../utils/formatters";
const AdminAppointments = () => {
  const {
    appointments,
    doctors,
    updateAppointmentStatus,
    reassignAppointmentDoctor,
    requestConfirm
  } = useHospital();
  const [doctorFilter, setDoctorFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [patientQuery, setPatientQuery] = useState("");
  const filtered = useMemo(() => {
    const q = patientQuery.trim().toLowerCase();
    return appointments.filter((a) => {
      if (doctorFilter !== "all" && a.doctorId !== doctorFilter) return false;
      if (statusFilter !== "all" && a.status !== statusFilter) return false;
      if (dateFilter && a.date !== dateFilter) return false;
      if (q && !a.patientName.toLowerCase().includes(q) && !a.id.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [appointments, doctorFilter, statusFilter, dateFilter, patientQuery]);
  return <div className="space-y-6 animate-page-enter">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#292344]">Global Appointment Management</h1>
        <p className="text-sm text-[#77718A] mt-0.5">
          Filter across all specialists, reassign doctors, or update visit statuses.
        </p>
      </div>

      <div className="glass-card-strong rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <input
    type="text"
    value={patientQuery}
    onChange={(e) => setPatientQuery(e.target.value)}
    placeholder="Search patient or booking ID..."
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
        <select
    value={doctorFilter}
    onChange={(e) => setDoctorFilter(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-white/90 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
          <option value="all">All Doctors</option>
          {doctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
        <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-white/90 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
          <option value="all">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Checked-In">Checked-In</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
        <input
    type="date"
    value={dateFilter}
    onChange={(e) => setDateFilter(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
      </div>

      <div className="bg-white border border-[#E8E3F2] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(105,86,165,0.06)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F3F0FA] border-b border-[#E8E3F2] text-xs text-[#77718A]">
              <tr>
                <th className="py-3.5 px-4 font-medium">ID</th>
                <th className="py-3.5 px-4 font-medium">Patient</th>
                <th className="py-3.5 px-4 font-medium">Assigned Doctor</th>
                <th className="py-3.5 px-4 font-medium">Date &amp; Slot</th>
                <th className="py-3.5 px-4 font-medium">Status</th>
                <th className="py-3.5 px-4 font-medium text-right">Update Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E3F2]">
              {filtered.map((apt) => <tr key={apt.id} className="hover:bg-[#FAF9FF] transition-colors">
                  <td className="py-3.5 px-4 font-mono text-xs font-semibold text-[#6956A5]">{apt.id}</td>
                  <td className="py-3.5 px-4 font-medium text-[#292344]">{apt.patientName}</td>
                  <td className="py-3.5 px-4">
                    <select
    value={apt.doctorId}
    onChange={(e) => reassignAppointmentDoctor(apt.id, e.target.value)}
    className="px-2.5 py-1.5 rounded-lg border border-[#E8E3F2] text-xs bg-[#FAF9FF] text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white"
  >
                      {doctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                    </select>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#77718A] tabular-nums">{formatDate(apt.date)} · {apt.timeSlot}</td>
                  <td className="py-3.5 px-4"><StatusBadge status={apt.status} /></td>
                  <td className="py-3.5 px-4 text-right space-x-2">
                    <select
    value={apt.status}
    onChange={(e) => {
      const next = e.target.value;
      if (next === "Cancelled") {
        requestConfirm({
          title: "Cancel Appointment",
          message: `Cancel appointment ${apt.id}?`,
          confirmLabel: "Cancel Appointment",
          destructive: true,
          onConfirm: () => updateAppointmentStatus(apt.id, "Cancelled")
        });
      } else {
        updateAppointmentStatus(apt.id, next);
      }
    }}
    className="px-2.5 py-1.5 rounded-lg border border-[#E8E3F2] text-xs bg-[#FAF9FF] text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white"
  >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Checked-In">Checked-In</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>;
};
export {
  AdminAppointments
};
