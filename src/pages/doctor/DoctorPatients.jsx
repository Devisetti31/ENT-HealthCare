import { useState, useMemo } from "react";
import { Search, FileText } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { formatDate } from "../../utils/formatters";
const DoctorPatients = () => {
  const { patients, appointments, medicalRecords } = useHospital();
  const [query, setQuery] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(patients[0] || null);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return patients.filter(
      (p) => !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.email.toLowerCase().includes(q)
    );
  }, [patients, query]);
  const patientApts = selectedPatient ? appointments.filter((a) => a.patientId === selectedPatient.id) : [];
  const patientRecords = selectedPatient ? medicalRecords.filter((r) => r.patientId === selectedPatient.id) : [];
  return <div className="space-y-6 animate-page-enter">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#292344]">Patient Directory &amp; Charts</h1>
        <p className="text-sm text-[#77718A]">
          Inspect patient demographics, visit history, and patient-provided demonstration documents.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 min-w-0 glass-card-strong rounded-2xl p-4 space-y-4">
          <div className="relative">
            <Search className="h-4 w-4 text-[#77718A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
    type="text"
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    placeholder="Search patient name or ID..."
    className="w-full pl-10 pr-3 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
          <div className="divide-y divide-[#E8E3F2]/80 max-h-[480px] overflow-y-auto">
            {filtered.map((p) => <button
    key={p.id}
    type="button"
    onClick={() => setSelectedPatient(p)}
    className={`w-full text-left p-3 rounded-xl transition-colors ${selectedPatient?.id === p.id ? "bg-[#EDE9FE]/85 border border-[#A78BFA]/40" : "hover:bg-white/75"}`}
  >
                <p className="text-sm font-semibold text-[#292344]">{p.name}</p>
                <p className="text-xs text-[#77718A] font-mono">
                  {p.id} · {p.gender} · DOB {p.dob}
                </p>
              </button>)}
          </div>
        </div>

        <div className="lg:col-span-7 min-w-0 bg-white border border-[#E8E3F2] rounded-2xl p-5 sm:p-6 space-y-6 shadow-[0_8px_32px_rgba(105,86,165,0.06)]">
          {selectedPatient ? <>
              <div className="border-b border-[#E8E3F2] pb-4">
                <p className="font-mono text-xs text-[#6956A5] font-semibold">{selectedPatient.id}</p>
                <h2 className="font-display text-xl font-bold text-[#292344]">{selectedPatient.name}</h2>
                <p className="text-xs text-[#77718A] mt-1">
                  DOB: {formatDate(selectedPatient.dob)} · {selectedPatient.gender} · Blood Group {selectedPatient.bloodGroup}
                </p>
                <p className="text-xs text-[#292344] mt-1">
                  {selectedPatient.phone} · {selectedPatient.email}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#292344] mb-2">
                  Appointment History ({patientApts.length})
                </h3>
                {patientApts.length === 0 ? <p className="text-xs text-[#77718A]">No visits recorded.</p> : <div className="space-y-2 text-xs">
                    {patientApts.map((a) => <div key={a.id} className="p-3 rounded-xl bg-[#FAF9FF] border border-[#E8E3F2] flex flex-wrap items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-semibold text-[#292344]">{a.serviceName || a.departmentName}</p>
                          <p className="text-[#77718A]">{a.doctorName} · {formatDate(a.date)} {a.timeSlot}</p>
                        </div>
                        <span className="font-semibold text-[#6956A5]">{a.status}</span>
                      </div>)}
                  </div>}
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#292344] mb-2">
                  Patient-Provided Medical Records ({patientRecords.length})
                </h3>
                {patientRecords.length === 0 ? <p className="text-xs text-[#77718A]">No uploaded demonstration records.</p> : <div className="space-y-2">
                    {patientRecords.map((r) => <div key={r.id} className="p-3 rounded-xl border border-[#E8E3F2] flex items-center gap-3 text-xs">
                        <FileText className="h-4 w-4 text-[#6956A5] shrink-0" />
                        <div>
                          <p className="font-semibold text-[#292344]">{r.title}</p>
                          <p className="text-[#77718A]">{r.category} · {r.fileName} ({r.fileSize})</p>
                        </div>
                      </div>)}
                  </div>}
              </div>
            </> : <p className="text-sm text-[#77718A]">Select a patient to view chart details.</p>}
        </div>
      </div>
    </div>;
};
export {
  DoctorPatients
};
