import { useState, useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, X, PhoneCall, Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import { useHospital } from "../context/HospitalContext";
import { BrandLogo } from "../components/common/BrandLogo";
import { prefetchRoute } from "../utils/prefetch";
import { getHospitalMapsUrl } from "../utils/maps";
import { getTelUrl, getMailtoUrl } from "../utils/contact";
const PublicLayout = () => {
  const { siteContent } = useHospital();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);
  const navLinkClass = ({ isActive }) => `text-sm font-medium leading-[1.4] transition-colors whitespace-nowrap shrink-0 py-1.5 border-b-2 ${isActive ? "text-[#6956A5] border-[#6956A5]" : "text-[#292344] border-transparent hover:text-[#6956A5] hover:border-[#A78BFA]"}`;
  return <div className="min-h-screen flex flex-col luxury-glass-canvas text-[#292344] relative overflow-x-clip">
      {
    /* Subtle pale lavender ambient light orbs */
  }
      <div
    className="pointer-events-none fixed -top-32 -left-24 h-96 w-96 rounded-full bg-[#EDE9FE]/60 blur-3xl -z-0"
    aria-hidden="true"
  />
      <div
    className="pointer-events-none fixed top-1/3 -right-28 h-80 w-80 rounded-full bg-[#A78BFA]/12 blur-3xl -z-0"
    aria-hidden="true"
  />

      {
    /* Strict 3-Zone Top Bar Contract with Frosted Glassmorphism */
  }
      <header className="sticky top-0 z-40 glass-navbar no-print">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {
    /* Zone 1: Custom brand crest + clean wordmark */
  }
          <Link
    to="/"
    className="inline-flex items-center shrink-0"
    aria-label="Aurelia ENT Home"
  >
            <BrandLogo variant="dark" size="sm" showText />
          </Link>

          {
    /* Zone 2: 5 concise single-line nav links */
  }
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-5 lg:gap-7">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink
    to="/services"
    className={navLinkClass}
    onMouseEnter={() => prefetchRoute("/services")}
    onFocus={() => prefetchRoute("/services")}
  >
              Services
            </NavLink>
            <NavLink
    to="/doctors"
    className={navLinkClass}
    onMouseEnter={() => prefetchRoute("/doctors")}
    onFocus={() => prefetchRoute("/doctors")}
  >
              Doctors
            </NavLink>
            <NavLink
    to="/about"
    className={navLinkClass}
    onMouseEnter={() => prefetchRoute("/about")}
    onFocus={() => prefetchRoute("/about")}
  >
              About
            </NavLink>
            <NavLink
    to="/contact"
    className={navLinkClass}
    onMouseEnter={() => prefetchRoute("/contact")}
    onFocus={() => prefetchRoute("/contact")}
  >
              Contact
            </NavLink>
          </nav>

          {
    /* Zone 3: 1 primary action */
  }
          <div className="flex items-center gap-3 shrink-0">
            <Link
    to="/book-appointment"
    onMouseEnter={() => prefetchRoute("/book-appointment")}
    onFocus={() => prefetchRoute("/book-appointment")}
    className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full glass-pill-primary text-sm font-semibold leading-[1.4] whitespace-nowrap shrink-0"
  >
              Book Appointment
            </Link>
            <button
    type="button"
    onClick={() => setMobileOpen((prev) => !prev)}
    aria-label={mobileOpen ? "Close menu" : "Open menu"}
    aria-expanded={mobileOpen}
    className="md:hidden glass-btn p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#292344]"
  >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {
    /* Frosted Glass Mobile Drawer */
  }
        {mobileOpen && <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-white/85 px-4 py-4 space-y-1 max-h-[calc(100dvh-4rem)] overflow-y-auto shadow-[0_12px_32px_rgba(105,86,165,0.12)]">
            {[
    { to: "/", label: "Home" },
    { to: "/services", label: "ENT Services" },
    { to: "/doctors", label: "Doctors Directory" },
    { to: "/about", label: "About Hospital" },
    { to: "/blog", label: "Health Education" },
    { to: "/gallery", label: "Clinical Gallery" },
    { to: "/faq", label: "FAQs" },
    { to: "/emergency", label: "Emergency Care" },
    { to: "/contact", label: "Contact Us" },
    { to: "/login", label: "Patient & Staff Login" }
  ].map((item) => <Link
    key={item.to}
    to={item.to}
    onClick={() => setMobileOpen(false)}
    className="flex items-center min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#292344] hover:bg-[#EDE9FE]/70 hover:text-[#6956A5] transition-colors"
  >
                {item.label}
              </Link>)}
            <Link
    to="/book-appointment"
    onClick={() => setMobileOpen(false)}
    className="flex items-center justify-center min-h-[44px] w-full text-center px-4 py-2.5 rounded-full glass-pill-primary text-sm font-semibold leading-[1.4] mt-3"
  >
              Book Appointment
            </Link>
          </div>}
      </header>

      <main className="flex-1 relative z-10">
        <Outlet />
      </main>

      <footer className="relative z-10 bg-[#292344] text-[#E8E3F2] mt-10 no-print border-t border-white/15">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-x-5 gap-y-5 pb-4 border-b border-white/15">
            <div className="sm:col-span-2 lg:col-span-3">
              <div className="mb-2">
                <BrandLogo
    variant="light"
    size="sm"
    showText
    showSubtitle
    subtitleText="Banjara Hills · Hyderabad"
  />
              </div>
              <p className="text-xs font-normal text-[#D6CFE9] leading-[1.45] mb-2.5">
                Dedicated Ear, Nose, Throat, Audiology, and Sleep Airway specialty hospital in Hyderabad offering evidence-based diagnostics and refined outpatient surgical care.
              </p>
              <a
    href={getTelUrl(siteContent.emergencyPhone)}
    aria-label={`Call 24/7 ENT Emergency at ${siteContent.emergencyPhone}`}
    className="inline-flex items-center gap-1.5 text-xs font-medium leading-[1.4] text-[#C5A66A] hover:text-white hover:underline underline-offset-2 transition-colors"
  >
                <PhoneCall className="h-3.5 w-3.5 shrink-0" />
                <span>24/7 ENT Emergency: {siteContent.emergencyPhone}</span>
              </a>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold leading-[1.3] text-white mb-2">ENT Specialties</h3>
              <ul className="space-y-1 text-[13px] font-normal leading-[1.4] text-[#D6CFE9]">
                <li><Link to="/services?category=Ear" className="hover:text-[#A78BFA] transition-colors">Ear &amp; Audiology Care</Link></li>
                <li><Link to="/services?category=Nose" className="hover:text-[#A78BFA] transition-colors">Nose &amp; Sinus Care</Link></li>
                <li><Link to="/services?category=Throat" className="hover:text-[#A78BFA] transition-colors">Throat, Voice &amp; Sleep</Link></li>
                <li><Link to="/doctors" className="hover:text-[#A78BFA] transition-colors">ENT Specialists Directory</Link></li>
                <li><Link to="/book-appointment" className="hover:text-[#A78BFA] transition-colors">Schedule Consultation</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold leading-[1.3] text-white mb-2">Hospital &amp; Resources</h3>
              <ul className="space-y-1 text-[13px] font-normal leading-[1.4] text-[#D6CFE9]">
                <li><Link to="/about" className="hover:text-[#A78BFA] transition-colors">About Our Hospital</Link></li>
                <li><Link to="/blog" className="hover:text-[#A78BFA] transition-colors">Health Education Blog</Link></li>
                <li><Link to="/gallery" className="hover:text-[#A78BFA] transition-colors">Clinical Gallery</Link></li>
                <li><Link to="/faq" className="hover:text-[#A78BFA] transition-colors">Patient FAQs</Link></li>
                <li><Link to="/search" className="hover:text-[#A78BFA] transition-colors">Global Search</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold leading-[1.3] text-white mb-2">Portals</h3>
              <ul className="space-y-1 text-[13px] font-normal leading-[1.4] text-[#D6CFE9]">
                <li><Link to="/login" className="hover:text-[#A78BFA] transition-colors">Patient &amp; Staff Login</Link></li>
                <li><Link to="/emergency" className="hover:text-[#A78BFA] transition-colors">Emergency Triage Info</Link></li>
                <li><Link to="/contact" className="hover:text-[#A78BFA] transition-colors">Contact &amp; Directions</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-sm font-semibold leading-[1.3] text-white mb-2">Contact</h3>
              <ul className="space-y-1.5 text-xs font-normal leading-[1.4] text-[#B8AFD1]">
                <li>
                  <a
    href={getTelUrl(siteContent.appointmentPhone)}
    aria-label={`Call appointments desk at ${siteContent.appointmentPhone}`}
    className="group inline-flex items-center gap-1.5 hover:text-[#A78BFA] transition-colors"
  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#A78BFA]" />
                    <span className="group-hover:underline underline-offset-2">{siteContent.appointmentPhone}</span>
                  </a>
                </li>
                <li>
                  <a
    href={getMailtoUrl(siteContent.email, "Patient Inquiry \u2014 Aurelia ENT Hospital")}
    aria-label={`Email ${siteContent.email}`}
    className="group inline-flex items-center gap-1.5 hover:text-[#A78BFA] transition-colors break-all"
  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#A78BFA]" />
                    <span className="group-hover:underline underline-offset-2">{siteContent.email}</span>
                  </a>
                </li>
                <li>
                  <a
    href={getHospitalMapsUrl(siteContent.address)}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Locate ${siteContent.address} on Google Maps`}
    className="group inline-flex items-start gap-1.5 hover:text-[#A78BFA] transition-colors"
  >
                    <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#A78BFA]" />
                    <span className="group-hover:underline underline-offset-2">{siteContent.address}</span>
                    <ExternalLink className="h-3 w-3 mt-0.5 shrink-0 opacity-75 group-hover:opacity-100" />
                  </a>
                </li>
                <li>{siteContent.workingHours}</li>
              </ul>
            </div>
          </div>

          <div className="pt-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-normal leading-[1.4] text-[#9892A6]">
            <p className="break-words">© 2026 {siteContent.hospitalName}. All demonstration clinical profiles and schedules are simulated.</p>
            <p className="pr-14 sm:pr-12 xl:pr-0 break-words">
              Frontend-only demonstration — localStorage records and simulated billing are not for real clinical use.
            </p>
          </div>
        </div>
      </footer>
    </div>;
};
export {
  PublicLayout
};
