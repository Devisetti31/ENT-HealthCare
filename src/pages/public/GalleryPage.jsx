import { useState } from "react";
import { SafeImage } from "../../components/common/SafeImage";

const GALLERY_ITEMS = [
  {
    id: "gal-1",
    category: "Hyderabad Campus",
    wing: "Block A \xB7 Ground Atrium",
    title: "Banjara Hills Reception & Concierge Atrium",
    caption: "Calm daylight-filled patient arrival lounge on Road No. 12, Banjara Hills, Hyderabad with express digital check-in.",
    image: "/src/assets/images/hero_ent_hospital_1797933773700.jpg",
    alt: "Modern daylight-filled ENT hospital reception and patient concierge atrium"
  },
  {
    id: "gal-2",
    category: "Diagnostic Suites",
    wing: "Block A \xB7 Level 2",
    title: "ISO-Calibrated Acoustic Audiometry Booths",
    caption: "Double-walled sound isolation chambers engineered for pure-tone, speech-in-noise, and pediatric play audiometry.",
    image: "/src/assets/images/service_audiometry_booth_1797937059578.jpg",
    alt: "Double-walled sound isolation audiometry testing booth with diagnostic headphones"
  },
  {
    id: "gal-3",
    category: "Surgical & Equipment",
    wing: "Block B \xB7 Level 2",
    title: "3D Stereotactic Sinus Navigation Workstation",
    caption: "Image-guided functional endoscopic sinus system pairing low-dose sinus CT mapping with micro-debrider precision.",
    image: "/src/assets/images/service_endoscopic_sinus_1797937059685.jpg",
    alt: "Endoscopic sinus workstation displaying 3D paranasal sinus CT navigation"
  },
  {
    id: "gal-4",
    category: "Diagnostic Suites",
    wing: "Block A \xB7 Level 3",
    title: "High-Definition Voice Videostroboscopy Bay",
    caption: "Dedicated laryngology studio for vocal fold vibration analysis, acoustic voice profiling, and FEES swallowing trials.",
    image: "/src/assets/images/service_voice_stroboscopy_1797937061415.jpg",
    alt: "High-definition voice videostroboscopy tower inside a laryngology studio"
  },
  {
    id: "gal-5",
    category: "Surgical & Equipment",
    wing: "Block A \xB7 Level 3",
    title: "Binocular Otology Microsurgery Suite",
    caption: "ZEISS-grade optical magnification and dual-screen otology instrumentation for tympanoplasty and cochlear implant procedures.",
    image: "/src/assets/images/equipment_ent_suite_1797933774280.jpg",
    alt: "Modern binocular otology microsurgery and ENT equipment suite"
  },
  {
    id: "gal-6",
    category: "Treatment Environment",
    wing: "Block C \xB7 Level 1",
    title: "Pediatric Sensory-Friendly ENT Wing",
    caption: "Quiet, child-reassuring examination bays designed for gentle video otoscopy and pediatric middle-ear assessments.",
    image: "/src/assets/images/service_pediatric_ent_1797937060386.jpg",
    alt: "Pediatric sensory-friendly ENT video otoscopy examination suite"
  },
  {
    id: "gal-7",
    category: "Treatment Environment",
    wing: "Block B \xB7 Level 3",
    title: "Sleep Airway & Polysomnography Suites",
    caption: "Private overnight sleep rooms and home-telemetry dispatch desk for comprehensive snoring and sleep apnea testing.",
    image: "/src/assets/images/service_sleep_apnea_1797937059652.jpg",
    alt: "Private sleep airway and polysomnography diagnostic lounge"
  },
  {
    id: "gal-8",
    category: "Hyderabad Campus",
    wing: "Block C \xB7 Ground Entrance",
    title: "24/7 Urgent ENT & Airway Triage Bay",
    caption: "Dedicated ground-floor emergency entrance off Road No. 12 with immediate fiberoptic airway and epistaxis stabilization gear.",
    image: "/src/assets/images/gallery_emergency_triage.jpg",
    alt: "Spotless 24/7 modern urgent ENT and airway triage bay with endoscopy cart"
  }
];

const GalleryPage = () => {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Hyderabad Campus", "Diagnostic Suites", "Surgical & Equipment", "Treatment Environment"];
  const visible = filter === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);
  return <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 space-y-8 animate-page-enter">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#6956A5] mb-2">
          Banjara Hills, Hyderabad Campus
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#292344] mb-3">
          Hospital Facilities &amp; Clinical Gallery
        </h1>
        <p className="text-[#77718A]">
          Explore our Banjara Hills, Hyderabad diagnostic bays, outpatient procedure suites, and specialist blocks.
        </p>
      </div>

      <div className="glass-card-strong flex flex-wrap gap-1.5 p-1.5 w-fit">
        {categories.map((cat) => <button
    key={cat}
    type="button"
    onClick={() => setFilter(cat)}
    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${filter === cat ? "bg-[#6956A5] text-white shadow-xs" : "text-[#292344] hover:text-[#6956A5] hover:bg-white/60"}`}
  >
            {cat}
          </button>)}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((item, idx) => <div
    key={item.id}
    className="group glass-card glass-card-interactive overflow-hidden flex flex-col"
  >
            <div className="h-52 overflow-hidden border-b border-[#E8E3F2]/80 bg-[#F3F0FA]">
              <SafeImage
                src={item.image}
                alt={item.alt}
                variant="landscape"
                priority={idx < 3}
                width={880}
                height={587}
                fallbackTitle={item.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <p className="text-xs font-semibold text-[#6956A5]">{item.category}</p>
                <p className="text-[11px] font-mono text-[#77718A]">{item.wing}</p>
              </div>
              <h2 className="font-sans text-base font-bold text-[#292344] mb-1.5">{item.title}</h2>
              <p className="text-sm text-[#77718A] leading-relaxed">{item.caption}</p>
            </div>
          </div>)}
      </div>
    </div>;
};

export {
  GalleryPage
};
