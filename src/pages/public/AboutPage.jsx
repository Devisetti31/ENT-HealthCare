import { useState } from "react";
import { Link } from "react-router-dom";
import { Award, CheckCircle2, Star } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { SafeImage } from "../../components/common/SafeImage";
const AboutPage = () => {
  const { doctors, testimonials, submitTestimonial, siteContent } = useHospital();
  const [name, setName] = useState("");
  const [treatment, setTreatment] = useState("Ear & Hearing Care");
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState("");
  const [error, setError] = useState("");
  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || quote.trim().length < 15) {
      setError("Please enter your name and at least 15 characters describing your visit.");
      return;
    }
    setError("");
    submitTestimonial({
      patientName: name.trim(),
      treatment,
      rating,
      quote: quote.trim()
    });
    setName("");
    setQuote("");
    setRating(5);
  };
  return <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 space-y-16 animate-page-enter">
      {
    /* Intro */
  }
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="glass-card-strong p-7 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6956A5] mb-2">
              About {siteContent.hospitalName}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#292344] mb-4">
              Focused Subspecialty Care for Ear, Nose &amp; Throat Health
            </h1>
            <p className="text-[#292344]/85 leading-relaxed mb-4">
              Founded in 2011 in Banjara Hills, Hyderabad, Aurelia ENT Hospital brings otology, rhinology, laryngology, audiology, and sleep airway medicine together inside one purpose-built clinical campus.
            </p>
            <p className="text-[#77718A] leading-relaxed mb-6">
              Rather than fragmenting diagnostic hearing tests, endoscopy, and surgical consultations across separate buildings, our multidisciplinary team collaborates in real time to deliver clear, patient-centered care plans.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
    to="/doctors"
    className="glass-pill-primary px-6 py-2.5 rounded-full text-sm font-semibold"
  >
                Meet Our Physicians
              </Link>
              <Link
    to="/gallery"
    className="glass-btn px-6 py-2.5 rounded-full text-sm font-semibold text-[#292344]"
  >
                Tour Facilities &amp; Gallery
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[290px] rounded-[24px] overflow-hidden border border-white/90 bg-[#F3F0FA] shadow-[0_12px_36px_rgba(105,86,165,0.12)]">
            <SafeImage
    src="/src/assets/images/hero_ent_hospital_1797933773700.jpg"
    alt="Aurelia ENT Hospital main reception and patient lounge"
    variant="landscape"
    priority
    width={1200}
    height={670}
    className="w-full h-full object-cover"
  />
          </div>
        </div>
      </section>

      {
    /* Mission, Vision & History */
  }
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6">
          <p className="text-xs font-mono text-[#6956A5] mb-1">01</p>
          <h2 className="font-display text-lg font-bold text-[#292344] mb-2">Our Mission</h2>
          <p className="text-sm text-[#77718A] leading-relaxed">
            To preserve and restore hearing, breathing, voice, and balance through compassionate, evidence-based ENT diagnostics and minimally invasive treatment.
          </p>
        </div>
        <div className="glass-card p-6 bg-gradient-to-br from-[#EDE9FE]/70 to-white/65">
          <p className="text-xs font-mono text-[#6956A5] mb-1">02</p>
          <h2 className="font-display text-lg font-bold text-[#292344] mb-2">Our Vision</h2>
          <p className="text-sm text-[#77718A] leading-relaxed">
            To set a benchmark for single-visit diagnostic clarity—where patients see high-resolution findings clearly and leave with transparent care options.
          </p>
        </div>
        <div className="glass-card p-6">
          <p className="text-xs font-mono text-[#6956A5] mb-1">03</p>
          <h2 className="font-display text-lg font-bold text-[#292344] mb-2">Hospital Milestones</h2>
          <ul className="text-sm text-[#77718A] space-y-2">
            <li><span className="font-mono font-semibold text-[#292344]">2011:</span> Opened in Banjara Hills, Hyderabad as a 3-specialist ENT center.</li>
            <li><span className="font-mono font-semibold text-[#292344]">2017:</span> Added Sound-Treated Audiology &amp; Cochlear Implant Lab.</li>
            <li><span className="font-mono font-semibold text-[#292344]">2024:</span> Expanded Block B for Image-Guided Sinus &amp; Sleep Surgery.</li>
          </ul>
        </div>
      </section>

      {
    /* Facilities & Awards */
  }
      <section className="glass-card-strong p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#6956A5] mb-2">
            Accreditation &amp; Equipment
          </p>
          <h2 className="font-display text-2xl font-bold text-[#292344] mb-3">
            Medical Facilities &amp; Clinical Recognition
          </h2>
          <p className="text-sm text-[#77718A] leading-relaxed mb-5">
            Our hospital integrates surgical microscopy, low-dose sinus imaging, digital stroboscopy, and pediatric-friendly examination bays.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {[
    "NABH Accredited ENT Specialty Center",
    "Center of Excellence in Endoscopic Sinus Care",
    "ISO-Calibrated Acoustic Audiometry Booths",
    "Pediatric Sensory-Friendly ENT Wing"
  ].map((item) => <div key={item} className="flex items-start gap-2.5 text-[#292344] rounded-xl bg-white/75 border border-white/90 p-3 shadow-xs">
                <Award className="h-4 w-4 text-[#C5A66A] mt-0.5 shrink-0" />
                <span>{item}</span>
              </div>)}
          </div>
        </div>
        <div className="rounded-2xl overflow-hidden border border-white/90 bg-[#F3F0FA] shadow-sm relative min-h-[272px]">
          <SafeImage
            src="/src/assets/images/about_campus_3d_render.jpg"
            alt="3D architectural render of the three-pavilion Aurelia ENT Hospital campus in Banjara Hills, Hyderabad"
            variant="landscape"
            width={1024}
            height={576}
            fallbackTitle="Banjara Hills Clinical Campus"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#292344]/85 via-[#292344]/45 to-transparent p-5 text-white">
            <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
              <span className="font-semibold text-[#EDE9FE]">Banjara Hills Clinical Campus</span>
              <span className="font-mono text-white/80">Hyderabad 500034</span>
            </div>
            <p className="text-xs text-white/90 leading-relaxed">
              Block A (Otology &amp; Voice, Levels 2–3) · Block B (Sinus &amp; Sleep Lab, Level 2) · Block C (Pediatric &amp; 24/7 Triage, Ground &amp; L1)
            </p>
          </div>
        </div>
      </section>

      {
    /* Team Preview */
  }
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-bold text-[#292344]">Clinical Leadership Team</h2>
          <Link to="/doctors" className="text-sm font-semibold text-[#6956A5] hover:text-[#574591]">
            All {doctors.length} Specialists
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.slice(3, 6).map((doc) => <Link
    key={doc.id}
    to={`/doctors/${doc.id}`}
    className="group glass-card glass-card-interactive p-5 flex items-center gap-4"
  >
              <SafeImage
    src={doc.avatar}
    alt={doc.name}
    fallbackTitle={doc.name}
    className="h-16 w-16 rounded-xl object-cover object-top shrink-0 border border-white/90"
  />
              <div className="min-w-0">
                <h3 className="font-sans text-base font-semibold text-[#292344] group-hover:text-[#6956A5] truncate transition-colors">{doc.name}</h3>
                <p className="text-xs text-[#6956A5] truncate">{doc.specialization}</p>
                <p className="text-xs text-[#77718A] mt-1">{doc.experienceYears} years experience</p>
              </div>
            </Link>)}
        </div>
      </section>

      {
    /* Patient Feedback Submission & Approved Reviews */
  }
      <section id="reviews" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#292344]">Patient Feedback</h2>
          {testimonials.filter((t) => t.approved).map((t) => <div key={t.id} className="glass-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-semibold text-sm text-[#292344]">{t.patientName}</span>
                  <span className="text-xs text-[#77718A]">{t.treatment} · {t.date}</span>
                </div>
                <div className="flex items-center gap-1 text-[#C5A66A] mb-2">
                  {Array.from({ length: t.rating }).map((_, idx) => <Star key={idx} className="h-3.5 w-3.5 fill-current" />)}
                </div>
                <p className="text-sm text-[#292344]/90 leading-relaxed">{t.quote}</p>
              </div>)}
        </div>

        <div className="lg:col-span-5 glass-card-strong p-6 h-fit">
          <h3 className="font-display text-lg font-bold text-[#292344] mb-1">
            Submit Patient Feedback
          </h3>
          <p className="text-xs text-[#77718A] mb-4">
            New reviews appear publicly once approved in the Admin Content Manager.
          </p>
          <form onSubmit={handleReviewSubmit} noValidate className="space-y-4">
            <div>
              <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Full Name</label>
              <input
    type="text"
    value={name}
    onChange={(e) => setName(e.target.value)}
    placeholder="Your full name"
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
            </div>
            <div>
              <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Department / Care Area</label>
              <select
    value={treatment}
    onChange={(e) => setTreatment(e.target.value)}
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] text-sm bg-[#F3F0FA]/70 focus:outline-none focus:border-[#6956A5] focus:bg-white"
  >
                <option>Ear &amp; Hearing Care</option>
                <option>Nose &amp; Sinus Care</option>
                <option>Throat, Voice &amp; Sleep</option>
                <option>Pediatric ENT</option>
              </select>
            </div>
            <div>
              <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Rating</label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((num) => <button
    key={num}
    type="button"
    onClick={() => setRating(num)}
    aria-label={`Rate ${num} stars`}
    className={`p-2 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border transition-colors ${rating >= num ? "border-[#C5A66A] text-[#C5A66A] bg-[#FAF6EE]" : "border-[#E8E3F2] text-[#9892A6] bg-white/60"}`}
  >
                    <Star className="h-4 w-4 fill-current" />
                  </button>)}
              </div>
            </div>
            <div>
              <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Your Experience</label>
              <textarea
    rows={3}
    value={quote}
    onChange={(e) => setQuote(e.target.value)}
    placeholder="Share your consultation or treatment experience..."
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
            </div>
            {error && <p className="text-xs text-[#C94C5C]">{error}</p>}
            <button
    type="submit"
    className="glass-pill-primary w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
  >
              <CheckCircle2 className="h-4 w-4" />
              <span>Submit Review</span>
            </button>
          </form>
        </div>
      </section>
    </div>;
};
export {
  AboutPage
};
