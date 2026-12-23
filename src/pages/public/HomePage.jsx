import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  PhoneCall,
  Calendar,
  Search,
  Star,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ShieldCheck,
  Microscope,
  Sparkles
} from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { SafeImage } from "../../components/common/SafeImage";
import { ClinicalIllustration } from "../../components/common/ClinicalIllustration";
import { formatCurrency } from "../../utils/formatters";
import { prefetchRoute } from "../../utils/prefetch";
import { getTelUrl } from "../../utils/contact";
const HomePage = () => {
  const {
    siteContent,
    doctors,
    services,
    departments,
    testimonials,
    faqs,
    showToast
  } = useHospital();
  const [openFaqId, setOpenFaqId] = useState(faqs[0]?.id || null);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterError, setNewsletterError] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const featuredDoctors = doctors.filter((d) => d.active).slice(0, 4);
  const popularServices = services.filter((s) => s.published && s.featured).slice(0, 6);
  const approvedTestimonials = testimonials.filter((t) => t.approved).slice(0, 3);
  const previewFaqs = faqs.slice(0, 4);
  const handleNewsletter = (e) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError("Please enter a valid email address.");
      return;
    }
    setNewsletterError("");
    setSubscribed(true);
    setNewsletterEmail("");
    showToast("Subscribed to Aurelia ENT health education updates (demo).", "success");
  };
  return <div className="animate-page-enter">
      {
    /* 1. Luxury Lavender & Frosted Glass Hero Section */
  }
      <section className="relative border-b border-white/80 overflow-hidden bg-gradient-to-br from-[#F3F0FA]/80 via-[#FAF9FF] to-[#EDE9FE]/55">
        <div
    className="pointer-events-none absolute -top-28 -right-28 h-96 w-96 rounded-full bg-[#EDE9FE]/75 blur-3xl"
    aria-hidden="true"
  />
        <div
    className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#A78BFA]/15 blur-3xl"
    aria-hidden="true"
  />
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="glass-card-strong p-5 sm:p-8 lg:p-9">
                <p className="inline-flex items-start sm:items-center gap-2 text-xs font-semibold tracking-[0.02em] leading-[1.4] text-[#6956A5] mb-3.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#C5A66A] shrink-0 mt-0.5 sm:mt-0" />
                  <span>{siteContent.announcementBanner}</span>
                </p>
                <h1 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-[1.15] tracking-tight text-[#292344] mb-5">
                  {siteContent.heroHeadline}
                </h1>
                <p className="text-base text-[#77718A] leading-[1.65] mb-7 max-w-xl">
                  {siteContent.heroSubheadline}
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
                  <Link
    to="/book-appointment"
    onMouseEnter={() => prefetchRoute("/book-appointment")}
    className="glass-pill-primary inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 w-full sm:w-auto"
  >
                    <Calendar className="h-4 w-4" />
                    <span>Book Appointment</span>
                  </Link>
                  <Link
    to="/doctors"
    onMouseEnter={() => prefetchRoute("/doctors")}
    className="glass-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 w-full sm:w-auto"
  >
                    <span>Find a Doctor</span>
                    <ArrowRight className="h-4 w-4 text-[#6956A5]" />
                  </Link>
                  <Link
    to="/search"
    className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-sm font-medium text-[#6956A5] hover:text-[#574591] px-2 py-2.5 min-h-[44px] whitespace-nowrap shrink-0"
  >
                    <Search className="h-4 w-4" />
                    <span>Search Clinic</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[300px] sm:min-h-[400px] rounded-[24px] overflow-hidden border border-white/90 bg-[#F3F0FA] shadow-[0_12px_36px_rgba(105,86,165,0.14)]">
                <SafeImage
    src="/src/assets/images/consultation_luxury_care_1797935627238.jpg"
    alt="Aurelia ENT Hospital private specialist consultation suite"
    variant="landscape"
    priority
    width={1200}
    height={670}
    fallbackTitle="Aurelia ENT Private Consultation"
    className="w-full h-full object-cover"
  />
                <div
    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#6956A5]/22 via-transparent to-white/15"
    aria-hidden="true"
  />
                {
    /* Frosted-Glass Trust Statistics Overlay Card */
  }
                <div className="hidden sm:block absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-xs glass-card-strong px-5 py-4">
                  <p className="text-xs font-semibold text-[#6956A5] mb-1">
                    NABH Accredited ENT Center · Hyderabad
                  </p>
                  <p className="font-display text-lg font-bold text-[#292344] leading-snug">
                    Single-Visit Audiology, Endoscopy &amp; Surgical Clarity
                  </p>
                  <p className="text-xs text-[#77718A] mt-1 tabular-nums">
                    4.9 / 5.0 Verified Patient Experience Rating
                  </p>
                </div>
              </div>
            </div>
          </div>

          {
    /* 4-column Frosted Glass Hospital Statistics Strip */
  }
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 pt-8 sm:pt-10 mt-10 sm:mt-12 border-t border-white/80">
            <div className="glass-card p-4 sm:px-5 sm:py-4">
              <p className="font-mono text-xl sm:text-3xl font-bold text-[#6956A5] tabular-nums">
                {services.filter((s) => s.published).length}
              </p>
              <p className="text-xs sm:text-sm text-[#77718A] mt-1">Specialized ENT Treatments</p>
            </div>
            <div className="glass-card p-4 sm:px-5 sm:py-4">
              <p className="font-mono text-xl sm:text-3xl font-bold text-[#6956A5] tabular-nums">
                {doctors.filter((d) => d.active).length}
              </p>
              <p className="text-xs sm:text-sm text-[#77718A] mt-1">Board-Certified ENT Specialists</p>
            </div>
            <div className="glass-card p-4 sm:px-5 sm:py-4">
              <p className="font-mono text-xl sm:text-3xl font-bold text-[#6956A5] tabular-nums">
                18,400+
              </p>
              <p className="text-xs sm:text-sm text-[#77718A] mt-1">Annual Diagnostic Evaluations</p>
            </div>
            <div className="glass-card p-4 sm:px-5 sm:py-4">
              <p className="font-mono text-xl sm:text-3xl font-bold text-[#292344] tabular-nums">
                24/7
              </p>
              <p className="text-xs sm:text-sm text-[#77718A] mt-1">Emergency Airway &amp; ENT Triage</p>
            </div>
          </div>
        </div>
      </section>

      {
    /* 2. ENT Specialties Overview */
  }
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] leading-[1.4] text-[#6956A5] mb-1.5">
              Clinical Divisions
            </p>
            <h2 className="font-display text-2xl font-bold leading-[1.2] text-[#292344]">
              Three Focused Divisions of ENT Medicine
            </h2>
            <p className="text-[#77718A] mt-2 max-w-2xl">
              Dedicated diagnostic suites and subspecialty physicians for every condition affecting hearing, nasal breathing, voice, and sleep.
            </p>
          </div>
          <Link
    to="/services"
    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6956A5] hover:text-[#574591] whitespace-nowrap shrink-0"
  >
            <span>Explore All {services.length} Services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
    {
      num: "01",
      category: "Ear",
      title: "Ear, Hearing & Balance",
      dept: departments.find((d) => d.slug === "ear"),
      highlights: "Hearing Loss \xB7 Tinnitus \xB7 Vertigo \xB7 Micro-Suction \xB7 Cochlear Implants"
    },
    {
      num: "02",
      category: "Nose",
      title: "Nose & Endoscopic Sinus Care",
      dept: departments.find((d) => d.slug === "nose"),
      highlights: "Chronic Sinusitis \xB7 Nasal Polyps \xB7 Deviated Septum \xB7 Allergies"
    },
    {
      num: "03",
      category: "Throat",
      title: "Throat, Voice & Sleep Airway",
      dept: departments.find((d) => d.slug === "throat"),
      highlights: "Tonsillitis \xB7 Videostroboscopy \xB7 Swallowing \xB7 Sleep Apnea"
    }
  ].map((item) => <Link
    key={item.category}
    to={`/services?category=${item.category}`}
    className="group glass-card glass-card-interactive p-6 flex flex-col"
  >
              <div className="overflow-hidden rounded-xl mb-5">
                <ClinicalIllustration
    category={item.category}
    mode="division"
    title={item.title}
    className="w-full h-40 group-hover:scale-[1.03] transition-transform duration-300"
  />
              </div>
              <p className="text-xs font-mono font-medium text-[#6956A5] mb-1">
                {item.num}. {item.dept?.floorLocation || "Specialist Wing"}
              </p>
              <h3 className="font-sans text-lg font-semibold text-[#292344] group-hover:text-[#6956A5] transition-colors mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#77718A] leading-relaxed flex-1 mb-4">
                {item.dept?.description}
              </p>
              <p className="text-xs text-[#77718A] border-t border-[#E8E3F2]/80 pt-3">
                {item.highlights}
              </p>
            </Link>)}
        </div>
      </section>

      {
    /* 3. Featured Doctors */
  }
      <section className="relative border-y border-white/80 bg-gradient-to-b from-[#F3F0FA]/55 to-white/40 py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.06em] leading-[1.4] text-[#6956A5] mb-1.5">
                Medical Faculty
              </p>
              <h2 className="font-display text-2xl font-bold leading-[1.2] text-[#292344]">
                Meet Our ENT Specialists
              </h2>
              <p className="text-[#77718A] mt-2">
                Fellowship-trained otologists, rhinologists, laryngologists, and pediatric ENT surgeons.
              </p>
            </div>
            <Link
    to="/doctors"
    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6956A5] hover:text-[#574591] whitespace-nowrap shrink-0"
  >
              <span>View Full Directory</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDoctors.map((doc) => <div
    key={doc.id}
    className="group glass-card glass-card-interactive overflow-hidden flex flex-col"
  >
                <div className="aspect-square bg-[#F3F0FA] overflow-hidden">
                  <SafeImage
    src={doc.avatar}
    alt={`${doc.name} \u2014 ${doc.specialization}`}
    fallbackTitle={doc.name}
    width={640}
    height={640}
    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
  />
                </div>
                <div className="p-5 flex-1 flex flex-col bg-white/45">
                  <p className="text-xs text-[#6956A5] font-medium mb-1">
                    {doc.experienceYears} yrs experience · {formatCurrency(doc.consultationFee)}
                  </p>
                  <h3 className="font-sans text-base font-semibold text-[#292344]">
                    {doc.name}
                  </h3>
                  <p className="text-xs text-[#77718A] mt-1 mb-4 flex-1 leading-relaxed">
                    {doc.specialization}
                  </p>
                  <div className="flex items-center gap-2 pt-3 border-t border-[#E8E3F2]/80">
                    <Link
    to={`/doctors/${doc.id}`}
    className="glass-btn flex-1 text-center px-3 py-2 rounded-full text-sm font-semibold leading-[1.4] text-[#292344]"
  >
                      View Profile
                    </Link>
                    <Link
    to={`/book-appointment?doctor=${doc.id}&department=${doc.departmentId}`}
    className="glass-pill-primary flex-1 text-center px-3 py-2 rounded-full text-sm font-semibold leading-[1.4]"
  >
                      Book
                    </Link>
                  </div>
                </div>
              </div>)}
          </div>
        </div>
      </section>

      {
    /* 4. Popular Treatments */
  }
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] leading-[1.4] text-[#6956A5] mb-1.5">
              Outpatient Pathways
            </p>
            <h2 className="font-display text-2xl font-bold leading-[1.2] text-[#292344]">
              Common ENT Treatments &amp; Evaluations
            </h2>
            <p className="text-[#77718A] mt-2">
              Evidence-based diagnostic pathways with transparent specialist guidance.
            </p>
          </div>
          <Link
    to="/services"
    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6956A5] hover:text-[#574591] whitespace-nowrap shrink-0"
  >
            <span>Browse All Treatments</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularServices.map((srv) => <Link
    key={srv.id}
    to={`/services/${srv.slug}`}
    className="group glass-card glass-card-interactive p-6 flex flex-col justify-between"
  >
              <div>
                <p className="text-xs text-[#6956A5] font-medium mb-2">
                  {srv.category} Department · {srv.durationMinutes} min evaluation
                </p>
                <h3 className="font-sans text-lg font-semibold text-[#292344] group-hover:text-[#6956A5] transition-colors mb-2">
                  {srv.name}
                </h3>
                <p className="text-sm text-[#77718A] leading-relaxed mb-5">
                  {srv.summary}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6956A5] pt-3 border-t border-[#E8E3F2]/80">
                <span>View Symptoms &amp; Diagnostics</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>)}
        </div>
      </section>

      {
    /* 5. Why Choose Us & Advanced Medical Equipment */
  }
      <section className="cv-auto relative border-y border-white/80 bg-gradient-to-br from-[#EDE9FE]/55 via-[#F3F0FA]/60 to-white/50 py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6">
              <div className="group h-full min-h-[290px] rounded-[24px] overflow-hidden border border-white/90 bg-white shadow-[0_12px_36px_rgba(105,86,165,0.12)]">
                <SafeImage
    src="/src/assets/images/equipment_ent_suite_1797933774280.jpg"
    alt="Precision surgical microscope and digital video endoscopy tower in ENT clinic"
    variant="landscape"
    width={1200}
    height={670}
    fallbackTitle="ENT Endoscopy & Audiology Suite"
    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
  />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.06em] leading-[1.4] text-[#6956A5] mb-2">
                Precision Technology
              </p>
              <h2 className="font-display text-2xl font-bold leading-[1.2] text-[#292344] mb-4">
                Hospital-Grade Diagnostics in a Calm Outpatient Setting
              </h2>
              <p className="text-[#77718A] leading-[1.65] mb-6">
                Every consultation suite is equipped for real-time visualization so patients can review clinical findings alongside their specialist without waiting weeks across disconnected imaging centers.
              </p>

              <div className="space-y-4">
                <div className="glass-card flex items-start gap-3.5 p-4">
                  <div className="h-9 w-9 rounded-xl bg-[#EDE9FE] flex items-center justify-center shrink-0">
                    <Microscope className="h-4 w-4 text-[#6956A5]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold leading-[1.35] text-[#292344]">
                      High-Definition Endoscopy &amp; Binocular Microscopy
                    </h3>
                    <p className="text-sm text-[#77718A] leading-[1.6] mt-0.5">
                      Digital videostroboscopy for vocal fold evaluation, painless ear micro-suction, and 3D-guided sinus inspection.
                    </p>
                  </div>
                </div>
                <div className="glass-card flex items-start gap-3.5 p-4">
                  <div className="h-9 w-9 rounded-xl bg-[#EDE9FE] flex items-center justify-center shrink-0">
                    <ShieldCheck className="h-4 w-4 text-[#6956A5]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold leading-[1.35] text-[#292344]">
                      Sound-Treated Audiology &amp; Vestibular Lab
                    </h3>
                    <p className="text-sm text-[#77718A] leading-[1.6] mt-0.5">
                      Pure-tone booths, tympanometry, VNG balance testing, and real-ear verified hearing aid programming on-site.
                    </p>
                  </div>
                </div>
                <div className="glass-card flex items-start gap-3.5 p-4">
                  <div className="h-9 w-9 rounded-xl bg-[#EDE9FE] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-4 w-4 text-[#6956A5]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold leading-[1.35] text-[#292344]">
                      Coordinated Multi-Portal Care Flow
                    </h3>
                    <p className="text-sm text-[#77718A] leading-[1.6] mt-0.5">
                      Patients, doctors, and clinic staff stay synchronized on appointments, diagnostic uploads, and follow-up schedules.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {
    /* 6. Patient Testimonials */
  }
      <section className="cv-auto max-w-[1200px] mx-auto px-4 sm:px-6 py-16 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] leading-[1.4] text-[#6956A5] mb-1.5">
              Patient Perspectives
            </p>
            <h2 className="font-display text-2xl font-bold leading-[1.2] text-[#292344]">
              Verified Patient Stories
            </h2>
            <p className="text-[#77718A] mt-2">
              Real experiences shared by patients across our Otology, Rhinology, and Laryngology clinics.
            </p>
          </div>
          <Link
    to="/about#reviews"
    className="text-sm font-semibold text-[#6956A5] hover:text-[#574591]"
  >
            Share Your Feedback
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {approvedTestimonials.map((t) => <div
    key={t.id}
    className="glass-card glass-card-interactive p-6 flex flex-col justify-between"
  >
              <div>
                <div className="flex items-center gap-1 text-[#C5A66A] mb-3.5" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, idx) => <Star key={idx} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-sm text-[#292344] leading-relaxed mb-5">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="border-t border-[#E8E3F2]/80 pt-3.5">
                <p className="text-sm font-semibold text-[#292344]">{t.patientName}</p>
                <p className="text-xs text-[#77718A] mt-0.5">{t.treatment} · {t.date}</p>
              </div>
            </div>)}
        </div>
      </section>

      {
    /* 7. Emergency Contact Banner */
  }
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-[#292344]/95 backdrop-blur-md text-white rounded-[24px] p-5 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-white/15 shadow-[0_16px_40px_rgba(41,35,68,0.18)]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#C5A66A] mb-2">
              Urgent ENT Triage · Separate From Routine Appointments
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold mb-2">
              Experiencing Airway Difficulty, Severe Nosebleed, or Sudden Hearing Loss?
            </h2>
            <p className="text-sm text-[#D6CFE9] leading-relaxed">
              Do not wait for a routine online slot for acute breathing distress, foreign body ingestion, or sudden unilateral hearing loss. Call our 24/7 ENT emergency line or review immediate triage guidance.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <a
    href={getTelUrl(siteContent.emergencyPhone)}
    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#C94C5C] text-white text-sm font-semibold hover:bg-[#B23B4B] transition-colors whitespace-nowrap"
  >
              <PhoneCall className="h-4 w-4 shrink-0" />
              <span>{siteContent.emergencyPhone}</span>
            </a>
            <Link
    to="/emergency"
    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/12 backdrop-blur-md text-white text-sm font-semibold hover:bg-white/20 transition-colors whitespace-nowrap border border-white/20"
  >
              <span>Emergency Instructions</span>
            </Link>
          </div>
        </div>
      </section>

      {
    /* 8. FAQ Preview & Newsletter */
  }
      <section className="cv-auto border-t border-white/80 bg-white/45 backdrop-blur-sm py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-2xl font-bold text-[#292344]">
                Frequently Asked Questions
              </h2>
              <Link to="/faq" className="text-sm font-semibold text-[#6956A5] hover:text-[#574591]">
                All FAQs
              </Link>
            </div>
            <div className="glass-card-strong divide-y divide-[#E8E3F2]/80 overflow-hidden">
              {previewFaqs.map((faq) => {
    const isOpen = openFaqId === faq.id;
    return <div key={faq.id}>
                    <button
      type="button"
      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
      aria-expanded={isOpen}
      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-white/60 transition-colors"
    >
                      <span className="text-sm font-semibold text-[#292344]">{faq.question}</span>
                      {isOpen ? <ChevronUp className="h-4 w-4 text-[#6956A5] shrink-0" /> : <ChevronDown className="h-4 w-4 text-[#77718A] shrink-0" />}
                    </button>
                    {isOpen && <div className="px-5 pb-4 text-sm text-[#77718A] leading-relaxed">
                        {faq.answer}
                      </div>}
                  </div>;
  })}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center glass-card-strong p-6 sm:p-8 bg-gradient-to-br from-white/80 to-[#EDE9FE]/55">
            <h2 className="font-display text-xl font-bold text-[#292344] mb-2">
              ENT Health &amp; Hearing Bulletin
            </h2>
            <p className="text-sm text-[#77718A] leading-relaxed mb-6">
              Receive seasonal allergy preparation tips, hearing protection guides, and clinic updates from our ENT physicians.
            </p>
            {subscribed ? <div className="rounded-xl bg-white/90 border border-[#23866A]/35 p-4 text-sm text-[#292344]">
                Thank you for subscribing to our patient health bulletin.
              </div> : <form onSubmit={handleNewsletter} noValidate className="space-y-3">
                <div>
                  <label htmlFor="newsletter-email" className="block text-[13px] font-medium leading-[1.4] text-[#292344] mb-1.5">
                    Email Address
                  </label>
                  <input
    id="newsletter-email"
    type="email"
    value={newsletterEmail}
    onChange={(e) => setNewsletterEmail(e.target.value)}
    placeholder="you@example.com"
    className="w-full px-4 py-2.5 rounded-xl border border-[#E8E3F2] bg-white/85 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
                  {newsletterError && <p className="text-xs text-[#C94C5C] mt-1">{newsletterError}</p>}
                </div>
                <button
    type="submit"
    className="glass-pill-primary w-full px-5 py-2.5 rounded-full text-sm font-semibold"
  >
                  Subscribe to Health Updates
                </button>
              </form>}
            <div className="mt-6 pt-5 border-t border-[#E8E3F2]/80 flex items-center justify-between text-xs text-[#77718A]">
              <span>Explore ENT Articles</span>
              <Link to="/blog" className="font-semibold text-[#6956A5] hover:text-[#574591]">
                Read Health Blog
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>;
};
export {
  HomePage
};
