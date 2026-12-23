import { useState } from "react";
import { Plus, Trash2, Printer, Save } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { DemoNoticeBanner } from "../../components/common/DemoNoticeBanner";
import { PrintDocumentModal } from "../../components/modals/PrintDocumentModal";
import { formatDate, getTodayISO } from "../../utils/formatters";
const DoctorPrescriptions = () => {
  const { currentUser, doctors, patients, prescriptions, createPrescription, showToast } = useHospital();
  const doctor = doctors.find((d) => d.id === currentUser?.linkedId) || doctors[0];
  const [patientId, setPatientId] = useState(patients[0]?.id || "");
  const [clinicalSummary, setClinicalSummary] = useState("");
  const [followUpDate, setFollowUpDate] = useState("2027-01-06");
  const [medications, setMedications] = useState([
    {
      name: "",
      dosage: "",
      frequency: "",
      duration: "",
      instructions: ""
    }
  ]);
  const [printRx, setPrintRx] = useState(null);
  const addMedRow = () => {
    setMedications((prev) => [
      ...prev,
      { name: "", dosage: "", frequency: "", duration: "", instructions: "" }
    ]);
  };
  const updateMed = (index, field, val) => {
    setMedications((prev) => prev.map((m, i) => i === index ? { ...m, [field]: val } : m));
  };
  const handleSave = (e) => {
    e.preventDefault();
    const patient = patients.find((p) => p.id === patientId);
    const validMeds = medications.filter((m) => m.name.trim() && m.dosage.trim());
    if (!patient || !clinicalSummary.trim() || validMeds.length === 0) {
      showToast("Select a patient, enter clinical summary, and include at least one sample medication.", "error");
      return;
    }
    createPrescription({
      patientId: patient.id,
      patientName: patient.name,
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorQualification: doctor.qualification,
      date: getTodayISO(),
      clinicalSummary: clinicalSummary.trim(),
      medications: validMeds,
      followUpDate: followUpDate || void 0
    });
    setClinicalSummary("");
    setMedications([{ name: "", dosage: "", frequency: "", duration: "", instructions: "" }]);
  };
  return <div className="space-y-6 animate-page-enter">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#292344]">Prescription Builder (Sample UI)</h1>
        <p className="text-sm text-[#77718A]">
          Compose sample demonstration medication sheets and print formatted documents.
        </p>
      </div>

      <DemoNoticeBanner message="Sample Clinical Demonstration Tool: This form creates fictional demonstration prescriptions stored locally in browser localStorage. It does not generate automated diagnoses or valid medical prescriptions." />

      <form onSubmit={handleSave} className="glass-card-strong rounded-2xl p-6 space-y-5">
        <h2 className="font-display text-base font-bold text-[#292344]">Create Sample Prescription</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Select Patient</label>
            <select
    value={patientId}
    onChange={(e) => setPatientId(e.target.value)}
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] text-sm bg-white/90 text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
              {patients.map((p) => <option key={p.id} value={p.id}>
                  {p.name} ({p.id})
                </option>)}
            </select>
          </div>
          <div>
            <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Follow-Up Date</label>
            <input
    type="date"
    value={followUpDate}
    onChange={(e) => setFollowUpDate(e.target.value)}
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Clinical Notes (Sample)</label>
            <input
    type="text"
    value={clinicalSummary}
    onChange={(e) => setClinicalSummary(e.target.value)}
    placeholder="e.g., Sample Demo Note: Nasal congestion follow-up plan"
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#292344]">Medications</span>
            <button
    type="button"
    onClick={addMedRow}
    className="inline-flex items-center gap-1 text-xs font-semibold text-[#6956A5] hover:underline"
  >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Medication Row</span>
            </button>
          </div>
          {medications.map((med, idx) => <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 p-3 rounded-xl bg-[#EDE9FE]/55 border border-[#E8E3F2]">
              <input
    type="text"
    placeholder="Medication name"
    value={med.name}
    onChange={(e) => updateMed(idx, "name", e.target.value)}
    className="px-2.5 py-1.5 rounded-lg border border-[#E8E3F2] bg-white text-xs text-[#292344] focus:outline-none focus:border-[#6956A5]"
  />
              <input
    type="text"
    placeholder="Dosage (e.g. 50 mcg)"
    value={med.dosage}
    onChange={(e) => updateMed(idx, "dosage", e.target.value)}
    className="px-2.5 py-1.5 rounded-lg border border-[#E8E3F2] bg-white text-xs text-[#292344] focus:outline-none focus:border-[#6956A5]"
  />
              <input
    type="text"
    placeholder="Frequency"
    value={med.frequency}
    onChange={(e) => updateMed(idx, "frequency", e.target.value)}
    className="px-2.5 py-1.5 rounded-lg border border-[#E8E3F2] bg-white text-xs text-[#292344] focus:outline-none focus:border-[#6956A5]"
  />
              <input
    type="text"
    placeholder="Duration"
    value={med.duration}
    onChange={(e) => updateMed(idx, "duration", e.target.value)}
    className="px-2.5 py-1.5 rounded-lg border border-[#E8E3F2] bg-white text-xs text-[#292344] focus:outline-none focus:border-[#6956A5]"
  />
              <div className="flex gap-1">
                <input
    type="text"
    placeholder="Instructions"
    value={med.instructions}
    onChange={(e) => updateMed(idx, "instructions", e.target.value)}
    className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-[#E8E3F2] bg-white text-xs text-[#292344] focus:outline-none focus:border-[#6956A5]"
  />
                {medications.length > 1 && <button
    type="button"
    onClick={() => setMedications((prev) => prev.filter((_, i) => i !== idx))}
    aria-label="Remove row"
    className="p-1.5 text-[#9892A6] hover:text-[#C94C5C]"
  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>}
              </div>
            </div>)}
        </div>

        <button
    type="submit"
    className="glass-pill-primary inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold"
  >
          <Save className="h-4 w-4" />
          <span>Save Sample Prescription</span>
        </button>
      </form>

      {
    /* Saved Prescriptions — Solid white ledger */
  }
      <div className="bg-white border border-[#E8E3F2] rounded-2xl p-6 space-y-4 shadow-[0_8px_32px_rgba(105,86,165,0.06)]">
        <h2 className="font-display text-base font-bold text-[#292344]">Issued Sample Prescriptions</h2>
        <div className="divide-y divide-[#E8E3F2]">
          {prescriptions.map((rx) => <div key={rx.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[#292344]">
                  {rx.patientName} <span className="font-mono text-xs text-[#6956A5]">({rx.id})</span>
                </p>
                <p className="text-xs text-[#77718A]">
                  {formatDate(rx.date)} · {rx.medications.length} medication(s) · {rx.clinicalSummary}
                </p>
              </div>
              <button
    type="button"
    onClick={() => setPrintRx(rx)}
    className="glass-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-[#292344] min-h-[40px]"
  >
                <Printer className="h-3.5 w-3.5 text-[#6956A5]" />
                <span>Print</span>
              </button>
            </div>)}
        </div>
      </div>

      <PrintDocumentModal isOpen={!!printRx} onClose={() => setPrintRx(null)} prescription={printRx} />
    </div>;
};
export {
  DoctorPrescriptions
};
