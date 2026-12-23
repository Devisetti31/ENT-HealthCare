import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, CheckCircle2, AlertCircle } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { ClinicalIllustration } from "../../components/common/ClinicalIllustration";
import { SafeImage } from "../../components/common/SafeImage";
import { formatCurrency } from "../../utils/formatters";
const ServiceDetailPage = () => {
  const { slug } = useParams();
  const { services, doctors, departments } = useHospital();
  const service = services.find((s) => s.slug === slug);
  if (!service) {
    return <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-16 text-center animate-page-enter">
        <div className="glass-card-strong p-10">
          <h1 className="font-display text-2xl font-bold text-[#292344] mb-3">
            ENT Service Not Found
          </h1>
          <p className="text-sm text-[#77718A] mb-6">
            The requested treatment guide could not be located.
          </p>
          <Link
      to="/services"
      className="glass-pill-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
    >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Services</span>
          </Link>
        </div>
      </div>;
  }
  const specialist = doctors.find((d) => d.id === service.specialistDoctorId) || doctors[0];
  const department = departments.find((d) => d.id === service.departmentId);
  return <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10 space-y-10 animate-page-enter">
      <Link
    to={`/services?category=${service.category}`}
    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6956A5] hover:text-[#574591]"
  >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to {service.category} Services</span>
      </Link>

      {
    /* Header & Visual */
  }
      <div className="glass-card-strong grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch p-6 sm:p-8">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-xs font-semibold text-[#6956A5] mb-2">
            {service.category} Specialty · {department?.name} · {service.durationMinutes} min consultation
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#292344] mb-4">
            {service.name}
          </h1>
          <p className="text-base text-[#77718A] leading-relaxed mb-6">
            {service.overview}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
    to={`/book-appointment?department=${service.departmentId}&doctor=${specialist?.id || ""}&service=${encodeURIComponent(service.name)}`}
    className="glass-pill-primary inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold"
  >
              <Calendar className="h-4 w-4" />
              <span>Book Consultation</span>
            </Link>
            <Link
    to="/doctors"
    className="glass-btn px-6 py-2.5 rounded-full text-sm font-semibold text-[#292344]"
  >
              Compare Specialists
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ClinicalIllustration
    category={service.category}
    slug={service.slug}
    title={service.name}
    priority
    className="w-full h-full min-h-[240px]"
  />
        </div>
      </div>

      {
    /* Clinical Details Grid */
  }
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h2 className="font-display text-lg font-bold text-[#292344] mb-4">Common Symptoms</h2>
          <ul className="space-y-2.5 text-sm text-[#292344]">
            {service.symptoms.map((sym) => <li key={sym} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#6956A5] mt-0.5 shrink-0" />
                <span>{sym}</span>
              </li>)}
          </ul>
        </div>

        <div className="glass-card p-6 bg-gradient-to-br from-[#F3F0FA]/75 to-white/65">
          <h2 className="font-display text-lg font-bold text-[#292344] mb-4">Potential Causes</h2>
          <ul className="space-y-2.5 text-sm text-[#292344]">
            {service.causes.map((cause) => <li key={cause} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#A78BFA] mt-0.5 shrink-0" />
                <span>{cause}</span>
              </li>)}
          </ul>
        </div>

        <div className="glass-card p-6 bg-gradient-to-br from-[#F3F0FA]/75 to-white/65">
          <h2 className="font-display text-lg font-bold text-[#292344] mb-4">Diagnostic Procedures</h2>
          <ul className="space-y-2.5 text-sm text-[#292344]">
            {service.diagnosticProcedures.map((proc) => <li key={proc} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#6956A5] mt-0.5 shrink-0" />
                <span>{proc}</span>
              </li>)}
          </ul>
        </div>

        <div className="glass-card p-6">
          <h2 className="font-display text-lg font-bold text-[#292344] mb-4">Available Treatments</h2>
          <ul className="space-y-2.5 text-sm text-[#292344]">
            {service.treatments.map((tx) => <li key={tx} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#23866A] mt-0.5 shrink-0" />
                <span>{tx}</span>
              </li>)}
          </ul>
        </div>
      </div>

      {
    /* Lead Specialist Card */
  }
      {specialist && <div className="glass-card-strong p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <SafeImage
    src={specialist.avatar}
    alt={specialist.name}
    fallbackTitle={specialist.name}
    className="h-20 w-20 rounded-2xl object-cover object-top shrink-0 border border-white/90 shadow-xs"
  />
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#6956A5]">Lead Specialist for {service.name}</p>
              <h3 className="font-sans text-xl font-bold text-[#292344]">{specialist.name}</h3>
              <p className="text-sm text-[#77718A]">
                {specialist.qualification} · {specialist.experienceYears} yrs experience · Fee {formatCurrency(specialist.consultationFee)}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto shrink-0">
            <Link
    to={`/doctors/${specialist.id}`}
    className="glass-btn px-5 py-2.5 rounded-full text-sm font-semibold text-[#292344] text-center flex-1 sm:flex-none whitespace-nowrap"
  >
              View Doctor Profile
            </Link>
            <Link
    to={`/book-appointment?department=${service.departmentId}&doctor=${specialist.id}&service=${encodeURIComponent(service.name)}`}
    className="glass-pill-primary px-5 py-2.5 rounded-full text-sm font-semibold text-center flex-1 sm:flex-none whitespace-nowrap"
  >
              Book With Specialist
            </Link>
          </div>
        </div>}

      {
    /* Medical Disclaimer */
  }
      <div className="glass-card flex items-start gap-3 p-5 text-xs sm:text-sm text-[#77718A]">
        <AlertCircle className="h-4 w-4 text-[#6956A5] shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-[#292344]">Medical Information Disclaimer:</strong> The clinical overview above is for general patient education only. It does not constitute self-diagnosis, personalized medical advice, or a guarantee of specific treatment outcomes. Individual care plans require an in-person or supervised clinical evaluation by a qualified ENT physician.
        </p>
      </div>
    </div>;
};
export {
  ServiceDetailPage
};
