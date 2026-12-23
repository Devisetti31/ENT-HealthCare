import { useState, useMemo } from "react";
import { Search, UserPlus, Edit2 } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
const ReceptionistPatients = () => {
  const { patients, addPatient, updatePatient, showToast } = useHospital();
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [dob, setDob] = useState("1990-01-01");
  const [gender, setGender] = useState("Female");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [bloodGroup, setBloodGroup] = useState("O+");
  const [emergencyName, setEmergencyName] = useState("");
  const [emergencyPhone, setEmergencyPhone] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return patients.filter(
      (p) => !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.phone.toLowerCase().includes(q)
    );
  }, [patients, query]);
  const openCreate = () => {
    setEditing(null);
    setName("");
    setDob("1990-01-01");
    setGender("Female");
    setPhone("");
    setEmail("");
    setAddress("");
    setBloodGroup("O+");
    setEmergencyName("");
    setEmergencyPhone("");
    setShowForm(true);
  };
  const openEdit = (p) => {
    setEditing(p);
    setName(p.name);
    setDob(p.dob);
    setGender(p.gender);
    setPhone(p.phone);
    setEmail(p.email);
    setAddress(p.address);
    setBloodGroup(p.bloodGroup);
    setEmergencyName(p.emergencyContactName);
    setEmergencyPhone(p.emergencyContactPhone);
    setShowForm(true);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      showToast("Name, phone, and email are required.", "error");
      return;
    }
    if (editing) {
      updatePatient(editing.id, {
        name: name.trim(),
        dob,
        gender,
        phone: phone.trim(),
        email: email.trim(),
        address: address.trim(),
        bloodGroup,
        emergencyContactName: emergencyName.trim(),
        emergencyContactPhone: emergencyPhone.trim()
      });
    } else {
      addPatient({
        name: name.trim(),
        dob,
        gender,
        phone: phone.trim(),
        email: email.trim(),
        address: address.trim() || "Hyderabad, Telangana",
        bloodGroup,
        emergencyContactName: emergencyName.trim() || "On File",
        emergencyContactPhone: emergencyPhone.trim() || phone.trim()
      });
    }
    setShowForm(false);
  };
  return <div className="space-y-6 animate-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#292344]">Patient Intake &amp; Registration</h1>
          <p className="text-sm text-[#77718A]">
            Register walk-in patients with automatic Patient IDs, edit contact info, and search records.
          </p>
        </div>
        <button
    type="button"
    onClick={openCreate}
    className="glass-pill-primary inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap shrink-0"
  >
          <UserPlus className="h-4 w-4" />
          <span>Register New Patient</span>
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="h-4 w-4 text-[#77718A] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
    type="text"
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    placeholder="Search by patient ID, name, or phone..."
    className="w-full pl-10 pr-3 py-2 rounded-xl border border-white/85 bg-white/75 backdrop-blur-md text-sm text-[#292344] shadow-[0_4px_16px_rgba(105,86,165,0.06)] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
      </div>

      {showForm && <form onSubmit={handleSubmit} className="glass-card-strong rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#292344]">
            {editing ? `Edit Patient ${editing.id}` : "Register New Patient (Auto-Generates PAT-ID)"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <input
    type="text"
    placeholder="Full Name *"
    value={name}
    onChange={(e) => setName(e.target.value)}
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <input
    type="tel"
    placeholder="Phone Number *"
    value={phone}
    onChange={(e) => setPhone(e.target.value)}
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <input
    type="email"
    placeholder="Email *"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <input
    type="date"
    value={dob}
    onChange={(e) => setDob(e.target.value)}
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <select
    value={gender}
    onChange={(e) => setGender(e.target.value)}
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] text-sm bg-white/90 text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
            <input
    type="text"
    placeholder="Blood Group (e.g. O+)"
    value={bloodGroup}
    onChange={(e) => setBloodGroup(e.target.value)}
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <input
    type="text"
    placeholder="Address"
    value={address}
    onChange={(e) => setAddress(e.target.value)}
    className="sm:col-span-2 px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <input
    type="text"
    placeholder="Emergency Contact Name"
    value={emergencyName}
    onChange={(e) => setEmergencyName(e.target.value)}
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
          <div className="flex justify-end gap-2">
            <button
    type="button"
    onClick={() => setShowForm(false)}
    className="glass-btn px-4 py-2 rounded-full text-sm text-[#292344]"
  >
              Cancel
            </button>
            <button
    type="submit"
    className="glass-pill-primary px-5 py-2 rounded-full text-sm font-semibold"
  >
              {editing ? "Save Patient Changes" : "Create Patient Record"}
            </button>
          </div>
        </form>}

      <div className="bg-white border border-[#E8E3F2] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(105,86,165,0.06)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F3F0FA] border-b border-[#E8E3F2] text-xs text-[#77718A]">
              <tr>
                <th className="py-3 px-4 font-medium">Patient ID</th>
                <th className="py-3 px-4 font-medium">Name</th>
                <th className="py-3 px-4 font-medium">DOB / Gender</th>
                <th className="py-3 px-4 font-medium">Phone &amp; Email</th>
                <th className="py-3 px-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E3F2]">
              {filtered.map((p) => <tr key={p.id} className="hover:bg-[#FAF9FF] transition-colors">
                  <td className="py-3 px-4 font-mono text-xs font-semibold text-[#6956A5]">{p.id}</td>
                  <td className="py-3 px-4 font-semibold text-[#292344]">{p.name}</td>
                  <td className="py-3 px-4 text-xs text-[#77718A]">
                    {p.dob} · {p.gender}
                  </td>
                  <td className="py-3 px-4 text-xs">
                    <p className="text-[#292344]">{p.phone}</p>
                    <p className="text-[#77718A]">{p.email}</p>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
    type="button"
    onClick={() => openEdit(p)}
    className="inline-flex items-center gap-1 text-xs font-semibold text-[#6956A5] hover:underline"
  >
                      <Edit2 className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>;
};
export {
  ReceptionistPatients
};
