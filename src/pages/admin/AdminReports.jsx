import { useState } from "react";
import { Download } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { exportToCsv, formatCurrency } from "../../utils/formatters";
const AdminReports = () => {
  const { appointments, doctors, patients, invoices, departments, showToast } = useHospital();
  const [period, setPeriod] = useState("monthly");
  const doctorPerformance = doctors.map((doc) => {
    const docApts = appointments.filter((a) => a.doctorId === doc.id);
    const completed = docApts.filter((a) => a.status === "Completed").length;
    const revenue = docApts.filter((a) => a.status !== "Cancelled").reduce((sum, a) => sum + a.fee, 0);
    return {
      id: doc.id,
      name: doc.name,
      total: docApts.length,
      completed,
      revenue
    };
  });
  const deptBreakdown = departments.map((dept) => {
    const count = appointments.filter((a) => a.departmentId === dept.id).length;
    return { name: dept.name, count };
  });
  const handleExportAppointments = () => {
    exportToCsv(
      `aurelia_appointments_${period}.csv`,
      ["Appointment ID", "Patient", "Doctor", "Department", "Date", "Slot", "Type", "Status", "Fee"],
      appointments.map((a) => [
        a.id,
        a.patientName,
        a.doctorName,
        a.departmentName,
        a.date,
        a.timeSlot,
        a.consultationType,
        a.status,
        a.fee
      ])
    );
    showToast("Exported appointments CSV report.", "success");
  };
  const handleExportRevenue = () => {
    exportToCsv(
      `aurelia_revenue_${period}.csv`,
      ["Invoice ID", "Patient", "Doctor", "Date", "Status", "Total Amount"],
      invoices.map((i) => [i.id, i.patientName, i.doctorName, i.date, i.status, i.totalAmount])
    );
    showToast("Exported simulated revenue CSV report.", "success");
  };
  return <div className="space-y-6 animate-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#292344]">Reports &amp; CSV Export</h1>
          <p className="text-sm text-[#77718A] mt-0.5">
            Review daily, weekly, and monthly mock hospital reports and export CSV spreadsheets.
          </p>
        </div>

        <div className="glass-card-strong flex items-center gap-1 p-1 rounded-full">
          {["daily", "weekly", "monthly"].map((p) => <button
    key={p}
    type="button"
    onClick={() => setPeriod(p)}
    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-colors ${period === p ? "bg-[#6956A5] text-white shadow-xs" : "text-[#292344] hover:bg-[#F3F0FA]"}`}
  >
              {p}
            </button>)}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
    type="button"
    onClick={handleExportAppointments}
    className="glass-pill-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold w-full sm:w-auto"
  >
          <Download className="h-4 w-4 shrink-0" />
          <span>Export Appointments CSV ({period})</span>
        </button>
        <button
    type="button"
    onClick={handleExportRevenue}
    className="glass-btn inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-[#292344] w-full sm:w-auto"
  >
          <Download className="h-4 w-4 text-[#6956A5] shrink-0" />
          <span>Export Revenue CSV</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="min-w-0 bg-white border border-[#E8E3F2] rounded-2xl p-5 sm:p-6 space-y-4 shadow-[0_8px_32px_rgba(105,86,165,0.06)]">
          <h2 className="font-display text-lg font-bold text-[#292344]">Doctor Performance Overview</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[380px] text-left text-sm">
              <thead className="border-b border-[#E8E3F2] text-xs text-[#77718A]">
                <tr>
                  <th className="py-2.5 pr-3 font-medium">Specialist</th>
                  <th className="py-2.5 px-2 font-medium text-right">Bookings</th>
                  <th className="py-2.5 px-2 font-medium text-right">Completed</th>
                  <th className="py-2.5 pl-2 font-medium text-right">Projected Fees</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E3F2]">
                {doctorPerformance.map((row) => <tr key={row.id} className="hover:bg-[#FAF9FF] transition-colors">
                    <td className="py-2.5 pr-3 font-medium text-[#292344]">{row.name}</td>
                    <td className="py-2.5 px-2 text-right font-mono text-[#77718A] tabular-nums">{row.total}</td>
                    <td className="py-2.5 px-2 text-right font-mono text-[#77718A] tabular-nums">{row.completed}</td>
                    <td className="py-2.5 pl-2 text-right font-mono font-semibold text-[#292344] tabular-nums">
                      {formatCurrency(row.revenue)}
                    </td>
                  </tr>)}
              </tbody>
            </table>
          </div>
        </div>

        <div className="min-w-0 glass-card rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#292344]">Department Breakdown &amp; Registrations</h2>
          <div className="space-y-3">
            {deptBreakdown.map((item) => <div key={item.name} className="flex items-center justify-between text-sm py-2.5 border-b border-[#E8E3F2]/80">
                <span className="text-[#77718A]">{item.name}</span>
                <span className="font-mono font-semibold text-[#292344] tabular-nums">{item.count} visits</span>
              </div>)}
            <div className="flex items-center justify-between text-sm pt-2">
              <span className="font-semibold text-[#292344]">Registered Demo Patients</span>
              <span className="font-mono font-bold text-[#6956A5] tabular-nums">{patients.length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export {
  AdminReports
};
