import { useState } from "react";
import { UserPlus } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { StatusBadge } from "../../components/common/StatusBadge";
const AdminStaff = () => {
  const { staff, addStaff, toggleStaffActive, updateStaffRole, showToast } = useHospital();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("receptionist");
  const [department, setDepartment] = useState("Front Desk");
  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      showToast("Name and email are required.", "error");
      return;
    }
    addStaff({
      name: name.trim(),
      email: email.trim(),
      role,
      department: department.trim(),
      active: true
    });
    setName("");
    setEmail("");
  };
  return <div className="space-y-6 animate-page-enter">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#292344]">Staff &amp; Role Management</h1>
        <p className="text-sm text-[#77718A] mt-0.5">
          Create receptionist, doctor, or administrator accounts, assign roles, and toggle access.
        </p>
      </div>

      <form onSubmit={handleAdd} className="glass-card-strong rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-base font-bold text-[#292344]">Add Staff Account</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
    type="text"
    placeholder="Full Name"
    value={name}
    onChange={(e) => setName(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          <input
    type="email"
    placeholder="Work Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          <select
    value={role}
    onChange={(e) => setRole(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-white/90 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
            <option value="receptionist">Receptionist</option>
            <option value="doctor">Doctor</option>
            <option value="admin">Administrator</option>
          </select>
          <input
    type="text"
    placeholder="Department"
    value={department}
    onChange={(e) => setDepartment(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
        </div>
        <button
    type="submit"
    className="glass-pill-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
  >
          <UserPlus className="h-4 w-4" />
          <span>Add Staff Account</span>
        </button>
      </form>

      <div className="bg-white border border-[#E8E3F2] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(105,86,165,0.06)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F3F0FA] border-b border-[#E8E3F2] text-xs text-[#77718A]">
              <tr>
                <th className="py-3.5 px-4 font-medium">Name</th>
                <th className="py-3.5 px-4 font-medium">Email</th>
                <th className="py-3.5 px-4 font-medium">Role</th>
                <th className="py-3.5 px-4 font-medium">Department</th>
                <th className="py-3.5 px-4 font-medium">Status</th>
                <th className="py-3.5 px-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E3F2]">
              {staff.map((member) => <tr key={member.id} className="hover:bg-[#FAF9FF] transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-[#292344]">{member.name}</td>
                  <td className="py-3.5 px-4 font-mono text-xs text-[#77718A]">{member.email}</td>
                  <td className="py-3.5 px-4">
                    <select
    value={member.role}
    onChange={(e) => updateStaffRole(member.id, e.target.value)}
    className="px-2.5 py-1.5 rounded-lg border border-[#E8E3F2] text-xs bg-[#FAF9FF] text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white"
  >
                      <option value="receptionist">Receptionist</option>
                      <option value="doctor">Doctor</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#77718A]">{member.department || "General"}</td>
                  <td className="py-3.5 px-4"><StatusBadge status={member.active ? "Active" : "Inactive"} /></td>
                  <td className="py-3.5 px-4 text-right">
                    <button
    type="button"
    onClick={() => toggleStaffActive(member.id)}
    className="text-xs font-semibold text-[#6956A5] hover:underline"
  >
                      {member.active ? "Deactivate" : "Activate"}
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
  AdminStaff
};
