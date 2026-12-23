import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, AlertTriangle, CheckCircle2, ExternalLink } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { getHospitalMapsUrl } from "../../utils/maps";
import { getTelUrl, getMailtoUrl } from "../../utils/contact";
const ContactPage = () => {
  const { siteContent, showToast } = useHospital();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const mapsUrl = getHospitalMapsUrl(siteContent.address);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || message.trim().length < 10) {
      setError("Please enter your name, a valid email address, and a message of at least 10 characters.");
      return;
    }
    setError("");
    setSent(true);
    showToast("Inquiry submitted to front desk (demonstration).", "success");
  };
  return <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 space-y-12 animate-page-enter">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#6956A5] mb-2">
          Patient Concierge
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#292344] mb-3">
          Contact Aurelia ENT Hospital
        </h1>
        <p className="text-[#77718A]">
          Reach our scheduling coordinators, audiology desk, or billing office. For urgent airway or severe bleeding emergencies, please visit our Emergency Care page immediately.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {
    /* Info Column */
  }
        <div className="lg:col-span-5 space-y-5">
          <div className="glass-card p-6 space-y-5">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-[#6956A5] mt-0.5 shrink-0" />
              <div>
                <h2 className="text-base font-semibold leading-[1.4] text-[#292344]">Hospital Address</h2>
                <a
    href={mapsUrl}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Locate ${siteContent.address} on Google Maps`}
    className="group inline-flex items-start gap-1.5 text-sm text-[#77718A] hover:text-[#6956A5] transition-colors mt-0.5"
  >
                  <span className="group-hover:underline underline-offset-2">{siteContent.address}</span>
                  <ExternalLink className="h-3.5 w-3.5 mt-1 shrink-0 text-[#6956A5]/80 group-hover:text-[#6956A5]" />
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-[#6956A5] mt-0.5 shrink-0" />
              <div>
                <h2 className="text-base font-semibold leading-[1.4] text-[#292344]">Phone Numbers</h2>
                <div className="flex flex-col items-start gap-1 mt-0.5">
                  <a
    href={getTelUrl(siteContent.appointmentPhone)}
    aria-label={`Call appointments desk at ${siteContent.appointmentPhone}`}
    className="group inline-flex items-center gap-1.5 text-sm text-[#77718A] hover:text-[#6956A5] transition-colors"
  >
                    <span>
                      Appointments:{" "}
                      <span className="font-medium text-[#292344] group-hover:text-[#6956A5] group-hover:underline underline-offset-2">
                        {siteContent.appointmentPhone}
                      </span>
                    </span>
                  </a>
                  <a
    href={getTelUrl(siteContent.emergencyPhone)}
    aria-label={`Call 24/7 emergency line at ${siteContent.emergencyPhone}`}
    className="group inline-flex items-center gap-1.5 text-sm text-[#C94C5C] font-medium hover:text-[#A93847] transition-colors"
  >
                    <span className="group-hover:underline underline-offset-2">
                      24/7 Emergency: {siteContent.emergencyPhone}
                    </span>
                  </a>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-[#6956A5] mt-0.5 shrink-0" />
              <div className="min-w-0">
                <h2 className="text-base font-semibold leading-[1.4] text-[#292344]">Email</h2>
                <a
    href={getMailtoUrl(siteContent.email, "Patient Inquiry \u2014 Aurelia ENT Hospital")}
    aria-label={`Email ${siteContent.email}`}
    className="group inline-flex items-center gap-1.5 text-sm text-[#77718A] hover:text-[#6956A5] transition-colors mt-0.5 break-all"
  >
                  <span className="group-hover:underline underline-offset-2">{siteContent.email}</span>
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-[#6956A5] mt-0.5 shrink-0" />
              <div>
                <h2 className="text-base font-semibold leading-[1.4] text-[#292344]">Working Hours</h2>
                <p className="text-sm text-[#77718A] mt-0.5">{siteContent.workingHours}</p>
                <p className="text-xs text-[#6956A5] font-medium mt-1">{siteContent.emergencyHours}</p>
              </div>
            </div>
          </div>

          <div className="glass-card bg-[#FDF2F3]/85 border-[#F3CCD0] p-5 flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-[#C94C5C] mt-0.5 shrink-0" />
            <div>
              <h3 className="text-base font-semibold leading-[1.4] text-[#292344]">ENT Emergency Guidance</h3>
              <p className="text-xs text-[#77718A] mt-1 mb-2">
                Do not use this contact form for breathing difficulty, severe nosebleeds, or sudden hearing loss.
              </p>
              <Link to="/emergency" className="text-xs font-semibold text-[#C94C5C] hover:underline">
                View Emergency Instructions
              </Link>
            </div>
          </div>

          <div className="glass-card p-5">
            <h3 className="text-base font-semibold leading-[1.4] text-[#292344] mb-2">Connect With Us</h3>
            <div className="flex flex-wrap gap-3 text-xs font-medium text-[#6956A5]">
              <a href="#social-linkedin" onClick={(e) => {
    e.preventDefault();
    showToast("LinkedIn hospital profile (demo link).", "info");
  }} className="hover:underline">LinkedIn</a>
              <span aria-hidden="true">·</span>
              <a href="#social-youtube" onClick={(e) => {
    e.preventDefault();
    showToast("Patient Education Video Library (demo link).", "info");
  }} className="hover:underline">YouTube Health Channel</a>
              <span aria-hidden="true">·</span>
              <a href="#social-instagram" onClick={(e) => {
    e.preventDefault();
    showToast("Clinic Updates Feed (demo link).", "info");
  }} className="hover:underline">Instagram</a>
            </div>
          </div>
        </div>

        {
    /* Contact Form + Map Placeholder */
  }
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-card-strong p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#292344] mb-4">Send a Message</h2>
            {sent ? <div className="rounded-2xl bg-[#EDE9FE]/75 border border-[#A78BFA]/60 p-6 space-y-3">
                <div className="flex items-center gap-2 text-[#6956A5] font-semibold">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Message Received (Demonstration)</span>
                </div>
                <p className="text-sm text-[#292344]">
                  Thank you, {name}. Our front desk team will review your inquiry regarding &ldquo;{subject}&rdquo;.
                </p>
                <button
    type="button"
    onClick={() => {
      setSent(false);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    }}
    className="text-sm font-semibold text-[#6956A5] hover:underline"
  >
                  Send Another Message
                </button>
              </div> : <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Full Name</label>
                    <input
    type="text"
    value={name}
    onChange={(e) => setName(e.target.value)}
    placeholder="Your name"
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
                  </div>
                  <div>
                    <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Email Address</label>
                    <input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="you@example.com"
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
                  </div>
                  <div>
                    <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Phone (Optional)</label>
                    <input
    type="tel"
    value={phone}
    onChange={(e) => setPhone(e.target.value)}
    placeholder="+91 98490 00000"
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
                  </div>
                  <div>
                    <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Topic</label>
                    <select
    value={subject}
    onChange={(e) => setSubject(e.target.value)}
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] text-sm bg-[#F3F0FA]/70 focus:outline-none focus:border-[#6956A5] focus:bg-white"
  >
                      <option>General Inquiry</option>
                      <option>Audiology &amp; Hearing Aids</option>
                      <option>Medical Records Request</option>
                      <option>Billing Question</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Message</label>
                  <textarea
    rows={4}
    value={message}
    onChange={(e) => setMessage(e.target.value)}
    placeholder="How can our clinic assist you?"
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
                </div>
                {error && <p className="text-xs text-[#C94C5C]">{error}</p>}
                <button
    type="submit"
    className="glass-pill-primary px-6 py-2.5 rounded-full text-sm font-semibold"
  >
                  Send Inquiry
                </button>
              </form>}
          </div>

          {
    /* Clean Campus Location Map Card */
  }
          <div className="glass-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="font-display text-base font-bold text-[#292344]">
                Campus Location &amp; Parking Map
              </h3>
              <span className="text-xs text-[#77718A]">Banjara Hills · Hyderabad</span>
            </div>
            <a
    href={mapsUrl}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Open ${siteContent.address} in Google Maps`}
    className="group min-h-52 rounded-2xl bg-gradient-to-br from-[#EDE9FE]/70 to-white/80 border border-white/90 hover:border-[#A78BFA]/70 flex flex-col items-center justify-center p-5 sm:p-6 text-center transition-all hover:shadow-[0_10px_28px_rgba(105,86,165,0.12)]"
  >
              <MapPin className="h-8 w-8 text-[#6956A5] mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-semibold text-[#292344] group-hover:text-[#6956A5] group-hover:underline underline-offset-2 transition-colors">
                {siteContent.address}
              </p>
              <p className="text-xs text-[#77718A] mt-1">
                Basement patient parking accessible via Road No. 12, Banjara Hills · Wheelchair &amp; Drop-off Bay at Main Atrium
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/85 border border-[#E8E3F2] text-xs font-semibold text-[#6956A5] group-hover:bg-[#6956A5] group-hover:text-white group-hover:border-[#6956A5] transition-colors">
                <span>Locate on Google Maps</span>
                <ExternalLink className="h-3 w-3" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>;
};
export {
  ContactPage
};
