import { useState, useEffect } from "react";
import { Link, NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  User,
  FileText,
  Pill,
  CreditCard,
  Bell,
  Clock,
  Users,
  Stethoscope,
  Building2,
  BriefcaseMedical,
  UserCog,
  FileSpreadsheet,
  Globe,
  Settings,
  LogOut,
  Menu,
  X,
  ArrowLeft
} from "lucide-react";
import { useHospital } from "../context/HospitalContext";
import { BrandLogo } from "../components/common/BrandLogo";
const ROLE_NAV = {
  patient: [
    { to: "/patient", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" />, end: true },
    { to: "/patient/appointments", label: "My Appointments", icon: <CalendarDays className="h-4 w-4" /> },
    { to: "/patient/profile", label: "Profile", icon: <User className="h-4 w-4" /> },
    { to: "/patient/records", label: "Medical Records", icon: <FileText className="h-4 w-4" /> },
    { to: "/patient/prescriptions", label: "Prescriptions", icon: <Pill className="h-4 w-4" /> },
    { to: "/patient/billing", label: "Billing & Payments", icon: <CreditCard className="h-4 w-4" /> },
    { to: "/patient/notifications", label: "Notifications", icon: <Bell className="h-4 w-4" /> }
  ],
  doctor: [
    { to: "/doctor", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" />, end: true },
    { to: "/doctor/appointments", label: "Appointments", icon: <CalendarDays className="h-4 w-4" /> },
    { to: "/doctor/schedule", label: "Schedule & Slots", icon: <Clock className="h-4 w-4" /> },
    { to: "/doctor/patients", label: "Patients", icon: <Users className="h-4 w-4" /> },
    { to: "/doctor/prescriptions", label: "Prescriptions", icon: <Pill className="h-4 w-4" /> }
  ],
  receptionist: [
    { to: "/receptionist", label: "Desk Overview", icon: <LayoutDashboard className="h-4 w-4" />, end: true },
    { to: "/receptionist/appointments", label: "Appointment Desk", icon: <CalendarDays className="h-4 w-4" /> },
    { to: "/receptionist/patients", label: "Patient Intake", icon: <Users className="h-4 w-4" /> },
    { to: "/receptionist/billing", label: "Billing Desk", icon: <CreditCard className="h-4 w-4" /> }
  ],
  admin: [
    { to: "/admin", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" />, end: true },
    { to: "/admin/doctors", label: "Doctors", icon: <Stethoscope className="h-4 w-4" /> },
    { to: "/admin/patients", label: "Patients", icon: <Users className="h-4 w-4" /> },
    { to: "/admin/appointments", label: "Appointments", icon: <CalendarDays className="h-4 w-4" /> },
    { to: "/admin/departments", label: "Departments", icon: <Building2 className="h-4 w-4" /> },
    { to: "/admin/services", label: "ENT Services", icon: <BriefcaseMedical className="h-4 w-4" /> },
    { to: "/admin/staff", label: "Staff & Roles", icon: <UserCog className="h-4 w-4" /> },
    { to: "/admin/billing", label: "Billing & Revenue", icon: <CreditCard className="h-4 w-4" /> },
    { to: "/admin/content", label: "Website Content", icon: <Globe className="h-4 w-4" /> },
    { to: "/admin/reports", label: "Reports & CSV", icon: <FileSpreadsheet className="h-4 w-4" /> },
    { to: "/admin/settings", label: "System Settings", icon: <Settings className="h-4 w-4" /> }
  ]
};
const ROLE_LABELS = {
  patient: "Patient Portal",
  doctor: "Doctor Portal",
  receptionist: "Receptionist Desk",
  admin: "Admin Console"
};
const PortalLayout = () => {
  const { currentUser, logout, notifications } = useHospital();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    if (!sidebarOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [sidebarOpen]);
  if (!currentUser) return null;
  const navItems = ROLE_NAV[currentUser.role] || [];
  const unreadCount = notifications.filter(
    (n) => !n.read && (n.userId === currentUser.linkedId || n.userId === "all")
  ).length;
  const activeItem = navItems.find(
    (item) => item.end ? location.pathname === item.to : location.pathname.startsWith(item.to)
  );
  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  return <div className="min-h-screen flex luxury-glass-canvas text-[#292344] relative overflow-x-clip">
      {
    /* Subtle pale ambient lavender orbs */
  }
      <div
    className="pointer-events-none fixed -top-24 right-10 h-80 w-80 rounded-full bg-[#EDE9FE]/55 blur-3xl -z-0"
    aria-hidden="true"
  />
      <div
    className="pointer-events-none hidden lg:block fixed bottom-10 left-72 h-72 w-72 rounded-full bg-[#A78BFA]/10 blur-3xl -z-0"
    aria-hidden="true"
  />

      {
    /* Desktop Frosted Glass Sidebar */
  }
      <aside className="hidden lg:flex lg:flex-col w-[260px] shrink-0 glass-sidebar relative z-20 no-print">
        <div className="h-16 px-4 flex items-center justify-between gap-2 border-b border-white/80">
          <Link to="/" className="shrink-0" aria-label="Aurelia ENT Home">
            <BrandLogo variant="dark" size="sm" showText />
          </Link>
          <span className="text-[11px] font-medium text-[#6956A5] truncate">
            {ROLE_LABELS[currentUser.role]}
          </span>
        </div>

        <nav aria-label="Portal navigation" className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => <NavLink
    key={item.to}
    to={item.to}
    end={item.end}
    className={({ isActive }) => `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${isActive ? "bg-white/85 text-[#6956A5] border border-[#A78BFA]/45 shadow-[0_4px_16px_rgba(105,86,165,0.08)]" : "text-[#292344] border border-transparent hover:bg-white/55 hover:text-[#6956A5]"}`}
  >
              <span className="flex items-center gap-2.5">
                {item.icon}
                <span>{item.label}</span>
              </span>
              {item.to === "/patient/notifications" && unreadCount > 0 && <span className="text-xs font-mono tabular-nums text-[#6956A5] font-semibold">{unreadCount}</span>}
            </NavLink>)}
        </nav>

        <div className="p-4 border-t border-white/80 space-y-2">
          <div className="px-2.5 py-1.5 rounded-xl bg-white/50 border border-white/80">
            <p className="text-xs font-semibold text-[#292344] truncate">{currentUser.name}</p>
            <p className="text-xs text-[#77718A] truncate">{currentUser.email}</p>
          </div>
          <Link
    to="/"
    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-[#292344] hover:bg-white/65 hover:text-[#6956A5] transition-colors"
  >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Public Website</span>
          </Link>
          <button
    type="button"
    onClick={handleLogout}
    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-[#C94C5C] hover:bg-[#FDF2F3]/80 transition-colors"
  >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {
    /* Mobile Sidebar Overlay */
  }
      {sidebarOpen && <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div
    className="fixed inset-0 bg-[#292344]/35 backdrop-blur-sm"
    onClick={() => setSidebarOpen(false)}
  />
          <aside className="relative z-10 w-64 max-w-[calc(100vw-3rem)] bg-white/95 backdrop-blur-xl h-dvh flex flex-col border-r border-white/85 shadow-xl">
            <div className="h-16 px-4 flex items-center justify-between gap-2 border-b border-[#E8E3F2]">
              <span className="font-display text-base font-bold text-[#292344] truncate">
                {ROLE_LABELS[currentUser.role]}
              </span>
              <button
    type="button"
    onClick={() => setSidebarOpen(false)}
    aria-label="Close portal menu"
    className="glass-btn p-2 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#292344] shrink-0"
  >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
              {navItems.map((item) => <NavLink
    key={item.to}
    to={item.to}
    end={item.end}
    onClick={() => setSidebarOpen(false)}
    className={({ isActive }) => `flex items-center gap-2.5 min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-medium ${isActive ? "bg-[#EDE9FE]/80 text-[#6956A5] border border-[#A78BFA]/45" : "text-[#292344] hover:bg-[#F3F0FA]"}`}
  >
                  {item.icon}
                  <span className="truncate">{item.label}</span>
                </NavLink>)}
            </nav>
            <div className="p-4 border-t border-[#E8E3F2] space-y-2">
              <div className="px-2.5 py-1.5 rounded-xl bg-[#F3F0FA]/70 border border-[#E8E3F2]">
                <p className="text-xs font-semibold text-[#292344] truncate">{currentUser.name}</p>
                <p className="text-xs text-[#77718A] truncate">{currentUser.email}</p>
              </div>
              <Link
    to="/"
    className="flex items-center gap-2 min-h-[40px] px-3 py-2 rounded-xl text-xs font-medium text-[#292344] hover:bg-[#F3F0FA]"
  >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Public Website</span>
              </Link>
              <button
    type="button"
    onClick={handleLogout}
    className="w-full flex items-center gap-2 min-h-[40px] px-3 py-2 rounded-xl text-xs font-medium text-[#C94C5C] hover:bg-[#FDF2F3]"
  >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </aside>
        </div>}

      {
    /* Main Content Viewport */
  }
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        <header className="sticky top-0 z-30 h-16 glass-navbar px-3 sm:px-8 flex items-center justify-between gap-2 sm:gap-4 no-print">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
    type="button"
    onClick={() => setSidebarOpen(true)}
    aria-label="Open sidebar navigation"
    className="lg:hidden glass-btn p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#292344] shrink-0"
  >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-[#77718A] min-w-0">
              <span className="font-medium text-[#292344] truncate">{ROLE_LABELS[currentUser.role]}</span>
              <span className="hidden sm:inline" aria-hidden="true">/</span>
              <span className="hidden sm:inline truncate">{activeItem?.label || "Overview"}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {currentUser.role === "patient" && <Link
    to="/book-appointment"
    className="glass-pill-primary inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
  >
                Book Visit
              </Link>}
            <Link
    to="/"
    className="glass-btn inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold text-[#292344] whitespace-nowrap shrink-0"
  >
              Home
            </Link>
          </div>
        </header>

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-[1280px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>;
};
export {
  PortalLayout
};
