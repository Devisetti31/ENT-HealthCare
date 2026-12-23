import { useState, useMemo } from "react";
import { Search, Plus } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { StatusBadge } from "../../components/common/StatusBadge";
const AdminPatients = () => {
  const { patients, addPatient, updatePatient, togglePatientStatus, showToast } = useHospital();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [viewPatient, setViewPatient] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("1990-01-01");
  const [gender, setGender] = useState("Female");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return patients.filter((p) => {
      const mQ = !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q);
      const mS = statusFilter === "all" || statusFilter === "active" && p.active || statusFilter === "inactive" && !p.active;
      return mQ && mS;
    });
  }, [patients, query, statusFilter]);
  const openCreate = () => {
    setEditing(null);
    setName("");
    setEmail("");
    setPhone("");
    setShowForm(true);
  };
  const openEdit = (p) => {
    setEditing(p);
    setName(p.name);
    setEmail(p.email);
    setPhone(p.phone);
    setDob(p.dob);
    setGender(p.gender);
    setShowForm(true);
  };
  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      showToast("Name, email, and phone are required.", "error");
      return;
    }
    if (editing) {
      updatePatient(editing.id, { name: name.trim(), email: email.trim(), phone: phone.trim(), dob, gender });
    } else {
      addPatient({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        dob,
        gender,
        address: "Hyderabad, Telangana",
        bloodGroup: "O+",
        emergencyContactName: "On File",
        emergencyContactPhone: phone.trim()
      });
    }
    setShowForm(false);
  };
  return <div className="space-y-6 animate-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#292344]">Patient Management</h1>
          <p className="text-sm text-[#77718A] mt-0.5">
            Search, inspect profiles, edit demographics, and toggle account status.
          </p>
        </div>
        <button
    type="button"
    onClick={openCreate}
    className="glass-pill-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap shrink-0"
  >
          <Plus className="h-4 w-4" />
          <span>Add Patient</span>
        </button>
      </div>

      <div className="glass-card-strong rounded-2xl p-4 flex flex-wrap gap-3">
        <div className="relative w-full sm:flex-1 sm:min-w-[220px] max-w-sm">
          <Search className="h-4 w-4 text-[#9892A6] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
    type="text"
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    placeholder="Search name or ID..."
    className="w-full pl-10 pr-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
        </div>
        <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-white/90 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
          <option value="all">All Statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {showForm && <form onSubmit={handleSave} className="glass-card-strong rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-base font-bold text-[#292344]">
            {editing ? `Edit ${editing.name}` : "Add Patient"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
    type="text"
    placeholder="Name"
    value={name}
    onChange={(e) => setName(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <input
    type="email"
    placeholder="Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <input
    type="tel"
    placeholder="Phone"
    value={phone}
    onChange={(e) => setPhone(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <input
    type="date"
    value={dob}
    onChange={(e) => setDob(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <select
    value={gender}
    onChange={(e) => setGender(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-white/90 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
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
              Save
            </button>
          </div>
        </form>}

      <div className="bg-white border border-[#E8E3F2] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(105,86,165,0.06)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F3F0FA] border-b border-[#E8E3F2] text-xs text-[#77718A]">
              <tr>
                <th className="py-3.5 px-4 font-medium">ID</th>
                <th className="py-3.5 px-4 font-medium">Patient</th>
                <th className="py-3.5 px-4 font-medium">Contact</th>
                <th className="py-3.5 px-4 font-medium">Status</th>
                <th className="py-3.5 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E3F2]">
              {filtered.map((p) => <tr key={p.id} className="hover:bg-[#FAF9FF] transition-colors">
                  <td className="py-3.5 px-4 font-mono text-xs font-semibold text-[#6956A5]">{p.id}</td>
                  <td className="py-3.5 px-4 font-semibold text-[#292344]">{p.name}</td>
                  <td className="py-3.5 px-4 text-xs text-[#77718A]">{p.phone} · {p.email}</td>
                  <td className="py-3.5 px-4"><StatusBadge status={p.active ? "Active" : "Inactive"} /></td>
                  <td className="py-3.5 px-4 text-right space-x-3 whitespace-nowrap">
                    <button type="button" onClick={() => setViewPatient(p)} className="text-xs font-semibold text-[#292344] hover:text-[#6956A5] hover:underline">Profile</button>
                    <button type="button" onClick={() => openEdit(p)} className="text-xs font-semibold text-[#6956A5] hover:underline">Edit</button>
                    <button type="button" onClick={() => togglePatientStatus(p.id)} className="text-xs font-semibold text-[#77718A] hover:text-[#292344] hover:underline">
                      {p.active ? "Deactivate" : "Activate"}
                    </button>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>

      {viewPatient && <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-[#292344]/35 backdrop-blur-sm p-4">
          <div className="glass-modal rounded-2xl max-w-md w-full max-h-[calc(100dvh-2rem)] overflow-y-auto p-5 sm:p-6 space-y-2.5 text-sm break-words">
            <h3 className="font-display text-lg font-bold text-[#292344]">{viewPatient.name}</h3>
            <p className="font-mono text-xs font-semibold text-[#6956A5]">{viewPatient.id}</p>
            <p className="text-[#292344]"><strong className="text-[#77718A] font-medium">DOB / Gender:</strong> {viewPatient.dob} · {viewPatient.gender}</p>
            <p className="text-[#292344]"><strong className="text-[#77718A] font-medium">Address:</strong> {viewPatient.address}</p>
            <p className="text-[#292344]"><strong className="text-[#77718A] font-medium">Emergency Contact:</strong> {viewPatient.emergencyContactName} ({viewPatient.emergencyContactPhone})</p>
            <div className="pt-3 flex justify-end">
              <button
    type="button"
    onClick={() => setViewPatient(null)}
    className="glass-pill-primary px-5 py-2 rounded-full text-sm font-semibold"
  >
                Close
              </button>
            </div>
          </div>
        </div>}
    </div>;
};
export {
  AdminPatients
};
