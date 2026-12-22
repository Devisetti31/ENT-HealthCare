import { SafeImage } from "./SafeImage";

const DIVISION_PHOTO_MAP = {
  Ear: {
    src: "/src/assets/images/ear_exam_clinical_1797935624021.jpg",
    alt: "ENT otologist performing a binocular microscopic ear examination",
    title: "Otology & Hearing Diagnostics"
  },
  Nose: {
    src: "/src/assets/images/nose_sinus_clinical_1797935623631.jpg",
    alt: "ENT rhinologist reviewing nasal sinus imaging with patient",
    title: "Rhinology & Sinus Care"
  },
  Throat: {
    src: "/src/assets/images/throat_larynx_clinical_1797935627199.jpg",
    alt: "Laryngology and voice endoscopy examination suite",
    title: "Laryngology, Voice & Sleep"
  }
};

const SERVICE_PHOTO_MAP = {
  "hearing-loss-treatment": {
    src: "/src/assets/images/service_audiometry_booth_1797937059578.jpg",
    alt: "Sound-treated audiometry testing booth with pure-tone diagnostic headphones",
    title: "Pure-Tone Audiometry Suite"
  },
  "ear-infection-treatment": {
    src: "/src/assets/images/service_pediatric_ent_1797937060386.jpg",
    alt: "Video otoscopy monitor showing eardrum examination for acute and pediatric ear infections",
    title: "Video Otoscopy & Middle Ear Bay"
  },
  "tinnitus-management": {
    src: "/src/assets/images/service_tinnitus_therapy.jpg",
    alt: "Audiology sound-therapy desk with acoustic headphones and waveform tablet",
    title: "Tinnitus Sound Therapy Suite"
  },
  "vertigo-and-balance-disorders": {
    src: "/src/assets/images/service_vertigo_balance_1797937059297.jpg",
    alt: "Vestibular balance diagnostic room with infrared videonystagmography goggles",
    title: "Vestibular & VNG Balance Lab"
  },
  "ear-wax-removal": {
    src: "/src/assets/images/service_ear_wax_1797938707157.jpg",
    alt: "ENT binocular surgical microscope and precision micro-suction unit for gentle ear wax removal",
    title: "Microscopic Cerumen Removal Suite"
  },
  "eardrum-treatment": {
    src: "/src/assets/images/service_eardrum_repair.jpg",
    alt: "Realistic 3D render of ear canal and tympanic membrane anatomy in an otology studio",
    title: "Tympanic Membrane & Otology Repair"
  },
  "hearing-aid-consultation": {
    src: "/src/assets/images/service_hearing_aid_1797938707480.jpg",
    alt: "Receiver-in-canal digital hearing aids paired with real-ear measurement audiogram verification",
    title: "Digital Hearing Aid Fitting Desk"
  },
  "cochlear-implant-consultation": {
    src: "/src/assets/images/service_cochlear_implant.jpg",
    alt: "3D studio render of a cochlear implant sound processor, electrode array, and glass cochlea model",
    title: "Cochlear Implant Consultation"
  },
  "sinusitis-treatment": {
    src: "/src/assets/images/service_endoscopic_sinus_1797937059685.jpg",
    alt: "Endoscopic sinus workstation displaying 3D paranasal sinus CT navigation",
    title: "Endoscopic Sinus & CT Navigation"
  },
  "nasal-allergy-treatment": {
    src: "/src/assets/images/service_nasal_allergy_1797938705128.jpg",
    alt: "Allergy skin-prick testing panel, allergen vials, and intranasal spray therapy workstation",
    title: "Allergy Diagnostics & Immunotherapy"
  },
  "deviated-nasal-septum": {
    src: "/src/assets/images/service_septoplasty_care_1797938706945.jpg",
    alt: "Coronal nasal septum CT scan monitor alongside sterile nasal speculums and rigid endoscope",
    title: "Septal Airway & CT Evaluation"
  },
  "nasal-polyps": {
    src: "/src/assets/images/service_nasal_polyps.jpg",
    alt: "Rhinology endoscopy workstation with rigid stainless-steel endoscope and HD monitor",
    title: "Sinus Polyp Endoscopy Suite"
  },
  "nosebleed-treatment": {
    src: "/src/assets/images/service_nosebleed_care.jpg",
    alt: "Modern ENT epistaxis treatment bay with sterile nasal instruments and LED exam light",
    title: "Nasal Care & Epistaxis Suite"
  },
  "nasal-obstruction": {
    src: "/src/assets/images/service_nasal_obstruction.jpg",
    alt: "Realistic 3D render of clear nasal airway and turbinate anatomy with airflow visualization",
    title: "Nasal Valve & Airway Assessment"
  },
  "rhinoplasty-consultation": {
    src: "/src/assets/images/service_rhinoplasty_planning.jpg",
    alt: "Functional rhinoplasty consultation desk showing 3D nasal profile planning and brass calipers",
    title: "Functional Rhinoplasty Planning"
  },
  "tonsillitis-treatment": {
    src: "/src/assets/images/service_tonsillitis_exam_1797938707368.jpg",
    alt: "ENT throat examination suite with illuminated headlight, mirrors, depressors, and rapid throat swab tubes",
    title: "Tonsil & Oropharyngeal Exam Suite"
  },
  "voice-disorders": {
    src: "/src/assets/images/service_voice_stroboscopy_1797937061415.jpg",
    alt: "Laryngology videostroboscopy tower displaying vocal fold vibration",
    title: "Videostroboscopy & Voice Studio"
  },
  "swallowing-disorders": {
    src: "/src/assets/images/service_swallowing_fees_1797938707449.jpg",
    alt: "Fiberoptic endoscopic evaluation of swallowing tower with calibrated dysphagia trial cups",
    title: "FEES Swallowing Evaluation Lab"
  },
  "throat-infections": {
    src: "/src/assets/images/service_throat_infections.jpg",
    alt: "ENT throat diagnostic station with sterile rapid swab tubes, mirror, and LED examination light",
    title: "Throat Diagnostics & Rapid Culture"
  },
  "sleep-apnea-evaluation": {
    src: "/src/assets/images/service_sleep_apnea_1797937059652.jpg",
    alt: "Private sleep airway and polysomnography diagnostic lounge",
    title: "Sleep Airway Telemetry Suite"
  },
  "snoring-treatment": {
    src: "/src/assets/images/service_snoring_treatment.jpg",
    alt: "3D studio render of a clear custom oral airway appliance beside a glass upper-airway sculpture",
    title: "Snoring & Oral Airway Appliance"
  },
  "laryngology-consultation": {
    src: "/src/assets/images/service_laryngology_consult.jpg",
    alt: "Modern laryngology voice consultation suite with video laryngoscopy tower and patient chair",
    title: "Laryngology & Vocal Fold Evaluation"
  }
};

const ClinicalIllustration = ({
  category,
  slug,
  title,
  mode = "service",
  priority = false,
  className = "w-full h-44"
}) => {
  const divisionEntry = DIVISION_PHOTO_MAP[category] || DIVISION_PHOTO_MAP.Ear;
  const entry =
    mode === "division"
      ? divisionEntry
      : (slug && SERVICE_PHOTO_MAP[slug]) || divisionEntry;

  return (
    <div className={`relative overflow-hidden rounded-xl border border-[#E8E3F2] bg-[#F3F0FA] ${className}`}>
      <SafeImage
        src={entry.src}
        alt={entry.alt}
        variant="landscape"
        priority={priority}
        width={880}
        height={657}
        fallbackTitle={title || entry.title}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
};

export {
  ClinicalIllustration
};
