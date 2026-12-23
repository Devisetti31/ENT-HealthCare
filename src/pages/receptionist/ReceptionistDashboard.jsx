import { Link } from "react-router-dom";
import { useHospital } from "../../context/HospitalContext";
import { StatusBadge } from "../../components/common/StatusBadge";
import { formatCurrency, formatDate, getTodayISO } from "../../utils/formatters";
const ReceptionistDashboard = () => {
  const { appointments, invoices, updateAppointmentStatus } = useHospital();
  const today = getTodayISO();
  const todayApts = appointments.filter((a) => a.date === today);
  const newBookings = appointments.filter((a) => a.status === "Pending" || a.createdAt === today);
  const waiting = appointments.filter((a) => a.status === "Checked-In");
  const completed = appointments.filter((a) => a.status === "Completed");
  const pendingInvoices = invoices.filter((i) => i.status === "Pending");
  const pendingTotal = pendingInvoices.reduce((sum, i) => sum + i.totalAmount, 0);
  return <div className="space-y-6 animate-page-enter">
      <div className="glass-card-strong rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#292344]">Receptionist Front Desk</h1>
          <p className="text-sm text-[#77718A]">
            Today&apos;s clinic queue, arrival check-ins, walk-in scheduling, and billing desk.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
    to="/receptionist/appointments"
    className="glass-pill-primary inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap min-h-[40px]"
  >
            New Appointment
          </Link>
          <Link
    to="/receptionist/patients"
    className="glass-btn inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold text-[#292344] whitespace-nowrap min-h-[40px]"
  >
            Register Patient
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        <div className="glass-card rounded-2xl p-4 sm:p-5">
          <p className="text-xs text-[#77718A]">Today&apos;s Visits</p>
          <p className="font-mono text-2xl font-bold text-[#292344] mt-1 tabular-nums">{todayApts.length}</p>
        </div>
        <div className="glass-card rounded-2xl p-4 sm:p-5">
          <p className="text-xs text-[#77718A]">New Bookings</p>
          <p className="font-mono text-2xl font-bold text-[#6956A5] mt-1 tabular-nums">{newBookings.length}</p>
        </div>
        <div className="glass-card rounded-2xl p-4 sm:p-5">
          <p className="text-xs text-[#77718A]">Waiting Patients</p>
          <p className="font-mono text-2xl font-bold text-[#D69A35] mt-1 tabular-nums">{waiting.length}</p>
        </div>
        <div className="glass-card rounded-2xl p-4 sm:p-5">
          <p className="text-xs text-[#77718A]">Completed Visits</p>
          <p className="font-mono text-2xl font-bold text-[#23866A] mt-1 tabular-nums">{completed.length}</p>
        </div>
        <div className="glass-card rounded-2xl p-4 sm:p-5 col-span-2 lg:col-span-1">
          <p className="text-xs text-[#77718A]">Pending Balances</p>
          <p className="font-mono text-2xl font-bold text-[#D69A35] mt-1 tabular-nums">
            {formatCurrency(pendingTotal)}
          </p>
        </div>
      </div>

      <div className="bg-white border border-[#E8E3F2] rounded-2xl p-6 space-y-4 shadow-[0_8px_32px_rgba(105,86,165,0.06)]">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-[#292344]">Today&apos;s Clinic Queue</h2>
          <Link to="/receptionist/appointments" className="text-xs font-semibold text-[#6956A5] hover:underline whitespace-nowrap shrink-0">
            Full Appointment Desk
          </Link>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E8E3F2]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F3F0FA] border-b border-[#E8E3F2] text-xs text-[#77718A]">
              <tr>
                <th className="py-3 px-4 font-medium">ID</th>
                <th className="py-3 px-4 font-medium">Patient</th>
                <th className="py-3 px-4 font-medium">Doctor</th>
                <th className="py-3 px-4 font-medium">Time</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium text-right">Quick Desk Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E3F2]">
              {appointments.slice(0, 6).map((apt) => <tr key={apt.id} className="hover:bg-[#FAF9FF] transition-colors">
                  <td className="py-3 px-4 font-mono text-xs font-semibold text-[#6956A5]">{apt.id}</td>
                  <td className="py-3 px-4 font-medium text-[#292344]">{apt.patientName}</td>
                  <td className="py-3 px-4 text-[#77718A]">{apt.doctorName}</td>
                  <td className="py-3 px-4 text-xs tabular-nums text-[#77718A]">
                    {formatDate(apt.date)} · {apt.timeSlot}
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={apt.status} />
                  </td>
                  <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                    {apt.status === "Confirmed" && <button
    type="button"
    onClick={() => updateAppointmentStatus(apt.id, "Checked-In")}
    className="glass-pill-primary px-3 py-1.5 rounded-full text-xs font-semibold"
  >
                        Check In Arrival
                      </button>}
                    {apt.status === "Pending" && <button
    type="button"
    onClick={() => updateAppointmentStatus(apt.id, "Confirmed")}
    className="glass-btn px-3 py-1.5 rounded-full text-xs font-semibold text-[#292344]"
  >
                        Confirm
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
  ReceptionistDashboard
};
