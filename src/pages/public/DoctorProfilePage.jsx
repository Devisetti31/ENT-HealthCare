import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, MapPin, Globe, Clock, Star, GraduationCap } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { SafeImage } from "../../components/common/SafeImage";
import { StatusBadge } from "../../components/common/StatusBadge";
import { formatCurrency } from "../../utils/formatters";
const DoctorProfilePage = () => {
  const { id } = useParams();
  const { doctors, departments } = useHospital();
  const doctor = doctors.find((d) => d.id === id);
  if (!doctor) {
    return <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-16 text-center animate-page-enter">
        <div className="glass-card-strong p-10">
          <h1 className="font-display text-2xl font-bold text-[#292344] mb-3">Specialist Not Found</h1>
          <Link
      to="/doctors"
      className="glass-pill-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
    >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Directory</span>
          </Link>
        </div>
      </div>;
  }
  const department = departments.find((d) => d.id === doctor.departmentId);
  return <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10 space-y-8 animate-page-enter">
      <Link
    to="/doctors"
    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6956A5] hover:text-[#574591]"
  >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Doctors Directory</span>
      </Link>

      {
    /* Profile Header */
  }
      <div className="glass-card-strong p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-start">
        <SafeImage
    src={doctor.avatar}
    alt={doctor.name}
    fallbackTitle={doctor.name}
    priority
    width={640}
    height={640}
    className="h-36 w-36 sm:h-48 sm:w-48 rounded-2xl object-cover object-top shrink-0 border border-white/90 shadow-sm"
  />

        <div className="flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={doctor.active ? "Active" : "Inactive"} />
            <span className="text-xs text-[#77718A]">{department?.name}</span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#292344] tabular-nums">
              <Star className="h-3.5 w-3.5 text-[#C5A66A] fill-current" />
              {doctor.rating.toFixed(1)} ({doctor.reviewCount} patient reviews)
            </span>
          </div>

          <h1 className="font-display text-3xl font-bold text-[#292344]">{doctor.name}</h1>
          <p className="text-base font-medium text-[#6956A5]">{doctor.specialization}</p>
          <p className="text-sm text-[#77718A]">{doctor.qualification}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E8E3F2]/80 text-sm">
            <div className="flex items-start gap-2.5">
              <Clock className="h-4 w-4 text-[#6956A5] mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-[#77718A]">Experience</p>
                <p className="font-semibold text-[#292344] tabular-nums">{doctor.experienceYears} Years</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Globe className="h-4 w-4 text-[#6956A5] mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-[#77718A]">Languages</p>
                <p className="font-semibold text-[#292344]">{doctor.languages.join(", ")}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-[#6956A5] mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-[#77718A]">Clinic Suite</p>
                <p className="font-semibold text-[#292344]">{doctor.location}</p>
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E3F2]/80">
            <div>
              <span className="text-xs text-[#77718A]">Consultation Fee</span>
              <p className="font-mono text-xl font-bold text-[#6956A5] tabular-nums">
                {formatCurrency(doctor.consultationFee)}
              </p>
            </div>
            {doctor.active && <Link
    to={`/book-appointment?doctor=${doctor.id}&department=${doctor.departmentId}`}
    className="glass-pill-primary inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold"
  >
                <Calendar className="h-4 w-4" />
                <span>Book Appointment</span>
              </Link>}
          </div>
        </div>
      </div>

      {
    /* Bio, Education & Schedule */
  }
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-card p-6">
            <h2 className="font-display text-lg font-bold text-[#292344] mb-3">
              Professional Biography
            </h2>
            <p className="text-sm text-[#292344]/90 leading-relaxed">{doctor.bio}</p>
          </div>

          <div className="glass-card p-6">
            <h2 className="font-display text-lg font-bold text-[#292344] mb-4">
              Education &amp; Fellowship Training
            </h2>
            <ul className="space-y-3 text-sm text-[#292344]">
              {doctor.education.map((edu) => <li key={edu} className="flex items-start gap-2.5">
                  <GraduationCap className="h-4 w-4 text-[#6956A5] mt-0.5 shrink-0" />
                  <span>{edu}</span>
                </li>)}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card p-6">
            <h2 className="font-display text-lg font-bold text-[#292344] mb-3">
              Weekly Consultation Schedule
            </h2>
            <p className="text-xs text-[#77718A] mb-4">Hours: {doctor.consultationHours}</p>
            <div className="space-y-2 text-sm mb-4">
              <p className="font-medium text-[#292344]">Available Days:</p>
              <p className="text-[#77718A]">{doctor.availableDays.join(" \xB7 ")}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-[#292344] mb-2">Standard Time Slots:</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {doctor.timeSlots.map((slot) => <span
    key={slot}
    className="text-center py-1.5 px-2 rounded-xl bg-white/80 border border-[#E8E3F2] font-mono text-xs text-[#292344] tabular-nums"
  >
                    {slot}
                  </span>)}
              </div>
            </div>
          </div>

          <div className="glass-card p-6">
            <h2 className="font-display text-lg font-bold text-[#292344] mb-4">
              Recent Patient Feedback
            </h2>
            {doctor.feedback.length === 0 ? <p className="text-sm text-[#77718A]">No reviews recorded yet.</p> : <div className="space-y-4">
                {doctor.feedback.map((fb) => <div key={fb.id} className="border-b border-[#E8E3F2]/80 last:border-b-0 pb-3 last:pb-0">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-[#292344]">{fb.patientName}</span>
                      <span className="text-[#77718A]">{fb.date}</span>
                    </div>
                    <p className="text-sm text-[#292344]/90 leading-relaxed">{fb.comment}</p>
                  </div>)}
              </div>}
          </div>
        </div>
      </div>
    </div>;
};
export {
  DoctorProfilePage
};
