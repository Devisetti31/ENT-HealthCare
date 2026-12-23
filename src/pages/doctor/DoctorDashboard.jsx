import { Link } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { useHospital } from "../../context/HospitalContext";
import { StatusBadge } from "../../components/common/StatusBadge";
import { formatDate, getTodayISO } from "../../utils/formatters";
const DoctorDashboard = () => {
  const { currentUser, doctors, appointments, patients } = useHospital();
  const doctor = doctors.find((d) => d.id === currentUser?.linkedId) || doctors[0];
  const today = getTodayISO();
  const myApts = appointments.filter((a) => a.doctorId === doctor.id);
  const todayApts = myApts.filter((a) => a.date === today);
  const upcoming = myApts.filter((a) => a.status === "Confirmed" || a.status === "Pending" || a.status === "Checked-In");
  const completed = myApts.filter((a) => a.status === "Completed");
  const chartData = [
    { day: "Mon", visits: 6 },
    { day: "Tue", visits: 8 },
    { day: "Wed", visits: 7 },
    { day: "Thu", visits: 5 },
    { day: "Fri", visits: 9 },
    { day: "Sat", visits: 4 }
  ];
  return <div className="space-y-6 animate-page-enter">
      <div className="glass-card-strong rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#6956A5]">{doctor.specialization}</p>
          <h1 className="font-display text-2xl font-bold text-[#292344]">{doctor.name}</h1>
          <p className="text-xs text-[#77718A]">
            {doctor.location} · Hours: {doctor.consultationHours}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
    to="/doctor/appointments"
    className="glass-pill-primary inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap min-h-[40px]"
  >
            Manage Appointments
          </Link>
          <Link
    to="/doctor/schedule"
    className="glass-btn inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold text-[#292344] whitespace-nowrap min-h-[40px]"
  >
            Edit Schedule
          </Link>
        </div>
      </div>

      {
    /* KPI Cards */
  }
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-[#77718A]">Total Assigned Visits</p>
          <p className="font-mono text-2xl font-bold text-[#292344] mt-1 tabular-nums">{myApts.length}</p>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-[#77718A]">Today&apos;s Appointments</p>
          <p className="font-mono text-2xl font-bold text-[#6956A5] mt-1 tabular-nums">{todayApts.length}</p>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-[#77718A]">Upcoming / Active</p>
          <p className="font-mono text-2xl font-bold text-[#292344] mt-1 tabular-nums">{upcoming.length}</p>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-[#77718A]">Completed Consultations</p>
          <p className="font-mono text-2xl font-bold text-[#23866A] mt-1 tabular-nums">{completed.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 min-w-0 glass-card-strong rounded-2xl p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold text-[#292344] mb-1">
            Weekly Consultation Volume (Demo)
          </h2>
          <p className="text-xs text-[#77718A] mb-4">
            Unique clinic patients on record: {patients.length}
          </p>
          <div className="h-64 rounded-xl bg-gradient-to-br from-white/85 to-[#F3F0FA]/60 border border-[#E8E3F2]/80 p-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E3F2" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#77718A" }} />
                <YAxis tick={{ fontSize: 12, fill: "#77718A" }} />
                <Tooltip
    contentStyle={{
      borderRadius: "12px",
      border: "1px solid #E8E3F2",
      boxShadow: "0 8px 24px rgba(105,86,165,0.12)",
      backgroundColor: "rgba(255,255,255,0.92)"
    }}
  />
                <Bar dataKey="visits" fill="#6956A5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0 glass-card rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-[#292344]">Recent Activity</h2>
            <Link to="/doctor/appointments" className="text-xs font-semibold text-[#6956A5] hover:underline whitespace-nowrap shrink-0">
              View All
            </Link>
          </div>
          <div className="divide-y divide-[#E8E3F2]/80 bg-white/75 rounded-xl border border-[#E8E3F2]/80 px-4">
            {myApts.slice(0, 5).map((apt) => <div key={apt.id} className="py-3 flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#292344]">{apt.patientName}</p>
                  <p className="text-xs text-[#77718A] tabular-nums">
                    {formatDate(apt.date)} · {apt.timeSlot}
                  </p>
                </div>
                <StatusBadge status={apt.status} />
              </div>)}
          </div>
        </div>
      </div>
    </div>;
};
export {
  DoctorDashboard
};
