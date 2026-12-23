import { useState } from "react";
import { Plus, Edit2, Trash2, Upload } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { SafeImage } from "../../components/common/SafeImage";
import { StatusBadge } from "../../components/common/StatusBadge";
import { formatCurrency } from "../../utils/formatters";
const AdminDoctors = () => {
  const {
    doctors,
    departments,
    addDoctor,
    updateDoctor,
    deleteDoctor,
    toggleDoctorActive,
    requestConfirm,
    showToast
  } = useHospital();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [name, setName] = useState("");
  const [qualification, setQualification] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [departmentId, setDepartmentId] = useState(departments[0]?.id || "dept-ear");
  const [experienceYears, setExperienceYears] = useState("10");
  const [consultationFee, setConsultationFee] = useState("1200");
  const [avatar, setAvatar] = useState("");
  const [bio, setBio] = useState("");
  const openCreate = () => {
    setEditing(null);
    setName("");
    setQualification("MS (ENT), Otolaryngology");
    setSpecialization("ENT Specialist");
    setDepartmentId(departments[0]?.id || "dept-ear");
    setExperienceYears("10");
    setConsultationFee("1200");
    setAvatar("");
    setBio("");
    setShowForm(true);
  };
  const openEdit = (d) => {
    setEditing(d);
    setName(d.name);
    setQualification(d.qualification);
    setSpecialization(d.specialization);
    setDepartmentId(d.departmentId);
    setExperienceYears(String(d.experienceYears));
    setConsultationFee(String(d.consultationFee));
    setAvatar(d.avatar);
    setBio(d.bio);
    setShowForm(true);
  };
  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setAvatar(reader.result);
    };
    reader.readAsDataURL(file);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !specialization.trim()) {
      showToast("Doctor name and specialization are required.", "error");
      return;
    }
    const exp = Number(experienceYears) || 5;
    const fee = Number(consultationFee) || 1200;
    if (editing) {
      updateDoctor(editing.id, {
        name: name.trim(),
        qualification: qualification.trim(),
        specialization: specialization.trim(),
        departmentId,
        experienceYears: exp,
        consultationFee: fee,
        avatar,
        bio: bio.trim() || editing.bio
      });
    } else {
      addDoctor({
        name: name.trim(),
        qualification: qualification.trim(),
        specialization: specialization.trim(),
        departmentId,
        experienceYears: exp,
        consultationFee: fee,
        availableDays: ["Monday", "Wednesday", "Friday"],
        consultationHours: "09:00 AM - 04:00 PM",
        timeSlots: ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM"],
        unavailableDates: [],
        active: true,
        languages: ["English", "Telugu", "Hindi"],
        location: "Banjara Hills Campus, Hyderabad",
        bio: bio.trim() || "Board-certified ENT specialist at Aurelia ENT Hospital, Hyderabad.",
        education: [qualification.trim()],
        avatar
      });
    }
    setShowForm(false);
  };
  return <div className="space-y-6 animate-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#292344]">Doctor Management</h1>
          <p className="text-sm text-[#77718A] mt-0.5">
            Add specialists, update fees and qualifications, upload photos, or toggle active booking status.
          </p>
        </div>
        <button
    type="button"
    onClick={openCreate}
    className="glass-pill-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap shrink-0"
  >
          <Plus className="h-4 w-4" />
          <span>Add Doctor</span>
        </button>
      </div>

      {showForm && <form onSubmit={handleSubmit} className="glass-card-strong rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#292344]">
            {editing ? `Edit ${editing.name}` : "Add ENT Specialist"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <input
    type="text"
    placeholder="Doctor Name *"
    value={name}
    onChange={(e) => setName(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <input
    type="text"
    placeholder="Qualification *"
    value={qualification}
    onChange={(e) => setQualification(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <input
    type="text"
    placeholder="Specialization *"
    value={specialization}
    onChange={(e) => setSpecialization(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <select
    value={departmentId}
    onChange={(e) => setDepartmentId(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-white/90 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
              {departments.map((d) => <option key={d.id} value={d.id}>
                  {d.name}
                </option>)}
            </select>
            <input
    type="number"
    placeholder="Experience (Years)"
    value={experienceYears}
    onChange={(e) => setExperienceYears(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <input
    type="number"
    placeholder="Fee (₹)"
    value={consultationFee}
    onChange={(e) => setConsultationFee(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <div className="sm:col-span-2">
              <textarea
    rows={2}
    placeholder="Biography..."
    value={bio}
    onChange={(e) => setBio(e.target.value)}
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <label className="glass-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-[#292344] cursor-pointer min-h-[40px]">
                <Upload className="h-3.5 w-3.5 text-[#6956A5]" />
                <span>Upload Photo</span>
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              </label>
              {avatar && <span className="text-xs font-medium text-[#23866A]">Photo attached</span>}
            </div>
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            <button
    type="button"
    onClick={() => setShowForm(false)}
    className="glass-btn px-4 py-2 rounded-full text-sm font-semibold text-[#292344] min-h-[40px]"
  >
              Cancel
            </button>
            <button
    type="submit"
    className="glass-pill-primary px-5 py-2 rounded-full text-sm font-semibold"
  >
              {editing ? "Update Doctor" : "Save Doctor"}
            </button>
          </div>
        </form>}

      <div className="bg-white border border-[#E8E3F2] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(105,86,165,0.06)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F3F0FA] border-b border-[#E8E3F2] text-xs text-[#77718A]">
              <tr>
                <th className="py-3.5 px-4 font-medium">Specialist</th>
                <th className="py-3.5 px-4 font-medium">Department</th>
                <th className="py-3.5 px-4 font-medium">Experience</th>
                <th className="py-3.5 px-4 font-medium">Fee</th>
                <th className="py-3.5 px-4 font-medium">Status</th>
                <th className="py-3.5 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E3F2]">
              {doctors.map((doc) => {
    const dept = departments.find((d) => d.id === doc.departmentId);
    return <tr key={doc.id} className="hover:bg-[#FAF9FF] transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <SafeImage
      src={doc.avatar}
      alt={doc.name}
      fallbackTitle={doc.name}
      className="h-10 w-10 rounded-xl object-cover object-top shrink-0 border border-[#E8E3F2]"
    />
                        <div>
                          <p className="font-semibold text-[#292344]">{doc.name}</p>
                          <p className="text-xs text-[#77718A]">{doc.specialization}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#292344]">{dept?.name}</td>
                    <td className="py-3.5 px-4 text-xs text-[#77718A] tabular-nums">{doc.experienceYears} yrs</td>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#292344] tabular-nums">
                      {formatCurrency(doc.consultationFee)}
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={doc.active ? "Active" : "Inactive"} />
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-3 whitespace-nowrap">
                      <button
      type="button"
      onClick={() => toggleDoctorActive(doc.id)}
      className="text-xs font-semibold text-[#292344] hover:text-[#6956A5] hover:underline"
    >
                        {doc.active ? "Deactivate" : "Activate"}
                      </button>
                      <button
      type="button"
      onClick={() => openEdit(doc)}
      aria-label={`Edit ${doc.name}`}
      className="text-xs font-semibold text-[#6956A5] hover:text-[#574591]"
    >
                        <Edit2 className="h-3.5 w-3.5 inline" />
                      </button>
                      <button
      type="button"
      aria-label={`Delete ${doc.name}`}
      onClick={() => requestConfirm({
        title: "Delete Specialist",
        message: `Remove ${doc.name} from the hospital directory?`,
        confirmLabel: "Delete",
        destructive: true,
        onConfirm: () => deleteDoctor(doc.id)
      })}
      className="text-xs font-semibold text-[#C94C5C] hover:opacity-80"
    >
                        <Trash2 className="h-3.5 w-3.5 inline" />
                      </button>
                    </td>
                  </tr>;
  })}
            </tbody>
          </table>
        </div>
      </div>
    </div>;
};
export {
  AdminDoctors
};
