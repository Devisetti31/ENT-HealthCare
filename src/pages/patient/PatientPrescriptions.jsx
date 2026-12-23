import { useState } from "react";
import { Printer } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { DemoNoticeBanner } from "../../components/common/DemoNoticeBanner";
import { EmptyState } from "../../components/common/EmptyState";
import { PrintDocumentModal } from "../../components/modals/PrintDocumentModal";
import { formatDate } from "../../utils/formatters";
const PatientPrescriptions = () => {
  const { currentUser, prescriptions } = useHospital();
  const [printRx, setPrintRx] = useState(null);
  const myRx = prescriptions.filter((rx) => rx.patientId === currentUser?.linkedId);
  return <div className="space-y-6 animate-page-enter">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#292344]">Sample Prescriptions</h1>
        <p className="text-sm text-[#77718A]">
          Review sample clinical medication summaries and print formatted sheets.
        </p>
      </div>

      <DemoNoticeBanner message="Sample Demonstration Records Only: Prescriptions displayed below are fictional sample entries created for UI demonstration and must never be used as real medical recommendations." />

      {myRx.length === 0 ? <EmptyState
    title="No sample prescriptions on file"
    description="Sample prescriptions issued from the Doctor Portal will appear here."
  /> : <div className="space-y-4">
          {myRx.map((rx) => <div key={rx.id} className="bg-white border border-[#E8E3F2] rounded-2xl p-6 space-y-4 shadow-[0_8px_32px_rgba(105,86,165,0.06)]">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E8E3F2] pb-4">
                <div>
                  <p className="font-mono text-xs text-[#6956A5] font-semibold">
                    {rx.id} · Sample Demo Record
                  </p>
                  <h2 className="font-sans text-lg font-bold text-[#292344]">{rx.doctorName}</h2>
                  <p className="text-xs text-[#77718A]">
                    {rx.doctorQualification} · Issued {formatDate(rx.date)}
                  </p>
                </div>
                <button
    type="button"
    onClick={() => setPrintRx(rx)}
    className="glass-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-[#292344] min-h-[40px]"
  >
                  <Printer className="h-3.5 w-3.5 text-[#6956A5]" />
                  <span>Print Prescription</span>
                </button>
              </div>

              <p className="text-sm text-[#292344]">{rx.clinicalSummary}</p>

              <div className="overflow-x-auto border border-[#E8E3F2] rounded-xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F3F0FA] text-[#77718A] border-b border-[#E8E3F2]">
                    <tr>
                      <th className="py-2.5 px-3 font-medium">Medication (Sample)</th>
                      <th className="py-2.5 px-3 font-medium">Dosage</th>
                      <th className="py-2.5 px-3 font-medium">Frequency</th>
                      <th className="py-2.5 px-3 font-medium">Duration</th>
                      <th className="py-2.5 px-3 font-medium">Instructions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E3F2]">
                    {rx.medications.map((m, i) => <tr key={i} className="hover:bg-[#FAF9FF]">
                        <td className="py-2.5 px-3 font-semibold text-[#292344]">{m.name}</td>
                        <td className="py-2.5 px-3">{m.dosage}</td>
                        <td className="py-2.5 px-3">{m.frequency}</td>
                        <td className="py-2.5 px-3 tabular-nums">{m.duration}</td>
                        <td className="py-2.5 px-3 text-[#77718A]">{m.instructions}</td>
                      </tr>)}
                  </tbody>
                </table>
              </div>
            </div>)}
        </div>}

      <PrintDocumentModal isOpen={!!printRx} onClose={() => setPrintRx(null)} prescription={printRx} />
    </div>;
};
export {
  PatientPrescriptions
};
