import { Link } from "react-router-dom";
import { Calendar, FileText, CreditCard, Bell, User } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { StatusBadge } from "../../components/common/StatusBadge";
import { DemoNoticeBanner } from "../../components/common/DemoNoticeBanner";
import { formatCurrency, formatDate } from "../../utils/formatters";
const PatientDashboard = () => {
  const { currentUser, patients, appointments, invoices, notifications } = useHospital();
  const patient = patients.find((p) => p.id === currentUser?.linkedId);
  const myAppointments = appointments.filter((a) => a.patientId === currentUser?.linkedId);
  const upcoming = myAppointments.filter(
    (a) => a.status === "Confirmed" || a.status === "Pending" || a.status === "Checked-In"
  );
  const previous = myAppointments.filter((a) => a.status === "Completed");
  const myPendingInvoices = invoices.filter(
    (i) => i.patientId === currentUser?.linkedId && i.status === "Pending"
  );
  const pendingTotal = myPendingInvoices.reduce((acc, i) => acc + i.totalAmount, 0);
  const myNotifs = notifications.filter((n) => n.userId === currentUser?.linkedId || n.userId === "all").slice(0, 4);
  return <div className="space-y-6 animate-page-enter">
      <DemoNoticeBanner message="Patient Portal Demonstration: Appointment records, uploaded documents, sample prescriptions, and simulated invoices persist locally in your browser via localStorage." />

      {
    /* Welcome & Profile Summary */
  }
      <div className="glass-card-strong rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          {patient?.avatar ? <img
    src={patient.avatar}
    alt={patient.name}
    className="h-14 w-14 rounded-2xl object-cover object-top shrink-0 border border-white/90 shadow-xs"
  /> : <div className="h-14 w-14 rounded-2xl bg-[#EDE9FE]/85 border border-white/90 flex items-center justify-center text-[#6956A5] shrink-0 shadow-xs">
              <User className="h-6 w-6" />
            </div>}
          <div className="min-w-0">
            <h1 className="font-display text-xl sm:text-2xl font-bold text-[#292344] break-words">
              Welcome back, {patient?.name || currentUser?.name}
            </h1>
            <p className="text-xs text-[#77718A] font-mono break-words">
              Patient ID: {patient?.id || currentUser?.linkedId} · Blood Group: {patient?.bloodGroup || "O+"} · {patient?.phone}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <Link
    to="/book-appointment"
    className="glass-pill-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap min-h-[40px]"
  >
            <Calendar className="h-3.5 w-3.5" />
            <span>Book New Visit</span>
          </Link>
          <Link
    to="/patient/profile"
    className="glass-btn inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold text-[#292344] whitespace-nowrap min-h-[40px]"
  >
            Edit Profile
          </Link>
        </div>
      </div>

      {
    /* KPI Strip */
  }
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-[#77718A]">Upcoming Visits</p>
          <p className="font-mono text-2xl font-bold text-[#292344] mt-1 tabular-nums">{upcoming.length}</p>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-[#77718A]">Completed Consultations</p>
          <p className="font-mono text-2xl font-bold text-[#292344] mt-1 tabular-nums">{previous.length}</p>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-[#77718A]">Pending Simulated Balance</p>
          <p className="font-mono text-2xl font-bold text-[#D69A35] mt-1 tabular-nums">
            {formatCurrency(pendingTotal)}
          </p>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-[#77718A]">Unread Alerts</p>
          <p className="font-mono text-2xl font-bold text-[#6956A5] mt-1 tabular-nums">
            {myNotifs.filter((n) => !n.read).length}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {
    /* Upcoming & Previous Appointments */
  }
        <div className="lg:col-span-7 glass-card-strong rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#292344]">Upcoming &amp; Recent Appointments</h2>
            <Link to="/patient/appointments" className="text-xs font-semibold text-[#6956A5] hover:underline whitespace-nowrap shrink-0">
              Manage All
            </Link>
          </div>

          {myAppointments.length === 0 ? <p className="text-sm text-[#77718A]">No appointments on record yet.</p> : <div className="divide-y divide-[#E8E3F2]/80 bg-white/75 rounded-xl border border-[#E8E3F2]/80 px-4">
              {myAppointments.slice(0, 4).map((apt) => <div key={apt.id} className="py-3.5 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-[#292344]">{apt.doctorName}</p>
                    <p className="text-xs text-[#77718A]">
                      {apt.departmentName} · {formatDate(apt.date)} at {apt.timeSlot}
                    </p>
                  </div>
                  <StatusBadge status={apt.status} />
                </div>)}
            </div>}
        </div>

        {
    /* Notifications & Quick Actions */
  }
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#292344]">Recent Notifications</h2>
              <Link to="/patient/notifications" className="text-xs font-semibold text-[#6956A5] hover:underline whitespace-nowrap shrink-0">
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {myNotifs.map((n) => <div key={n.id} className="text-xs border-b border-[#E8E3F2]/80 last:border-b-0 pb-2.5 last:pb-0">
                  <p className="font-semibold text-[#292344]">{n.title}</p>
                  <p className="text-[#77718A] mt-0.5">{n.message}</p>
                </div>)}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-3">
            <h2 className="font-display text-base font-bold text-[#292344]">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-2.5 text-xs font-medium">
              <Link to="/patient/records" className="glass-card-interactive flex items-center gap-2 p-3 rounded-xl text-[#292344]">
                <FileText className="h-4 w-4 text-[#6956A5] shrink-0" />
                <span>Upload Report</span>
              </Link>
              <Link to="/patient/billing" className="glass-card-interactive flex items-center gap-2 p-3 rounded-xl text-[#292344]">
                <CreditCard className="h-4 w-4 text-[#6956A5] shrink-0" />
                <span>Pay Invoices</span>
              </Link>
              <Link to="/patient/prescriptions" className="glass-card-interactive flex items-center gap-2 p-3 rounded-xl text-[#292344]">
                <FileText className="h-4 w-4 text-[#6956A5] shrink-0" />
                <span>Sample Rx</span>
              </Link>
              <Link to="/patient/notifications" className="glass-card-interactive flex items-center gap-2 p-3 rounded-xl text-[#292344]">
                <Bell className="h-4 w-4 text-[#6956A5] shrink-0" />
                <span>Alerts</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export {
  PatientDashboard
};
