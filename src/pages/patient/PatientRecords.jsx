import { useState, useMemo } from "react";
import { Upload, FileText, Trash2 } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { DemoNoticeBanner } from "../../components/common/DemoNoticeBanner";
import { EmptyState } from "../../components/common/EmptyState";
const CATEGORIES = [
  "Previous Prescriptions",
  "Lab Reports",
  "Hearing Test Reports",
  "Scan Reports"
];
const PatientRecords = () => {
  const { currentUser, medicalRecords, addMedicalRecord, deleteMedicalRecord, requestConfirm, showToast } = useHospital();
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Hearing Test Reports");
  const [notes, setNotes] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const myRecords = useMemo(
    () => medicalRecords.filter(
      (r) => r.patientId === currentUser?.linkedId && (categoryFilter === "All" || r.category === categoryFilter)
    ),
    [medicalRecords, currentUser, categoryFilter]
  );
  const handleUpload = (e) => {
    e.preventDefault();
    if (!currentUser || !title.trim() || !selectedFile) {
      showToast("Enter a document title and choose a local file.", "error");
      return;
    }
    const sizeKb = Math.max(1, Math.round(selectedFile.size / 1024));
    const sizeLabel = sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;
    const commitRecord = (dataUrl) => {
      addMedicalRecord({
        patientId: currentUser.linkedId,
        title: title.trim(),
        category,
        fileName: selectedFile.name,
        fileSize: sizeLabel,
        fileType: selectedFile.type || "application/octet-stream",
        dataUrl,
        notes: notes.trim() || void 0
      });
      setTitle("");
      setNotes("");
      setSelectedFile(null);
    };
    if (selectedFile.size < 512 * 1024) {
      const reader = new FileReader();
      reader.onload = () => commitRecord(typeof reader.result === "string" ? reader.result : void 0);
      reader.readAsDataURL(selectedFile);
    } else {
      commitRecord(void 0);
    }
  };
  return <div className="space-y-6 animate-page-enter">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#292344]">Medical Records UI</h1>
        <p className="text-sm text-[#77718A]">
          Select and organize local audiograms, sinus scan summaries, and lab files for demonstration.
        </p>
      </div>

      <DemoNoticeBanner message="Browser-Local File Demonstration: Uploaded documents remain solely inside your local browser session/localStorage. Do not upload sensitive personal health information; this demo does not provide encrypted medical record storage." />

      {
    /* Upload Form */
  }
      <form onSubmit={handleUpload} className="glass-card-strong rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-base font-bold text-[#292344]">Add Local Document</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Document Title</label>
            <input
    type="text"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    placeholder="e.g., Dec 2026 Audiogram"
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
          <div>
            <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Category</label>
            <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] text-sm bg-white/90 text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
              {CATEGORIES.map((c) => <option key={c} value={c}>
                  {c}
                </option>)}
            </select>
          </div>
          <div>
            <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Select File</label>
            <input
    type="file"
    accept=".pdf,.png,.jpg,.jpeg,.txt"
    onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
    className="w-full text-xs text-[#77718A] file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-[#EDE9FE] file:text-[#6956A5] file:font-semibold"
  />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <input
    type="text"
    value={notes}
    onChange={(e) => setNotes(e.target.value)}
    placeholder="Optional notes..."
    className="w-full sm:flex-1 px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          <button
    type="submit"
    className="glass-pill-primary inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold shrink-0"
  >
            <Upload className="h-4 w-4" />
            <span>Add Record</span>
          </button>
        </div>
      </form>

      {
    /* Filter Tabs */
  }
      <div className="flex flex-wrap gap-1.5">
        {["All", ...CATEGORIES].map((cat) => <button
    key={cat}
    type="button"
    onClick={() => setCategoryFilter(cat)}
    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${categoryFilter === cat ? "glass-pill-primary" : "glass-btn text-[#292344]"}`}
  >
            {cat}
          </button>)}
      </div>

      {
    /* Records List — Solid white cards for clinical readability */
  }
      {myRecords.length === 0 ? <EmptyState
    title="No documents in this category"
    description="Use the upload form above to attach a sample document from your device."
  /> : <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {myRecords.map((rec) => <div key={rec.id} className="bg-white border border-[#E8E3F2] rounded-2xl p-5 flex items-start justify-between gap-4 shadow-[0_8px_32px_rgba(105,86,165,0.06)]">
              <div className="flex items-start gap-3 min-w-0">
                <div className="h-10 w-10 rounded-xl bg-[#EDE9FE] text-[#6956A5] flex items-center justify-center shrink-0">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#6956A5]">{rec.category}</p>
                  <h3 className="font-sans text-sm font-bold text-[#292344] truncate">{rec.title}</h3>
                  <p className="text-xs text-[#77718A] font-mono truncate">
                    {rec.fileName} · {rec.fileSize} · {rec.uploadedAt}
                  </p>
                  {rec.notes && <p className="text-xs text-[#292344] mt-1">{rec.notes}</p>}
                  {rec.dataUrl && rec.fileType.startsWith("image/") && <img
    src={rec.dataUrl}
    alt={rec.title}
    className="mt-2 h-24 rounded-xl border border-[#E8E3F2] object-cover"
  />}
                </div>
              </div>
              <button
    type="button"
    aria-label={`Remove ${rec.title}`}
    onClick={() => requestConfirm({
      title: "Remove Demo Record",
      message: `Remove "${rec.title}" from your local records list?`,
      confirmLabel: "Remove",
      destructive: true,
      onConfirm: () => deleteMedicalRecord(rec.id)
    })}
    className="text-[#9892A6] hover:text-[#C94C5C] p-1"
  >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>)}
        </div>}
    </div>;
};
export {
  PatientRecords
};
