import { useState } from "react";
import { Save, Plus, Trash2 } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { StatusBadge } from "../../components/common/StatusBadge";
const AdminContent = () => {
  const {
    siteContent,
    updateSiteContent,
    testimonials,
    approveTestimonial,
    deleteTestimonial,
    faqs,
    addFaq,
    deleteFaq,
    showToast
  } = useHospital();
  const [heroHeadline, setHeroHeadline] = useState(siteContent.heroHeadline);
  const [heroSubheadline, setHeroSubheadline] = useState(siteContent.heroSubheadline);
  const [announcementBanner, setAnnouncementBanner] = useState(siteContent.announcementBanner);
  const [address, setAddress] = useState(siteContent.address);
  const [appointmentPhone, setAppointmentPhone] = useState(siteContent.appointmentPhone);
  const [emergencyPhone, setEmergencyPhone] = useState(siteContent.emergencyPhone);
  const [faqCategory, setFaqCategory] = useState("Appointments");
  const [faqQuestion, setFaqQuestion] = useState("");
  const [faqAnswer, setFaqAnswer] = useState("");
  const handleSaveSite = (e) => {
    e.preventDefault();
    updateSiteContent({
      heroHeadline,
      heroSubheadline,
      announcementBanner,
      address,
      appointmentPhone,
      emergencyPhone
    });
  };
  const handleAddFaq = (e) => {
    e.preventDefault();
    if (!faqQuestion.trim() || !faqAnswer.trim()) {
      showToast("Enter both FAQ question and answer.", "error");
      return;
    }
    addFaq({ category: faqCategory, question: faqQuestion.trim(), answer: faqAnswer.trim() });
    setFaqQuestion("");
    setFaqAnswer("");
  };
  return <div className="space-y-8 animate-page-enter">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#292344]">Website Content Management</h1>
        <p className="text-sm text-[#77718A] mt-0.5">
          Update public homepage copy, hospital contact details, approve patient testimonials, and manage FAQs.
        </p>
      </div>

      {
    /* Homepage & Contact Copy */
  }
      <form onSubmit={handleSaveSite} className="glass-card-strong rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-[#292344]">Homepage &amp; Contact Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-[13px] leading-[1.4] font-medium text-[#77718A] mb-1.5">Hero Headline</label>
            <input
    type="text"
    value={heroHeadline}
    onChange={(e) => setHeroHeadline(e.target.value)}
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[13px] leading-[1.4] font-medium text-[#77718A] mb-1.5">Hero Subheadline</label>
            <textarea
    rows={2}
    value={heroSubheadline}
    onChange={(e) => setHeroSubheadline(e.target.value)}
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[13px] leading-[1.4] font-medium text-[#77718A] mb-1.5">Hero Banner Line</label>
            <input
    type="text"
    value={announcementBanner}
    onChange={(e) => setAnnouncementBanner(e.target.value)}
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[13px] leading-[1.4] font-medium text-[#77718A] mb-1.5">Hospital Address</label>
            <input
    type="text"
    value={address}
    onChange={(e) => setAddress(e.target.value)}
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
          <div>
            <label className="block text-[13px] leading-[1.4] font-medium text-[#77718A] mb-1.5">Appointment Phone</label>
            <input
    type="text"
    value={appointmentPhone}
    onChange={(e) => setAppointmentPhone(e.target.value)}
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
          <div>
            <label className="block text-[13px] leading-[1.4] font-medium text-[#77718A] mb-1.5">Emergency Phone</label>
            <input
    type="text"
    value={emergencyPhone}
    onChange={(e) => setEmergencyPhone(e.target.value)}
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
        </div>
        <button
    type="submit"
    className="glass-pill-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
  >
          <Save className="h-4 w-4" />
          <span>Save Public Website Copy</span>
        </button>
      </form>

      {
    /* Testimonials Moderation */
  }
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-[#292344]">Patient Testimonial Moderation</h2>
        <div className="divide-y divide-[#E8E3F2]/80">
          {testimonials.map((t) => <div key={t.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-sm text-[#292344]">{t.patientName}</span>
                  <StatusBadge status={t.approved ? "Approved" : "Pending"} />
                </div>
                <p className="text-xs text-[#77718A] mt-1 leading-relaxed">{t.quote}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
    type="button"
    onClick={() => approveTestimonial(t.id, !t.approved)}
    className="text-xs font-semibold text-[#6956A5] hover:underline"
  >
                  {t.approved ? "Hide" : "Approve"}
                </button>
                <button
    type="button"
    onClick={() => deleteTestimonial(t.id)}
    aria-label="Delete testimonial"
    className="text-[#C94C5C] hover:opacity-80 p-1"
  >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>)}
        </div>
      </div>

      {
    /* FAQ Manager */
  }
      <div className="glass-card-strong rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-[#292344]">Manage FAQs</h2>
        <form onSubmit={handleAddFaq} className="grid grid-cols-1 sm:grid-cols-4 gap-3 pb-4 border-b border-[#E8E3F2]/80">
          <select
    value={faqCategory}
    onChange={(e) => setFaqCategory(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-white/90 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
            <option value="Appointments">Appointments</option>
            <option value="Ear Care">Ear Care</option>
            <option value="Nose & Sinus">Nose &amp; Sinus</option>
            <option value="Throat & Sleep">Throat &amp; Sleep</option>
            <option value="Billing & Insurance">Billing &amp; Insurance</option>
          </select>
          <input
    type="text"
    placeholder="Question"
    value={faqQuestion}
    onChange={(e) => setFaqQuestion(e.target.value)}
    className="sm:col-span-3 px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          <input
    type="text"
    placeholder="Answer"
    value={faqAnswer}
    onChange={(e) => setFaqAnswer(e.target.value)}
    className="sm:col-span-3 px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          <button
    type="submit"
    className="glass-pill-primary inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold"
  >
            <Plus className="h-4 w-4" />
            <span>Add FAQ</span>
          </button>
        </form>
        <div className="divide-y divide-[#E8E3F2]/80">
          {faqs.map((f) => <div key={f.id} className="py-3 flex flex-wrap items-start sm:items-center justify-between gap-3 text-sm">
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-[#292344]">{f.question}</p>
                <p className="text-xs text-[#77718A] mt-0.5">{f.category}</p>
              </div>
              <button
    type="button"
    onClick={() => deleteFaq(f.id)}
    aria-label="Delete FAQ"
    className="text-[#C94C5C] hover:opacity-80 p-1"
  >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>)}
        </div>
      </div>
    </div>;
};
export {
  AdminContent
};
