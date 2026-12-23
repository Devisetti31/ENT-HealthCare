import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { KeyRound, UserPlus, LogIn } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { DemoNoticeBanner } from "../../components/common/DemoNoticeBanner";
import { BrandLogo } from "../../components/common/BrandLogo";
const LoginPage = () => {
  const { loginWithCredentials, loginDemoRole, registerPatient, showToast } = useHospital();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state;
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("patient@aureliaent.demo");
  const [password, setPassword] = useState("demo1234");
  const [error, setError] = useState("");
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regDob, setRegDob] = useState("1992-05-15");
  const [regGender, setRegGender] = useState("Female");
  const [regPassword, setRegPassword] = useState("");
  const [resetEmail, setResetEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setError("");
    const res = loginWithCredentials(email, password);
    if (!res.ok || !res.user) {
      setError(res.error || "Sign-in failed.");
      return;
    }
    navigate(state?.from && state.from.startsWith(`/${res.user.role}`) ? state.from : `/${res.user.role}`);
  };
  const handleQuickDemo = (role) => {
    const user = loginDemoRole(role);
    navigate(`/${user.role}`);
  };
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!regName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regEmail.trim()) || !regPhone.trim() || regPassword.length < 6) {
      setError("Please provide full name, valid email, phone number, and a password of at least 6 characters.");
      return;
    }
    const res = registerPatient({
      name: regName,
      email: regEmail,
      phone: regPhone,
      dob: regDob,
      gender: regGender,
      password: regPassword
    });
    if (!res.ok) {
      setError(res.error || "Could not register.");
      return;
    }
    navigate("/patient");
  };
  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail.trim())) {
      setError("Enter a valid email address to simulate password reset.");
      return;
    }
    setError("");
    setResetSent(true);
    showToast("Simulated password reset instructions displayed.", "info");
  };
  return <div className="max-w-[960px] mx-auto px-4 sm:px-6 py-12 space-y-8 animate-page-enter">
      <DemoNoticeBanner message="Frontend-Only Demonstration Authentication: Accounts and sessions are stored locally in browser localStorage for demo purposes and do not provide secure production authentication or HIPAA-compliant clinical storage." />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {
    /* Auth Glass Form Panel */
  }
        <div className="lg:col-span-7 glass-card-strong p-6 sm:p-8">
          <div className="flex items-center gap-1 p-1 bg-[#F3F0FA]/80 rounded-xl border border-[#E8E3F2] mb-6">
            <button
    type="button"
    onClick={() => {
      setMode("login");
      setError("");
    }}
    className={`flex-1 py-2.5 px-2 rounded-lg text-[11px] sm:text-xs font-semibold transition-colors min-h-[40px] ${mode === "login" ? "bg-[#6956A5] text-white shadow-xs" : "text-[#292344]"}`}
  >
              Sign In
            </button>
            <button
    type="button"
    onClick={() => {
      setMode("register");
      setError("");
    }}
    className={`flex-1 py-2.5 px-2 rounded-lg text-[11px] sm:text-xs font-semibold transition-colors min-h-[40px] ${mode === "register" ? "bg-[#6956A5] text-white shadow-xs" : "text-[#292344]"}`}
  >
              Register
            </button>
            <button
    type="button"
    onClick={() => {
      setMode("forgot");
      setError("");
      setResetSent(false);
    }}
    className={`flex-1 py-2.5 px-2 rounded-lg text-[11px] sm:text-xs font-semibold transition-colors min-h-[40px] ${mode === "forgot" ? "bg-[#6956A5] text-white shadow-xs" : "text-[#292344]"}`}
  >
              Reset Password
            </button>
          </div>

          {mode === "login" && <form onSubmit={handleLoginSubmit} noValidate className="space-y-4">
              <div className="mb-1">
                <BrandLogo variant="dark" size="sm" showText showSubtitle subtitleText="Banjara Hills · Hyderabad" />
              </div>
              <h1 className="font-display text-2xl font-bold text-[#292344]">
                Portal Sign In
              </h1>
              <p className="text-sm text-[#77718A]">
                Sign in with a demo credential or use the one-click role cards on the right.
              </p>
              <div>
                <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Email</label>
                <input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
              </div>
              <div>
                <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Demo Password</label>
                <input
    type="password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
              </div>
              {error && <p className="text-xs text-[#C94C5C]">{error}</p>}
              <button
    type="submit"
    className="glass-pill-primary w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
  >
                <LogIn className="h-4 w-4" />
                <span>Sign In to Portal</span>
              </button>
            </form>}

          {mode === "register" && <form onSubmit={handleRegisterSubmit} noValidate className="space-y-4">
              <h1 className="font-display text-2xl font-bold text-[#292344]">
                Create Demo Patient Account
              </h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Full Name</label>
                  <input
    type="text"
    value={regName}
    onChange={(e) => setRegName(e.target.value)}
    placeholder="Alex Morgan"
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
                </div>
                <div>
                  <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Email</label>
                  <input
    type="email"
    value={regEmail}
    onChange={(e) => setRegEmail(e.target.value)}
    placeholder="alex@example.com"
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
                </div>
                <div>
                  <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Phone</label>
                  <input
    type="tel"
    value={regPhone}
    onChange={(e) => setRegPhone(e.target.value)}
    placeholder="+91 98490 00000"
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
                </div>
                <div>
                  <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Date of Birth</label>
                  <input
    type="date"
    value={regDob}
    onChange={(e) => setRegDob(e.target.value)}
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
                </div>
                <div>
                  <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Gender</label>
                  <select
    value={regGender}
    onChange={(e) => setRegGender(e.target.value)}
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] text-sm bg-[#F3F0FA]/70 focus:outline-none focus:border-[#6956A5] focus:bg-white"
  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Password (min 6 chars)</label>
                  <input
    type="password"
    value={regPassword}
    onChange={(e) => setRegPassword(e.target.value)}
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
                </div>
              </div>
              {error && <p className="text-xs text-[#C94C5C]">{error}</p>}
              <button
    type="submit"
    className="glass-pill-primary w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
  >
                <UserPlus className="h-4 w-4" />
                <span>Create Demo Account</span>
              </button>
            </form>}

          {mode === "forgot" && <form onSubmit={handleForgotSubmit} noValidate className="space-y-4">
              <h1 className="font-display text-2xl font-bold text-[#292344]">
                Password Reset Simulation
              </h1>
              <p className="text-sm text-[#77718A]">
                Enter your registered demo email to simulate sending password recovery instructions.
              </p>
              <div>
                <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Account Email</label>
                <input
    type="email"
    value={resetEmail}
    onChange={(e) => setResetEmail(e.target.value)}
    placeholder="patient@aureliaent.demo"
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
              </div>
              {error && <p className="text-xs text-[#C94C5C]">{error}</p>}
              {resetSent && <div className="rounded-xl bg-[#EDE9FE]/75 border border-[#A78BFA]/60 p-3.5 text-xs text-[#292344]">
                  Simulation complete: In a production environment, a time-limited reset link would be dispatched to {resetEmail}. For this demo, you may sign in with any password.
                </div>}
              <button
    type="submit"
    className="glass-pill-primary w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
  >
                <KeyRound className="h-4 w-4" />
                <span>Simulate Password Reset</span>
              </button>
            </form>}
        </div>

        {
    /* One-Click Demo Role Switcher */
  }
        <div className="lg:col-span-5 glass-card-strong p-6 space-y-4 h-fit">
          <h2 className="font-display text-lg font-bold text-[#292344]">
            Quick Demo Role Access
          </h2>
          <p className="text-xs text-[#77718A]">
            Select any hospital role below to explore its dedicated dashboard and workflows immediately.
          </p>
          <div className="space-y-3">
            {[
    {
      role: "patient",
      title: "Patient Portal",
      cred: "patient@aureliaent.demo / demo1234",
      desc: "Appointments, profile, records upload, sample Rx, simulated billing."
    },
    {
      role: "doctor",
      title: "Doctor Portal",
      cred: "doctor@aureliaent.demo / demo1234",
      desc: "Daily schedule, slot management, patient charts, Rx builder."
    },
    {
      role: "receptionist",
      title: "Receptionist Desk",
      cred: "reception@aureliaent.demo / demo1234",
      desc: "Patient intake, walk-in bookings, arrival check-in, billing desk."
    },
    {
      role: "admin",
      title: "Admin Console",
      cred: "admin@aureliaent.demo / demo1234",
      desc: "Doctors, staff, departments, analytics charts, CSV reports, settings."
    }
  ].map((item) => <button
    key={item.role}
    type="button"
    onClick={() => handleQuickDemo(item.role)}
    className="w-full text-left p-4 rounded-2xl border border-white/90 bg-white/65 hover:border-[#A78BFA] hover:bg-white/90 transition-all shadow-xs"
  >
                <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                  <span className="font-sans text-sm font-bold text-[#292344]">{item.title}</span>
                  <span className="text-xs font-semibold text-[#6956A5] whitespace-nowrap">Enter Portal →</span>
                </div>
                <p className="font-mono text-[11px] text-[#77718A] mb-1 break-all">{item.cred}</p>
                <p className="text-xs text-[#292344]/80">{item.desc}</p>
              </button>)}
          </div>
        </div>
      </div>
    </div>;
};
export {
  LoginPage
};
