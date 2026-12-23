import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";
import { useHospital } from "../../context/HospitalContext";
import { formatCurrency, getTodayISO } from "../../utils/formatters";
const MONTHLY_REVENUE = [
  { month: "Jul", revenue: 324e3 },
  { month: "Aug", revenue: 368e3 },
  { month: "Sep", revenue: 392e3 },
  { month: "Oct", revenue: 431e3 },
  { month: "Nov", revenue: 465e3 },
  { month: "Dec", revenue: 498e3 }
];
const DEPT_APPOINTMENTS = [
  { dept: "Ear / Otology", visits: 148 },
  { dept: "Nose / Sinus", visits: 132 },
  { dept: "Throat / Voice", visits: 114 },
  { dept: "Pediatric ENT", visits: 96 }
];
const PATIENT_GROWTH = [
  { month: "Jul", patients: 1120 },
  { month: "Aug", patients: 1195 },
  { month: "Sep", patients: 1270 },
  { month: "Oct", patients: 1365 },
  { month: "Nov", patients: 1440 },
  { month: "Dec", patients: 1528 }
];
const TOOLTIP_STYLE = {
  borderRadius: "12px",
  border: "1px solid #E8E3F2",
  boxShadow: "0 8px 24px rgba(105,86,165,0.12)",
  backgroundColor: "rgba(255,255,255,0.94)"
};
const AdminDashboard = () => {
  const { patients, doctors, appointments, invoices } = useHospital();
  const today = getTodayISO();
  const todayCount = appointments.filter((a) => a.date === today).length;
  const totalRevenue = invoices.filter((i) => i.status === "Paid").reduce((sum, i) => sum + i.totalAmount, 0);
  const pendingTotal = invoices.filter((i) => i.status === "Pending").reduce((sum, i) => sum + i.totalAmount, 0);
  return <div className="space-y-6 animate-page-enter">
      <div className="glass-card-strong rounded-2xl p-6">
        <h1 className="font-display text-2xl font-bold text-[#292344]">Hospital Administration Overview</h1>
        <p className="text-sm text-[#77718A] mt-0.5">
          Live demonstration metrics backed by localStorage records plus monthly operational analytics.
        </p>
      </div>

      {
    /* 6 KPI Cards */
  }
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        <div className="glass-card rounded-2xl p-3.5 sm:p-4 min-w-0">
          <p className="text-xs text-[#77718A]">Total Patients</p>
          <p className="font-mono text-xl sm:text-2xl font-bold text-[#292344] mt-1 tabular-nums">{patients.length}</p>
        </div>
        <div className="glass-card rounded-2xl p-3.5 sm:p-4 min-w-0">
          <p className="text-xs text-[#77718A]">Active Doctors</p>
          <p className="font-mono text-xl sm:text-2xl font-bold text-[#292344] mt-1 tabular-nums">
            {doctors.filter((d) => d.active).length}
          </p>
        </div>
        <div className="glass-card rounded-2xl p-3.5 sm:p-4 min-w-0">
          <p className="text-xs text-[#77718A]">Appointments</p>
          <p className="font-mono text-xl sm:text-2xl font-bold text-[#6956A5] mt-1 tabular-nums">{appointments.length}</p>
        </div>
        <div className="glass-card rounded-2xl p-3.5 sm:p-4 min-w-0">
          <p className="text-xs text-[#77718A]">Today&apos;s Visits</p>
          <p className="font-mono text-xl sm:text-2xl font-bold text-[#6956A5] mt-1 tabular-nums">{todayCount}</p>
        </div>
        <div className="glass-card rounded-2xl p-3.5 sm:p-4 min-w-0">
          <p className="text-xs text-[#77718A]">Paid Invoices (Demo)</p>
          <p className="font-mono text-lg sm:text-xl font-bold text-[#23866A] mt-1 tabular-nums break-words">
            {formatCurrency(totalRevenue)}
          </p>
        </div>
        <div className="glass-card rounded-2xl p-3.5 sm:p-4 min-w-0">
          <p className="text-xs text-[#77718A]">Pending Balances</p>
          <p className="font-mono text-lg sm:text-xl font-bold text-[#D69A35] mt-1 tabular-nums break-words">
            {formatCurrency(pendingTotal)}
          </p>
        </div>
      </div>

      {
    /* Charts */
  }
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card-strong rounded-2xl p-4 sm:p-6 min-w-0">
          <h2 className="font-display text-base font-bold text-[#292344] mb-1">
            Monthly Revenue Trend (Mock Clinical Data)
          </h2>
          <p className="text-xs text-[#77718A] mb-4">INR (₹) across outpatient ENT divisions · Hyderabad</p>
          <div className="h-64 rounded-xl bg-gradient-to-br from-white/85 to-[#F3F0FA]/60 border border-[#E8E3F2]/80 p-3">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_REVENUE}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E3F2" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#77718A" }} />
                <YAxis tick={{ fontSize: 12, fill: "#77718A" }} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Area type="monotone" dataKey="revenue" stroke="#6956A5" fill="#A78BFA" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card-strong rounded-2xl p-4 sm:p-6 min-w-0">
          <h2 className="font-display text-base font-bold text-[#292344] mb-1">
            Department Appointment Analytics (Mock Data)
          </h2>
          <p className="text-xs text-[#77718A] mb-4">Quarterly completed visits by ENT specialty</p>
          <div className="h-64 rounded-xl bg-gradient-to-br from-white/85 to-[#F3F0FA]/60 border border-[#E8E3F2]/80 p-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DEPT_APPOINTMENTS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E3F2" />
                <XAxis dataKey="dept" tick={{ fontSize: 11, fill: "#77718A" }} />
                <YAxis tick={{ fontSize: 12, fill: "#77718A" }} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Bar dataKey="visits" fill="#292344" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="glass-card-strong rounded-2xl p-4 sm:p-6 min-w-0">
        <h2 className="font-display text-base font-bold text-[#292344] mb-1">
          Cumulative Patient Growth (Mock Data)
        </h2>
        <p className="text-xs text-[#77718A] mb-4">Registered outpatient volume H2 2026</p>
        <div className="h-56 rounded-xl bg-gradient-to-br from-white/85 to-[#F3F0FA]/60 border border-[#E8E3F2]/80 p-3">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={PATIENT_GROWTH}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E3F2" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#77718A" }} />
              <YAxis tick={{ fontSize: 12, fill: "#77718A" }} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Line
    type="monotone"
    dataKey="patients"
    stroke="#6956A5"
    strokeWidth={2.5}
    dot={{ r: 4, fill: "#6956A5", strokeWidth: 2, stroke: "#FFFFFF" }}
  />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>;
};
export {
  AdminDashboard
};
