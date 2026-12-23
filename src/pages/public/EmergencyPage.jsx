import { Link } from "react-router-dom";
import { PhoneCall, AlertTriangle, MapPin, Clock, Calendar, ExternalLink } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { getHospitalMapsUrl } from "../../utils/maps";
import { getTelUrl } from "../../utils/contact";
const EmergencyPage = () => {
  const { siteContent } = useHospital();
  return <div className="max-w-[1000px] mx-auto px-4 sm:px-6 py-12 space-y-8 animate-page-enter">
      <div className="bg-[#C94C5C]/95 backdrop-blur-md text-white rounded-[24px] p-6 sm:p-10 space-y-4 shadow-[0_14px_36px_rgba(201,76,92,0.22)] border border-white/20">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-100">
          <AlertTriangle className="h-4 w-4" />
          <span>24/7 Urgent ENT Care · Distinct From Routine Appointment Booking</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">
          ENT Emergency Triage &amp; Immediate Guidance
        </h1>
        <p className="text-rose-50 text-sm sm:text-base leading-relaxed max-w-2xl">
          If you or someone nearby is experiencing severe airway distress, choking, uncontrolled bleeding, or facial trauma, call India emergency services (108 / 112) or proceed directly to the nearest emergency department immediately.
        </p>
        <div className="pt-2 flex flex-wrap items-center gap-4">
          <a
    href={getTelUrl(siteContent.emergencyPhone)}
    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-[#C94C5C] text-sm font-bold hover:bg-rose-50 transition-colors shadow-sm w-full sm:w-auto text-center"
  >
            <PhoneCall className="h-4 w-4" />
            <span>ENT Triage Desk: {siteContent.emergencyPhone}</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#292344]">
            When to Seek Immediate Emergency ENT Attention
          </h2>
          <ul className="space-y-2.5 text-sm text-[#292344]">
            <li>• Difficulty breathing, noisy high-pitched inhalation (stridor), or inability to swallow saliva</li>
            <li>• Heavy nosebleed (epistaxis) that persists after 20 minutes of continuous firm nasal pinching</li>
            <li>• Sudden unilateral hearing loss developing within 24–72 hours</li>
            <li>• Suspected button battery or sharp foreign object in the ear, nose, or throat</li>
            <li>• Severe neck swelling, high fever with muffled voice, or facial/nasal fracture trauma</li>
          </ul>
        </div>

        <div className="glass-card p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#292344]">
            Hospital Emergency Bay Location
          </h2>
          <div className="space-y-3 text-sm text-[#292344]">
            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-[#6956A5] mt-0.5 shrink-0" />
              <a
    href={getHospitalMapsUrl(siteContent.address)}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Locate ${siteContent.address} on Google Maps`}
    className="group inline-flex items-start gap-1.5 hover:text-[#6956A5] transition-colors"
  >
                <span className="group-hover:underline underline-offset-2">
                  {siteContent.address} — Ground Floor Urgent Triage Entrance (Road No. 12, Banjara Hills)
                </span>
                <ExternalLink className="h-3.5 w-3.5 mt-1 shrink-0 text-[#6956A5]/80 group-hover:text-[#6956A5]" />
              </a>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="h-4 w-4 text-[#6956A5] mt-0.5 shrink-0" />
              <span>{siteContent.emergencyHours}</span>
            </div>
          </div>
          <div className="pt-4 border-t border-[#E8E3F2]/80">
            <p className="text-xs text-[#77718A] mb-3">
              For non-urgent sinus, chronic ear wax, routine hearing checks, or snoring consultations, please use standard appointment scheduling:
            </p>
            <Link
    to="/book-appointment"
    className="glass-pill-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
  >
              <Calendar className="h-4 w-4" />
              <span>Schedule Routine Appointment</span>
            </Link>
          </div>
        </div>
      </div>
    </div>;
};
export {
  EmergencyPage
};
