import { useState } from "react";
import { Upload, Save, User } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
const PatientProfile = () => {
  const { currentUser, patients, updatePatient, showToast } = useHospital();
  const patient = patients.find((p) => p.id === currentUser?.linkedId);
  const [name, setName] = useState(patient?.name || "");
  const [dob, setDob] = useState(patient?.dob || "");
  const [gender, setGender] = useState(patient?.gender || "Female");
  const [phone, setPhone] = useState(patient?.phone || "");
  const [email, setEmail] = useState(patient?.email || "");
  const [address, setAddress] = useState(patient?.address || "");
  const [emergencyContactName, setEmergencyContactName] = useState(patient?.emergencyContactName || "");
  const [emergencyContactPhone, setEmergencyContactPhone] = useState(patient?.emergencyContactPhone || "");
  const [avatar, setAvatar] = useState(patient?.avatar || "");
  if (!patient) {
    return <p className="text-sm text-[#77718A]">Patient profile not found.</p>;
  }
  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024 * 2) {
      showToast("Please pick an image smaller than 2 MB.", "error");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatar(reader.result);
        updatePatient(patient.id, { avatar: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };
  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      showToast("Name, phone, and email are required.", "error");
      return;
    }
    updatePatient(patient.id, {
      name: name.trim(),
      dob,
      gender,
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      emergencyContactName: emergencyContactName.trim(),
      emergencyContactPhone: emergencyContactPhone.trim(),
      avatar
    });
  };
  return <div className="max-w-3xl space-y-6 animate-page-enter">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#292344]">My Patient Profile</h1>
        <p className="text-sm text-[#77718A]">
          Manage your contact details, emergency contact, and demo profile photo.
        </p>
      </div>

      <form onSubmit={handleSave} className="glass-card-strong rounded-2xl p-6 space-y-6">
        <div className="flex flex-wrap items-center gap-5 pb-5 border-b border-[#E8E3F2]/80">
          {avatar ? <img src={avatar} alt={name} className="h-20 w-20 rounded-2xl object-cover border border-white/90 shadow-xs" /> : <div className="h-20 w-20 rounded-2xl bg-[#EDE9FE]/85 border border-white/90 flex items-center justify-center text-[#6956A5] shadow-xs">
              <User className="h-8 w-8" />
            </div>}
          <div>
            <p className="text-sm font-semibold text-[#292344]">{patient.name}</p>
            <p className="text-xs font-mono text-[#77718A] mb-2">ID: {patient.id}</p>
            <label className="glass-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-[#292344] cursor-pointer min-h-[40px]">
              <Upload className="h-3.5 w-3.5 text-[#6956A5]" />
              <span>Upload Profile Photo</span>
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Full Name</label>
            <input
    type="text"
    value={name}
    onChange={(e) => setName(e.target.value)}
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
          <div>
            <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Date of Birth</label>
            <input
    type="date"
    value={dob}
    onChange={(e) => setDob(e.target.value)}
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
          <div>
            <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Gender</label>
            <select
    value={gender}
    onChange={(e) => setGender(e.target.value)}
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] text-sm bg-white/90 text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Phone Number</label>
            <input
    type="tel"
    value={phone}
    onChange={(e) => setPhone(e.target.value)}
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Email Address</label>
            <input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Home Address</label>
            <input
    type="text"
    value={address}
    onChange={(e) => setAddress(e.target.value)}
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
          <div>
            <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Emergency Contact Name</label>
            <input
    type="text"
    value={emergencyContactName}
    onChange={(e) => setEmergencyContactName(e.target.value)}
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
          <div>
            <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Emergency Contact Phone</label>
            <input
    type="tel"
    value={emergencyContactPhone}
    onChange={(e) => setEmergencyContactPhone(e.target.value)}
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
        </div>

        <button
    type="submit"
    className="glass-pill-primary inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold"
  >
          <Save className="h-4 w-4" />
          <span>Save Profile Changes</span>
        </button>
      </form>
    </div>;
};
export {
  PatientProfile
};
