import { useState } from "react";
import { Plus } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { StatusBadge } from "../../components/common/StatusBadge";
import { formatDate } from "../../utils/formatters";
const ReceptionistAppointments = () => {
  const {
    patients,
    doctors,
    appointments,
    isSlotOccupied,
    createAppointment,
    updateAppointmentStatus,
    requestConfirm,
    showToast
  } = useHospital();
  const [showCreate, setShowCreate] = useState(false);
  const [patientId, setPatientId] = useState(patients[0]?.id || "");
  const [doctorId, setDoctorId] = useState(doctors[0]?.id || "");
  const [date, setDate] = useState("2026-12-23");
  const [timeSlot, setTimeSlot] = useState("");
  const [visitType, setVisitType] = useState("In-person consultation");
  const selectedDoc = doctors.find((d) => d.id === doctorId);
  const handleBook = (e) => {
    e.preventDefault();
    const patient = patients.find((p) => p.id === patientId);
    if (!patient || !selectedDoc || !timeSlot) {
      showToast("Select patient, specialist, and an open time slot.", "error");
      return;
    }
    const res = createAppointment({
      patientId: patient.id,
      patientName: patient.name,
      patientPhone: patient.phone,
      patientEmail: patient.email,
      doctorId: selectedDoc.id,
      departmentId: selectedDoc.departmentId,
      date,
      timeSlot,
      consultationType: visitType
    });
    if (res.ok) {
      setShowCreate(false);
      setTimeSlot("");
    } else {
      showToast(res.error || "Slot conflict.", "error");
    }
  };
  return <div className="space-y-6 animate-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#292344]">Appointment Desk</h1>
          <p className="text-sm text-[#77718A]">
            Book desk appointments, assign specialists, check in arriving patients, or cancel visits.
          </p>
        </div>
        <button
    type="button"
    onClick={() => setShowCreate((prev) => !prev)}
    className="glass-pill-primary inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap shrink-0"
  >
          <Plus className="h-4 w-4" />
          <span>Book Front-Desk Visit</span>
        </button>
      </div>

      {showCreate && <form onSubmit={handleBook} className="glass-card-strong rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-base font-bold text-[#292344]">Schedule Desk Appointment</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <select
    value={patientId}
    onChange={(e) => setPatientId(e.target.value)}
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] text-sm bg-white/90 text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
              {patients.map((p) => <option key={p.id} value={p.id}>
                  {p.name} ({p.id})
                </option>)}
            </select>
            <select
    value={doctorId}
    onChange={(e) => {
      setDoctorId(e.target.value);
      setTimeSlot("");
    }}
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] text-sm bg-white/90 text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
              {doctors.filter((d) => d.active).map((d) => <option key={d.id} value={d.id}>
                  {d.name}
                </option>)}
            </select>
            <input
    type="date"
    min="2026-12-22"
    value={date}
    onChange={(e) => {
      setDate(e.target.value);
      setTimeSlot("");
    }}
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <select
    value={visitType}
    onChange={(e) => setVisitType(e.target.value)}
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] text-sm bg-white/90 text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
              <option value="In-person consultation">In-person consultation</option>
              <option value="Video consultation">Video consultation</option>
              <option value="Follow-up consultation">Follow-up consultation</option>
            </select>
          </div>

          <div>
            <p className="text-xs font-medium text-[#292344] mb-2">Open Slots for {selectedDoc?.name}</p>
            <div className="flex flex-wrap gap-2">
              {(selectedDoc?.timeSlots || []).map((slot) => {
    const taken = isSlotOccupied(selectedDoc.id, date, slot);
    return <button
      key={slot}
      type="button"
      disabled={taken}
      onClick={() => setTimeSlot(slot)}
      className={`px-3.5 py-1.5 rounded-xl border text-xs font-mono tabular-nums transition-colors ${taken ? "bg-[#F3F0FA]/60 text-[#9892A6] cursor-not-allowed line-through border-[#E8E3F2]" : timeSlot === slot ? "bg-[#6956A5] border-[#6956A5] text-white" : "bg-white/80 border-[#E8E3F2] text-[#292344] hover:border-[#6956A5]"}`}
    >
                    {slot}
                  </button>;
  })}
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowCreate(false)} className="glass-btn px-4 py-2 rounded-full text-sm text-[#292344]">
              Cancel
            </button>
            <button type="submit" className="glass-pill-primary px-5 py-2 rounded-full text-sm font-semibold">
              Confirm Booking
            </button>
          </div>
        </form>}

      <div className="bg-white border border-[#E8E3F2] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(105,86,165,0.06)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F3F0FA] border-b border-[#E8E3F2] text-xs text-[#77718A]">
              <tr>
                <th className="py-3 px-4 font-medium">ID</th>
                <th className="py-3 px-4 font-medium">Patient</th>
                <th className="py-3 px-4 font-medium">Doctor</th>
                <th className="py-3 px-4 font-medium">Date &amp; Slot</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium text-right">Desk Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E3F2]">
              {appointments.map((apt) => <tr key={apt.id} className="hover:bg-[#FAF9FF] transition-colors">
                  <td className="py-3 px-4 font-mono text-xs font-semibold text-[#6956A5]">{apt.id}</td>
                  <td className="py-3 px-4 text-[#292344]">{apt.patientName}</td>
                  <td className="py-3 px-4 text-[#77718A]">{apt.doctorName}</td>
                  <td className="py-3 px-4 text-xs tabular-nums text-[#77718A]">
                    {formatDate(apt.date)} · {apt.timeSlot}
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={apt.status} />
                  </td>
                  <td className="py-3 px-4 text-right space-x-2.5 whitespace-nowrap">
                    {apt.status === "Pending" && <button
    type="button"
    onClick={() => updateAppointmentStatus(apt.id, "Confirmed")}
    className="text-xs font-semibold text-[#6956A5] hover:underline"
  >
                        Confirm
                      </button>}
                    {apt.status === "Confirmed" && <button
    type="button"
    onClick={() => updateAppointmentStatus(apt.id, "Checked-In")}
    className="text-xs font-semibold text-[#292344] hover:underline"
  >
                        Check In
                      </button>}
                    {apt.status !== "Cancelled" && apt.status !== "Completed" && <button
    type="button"
    onClick={() => requestConfirm({
      title: "Cancel Appointment",
      message: `Cancel booking ${apt.id} for ${apt.patientName}?`,
      confirmLabel: "Cancel",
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
      </div>
    </div>;
};
export {
  ReceptionistAppointments
};
