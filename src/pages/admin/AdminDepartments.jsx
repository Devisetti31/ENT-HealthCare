import { useState } from "react";
import { Plus, Trash2, Edit2 } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
const AdminDepartments = () => {
  const { departments, doctors, addDepartment, updateDepartment, deleteDepartment, requestConfirm, showToast } = useHospital();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [name, setName] = useState("");
  const [shortTitle, setShortTitle] = useState("");
  const [floorLocation, setFloorLocation] = useState("");
  const [headDoctorId, setHeadDoctorId] = useState(doctors[0]?.id || "doc-1");
  const [description, setDescription] = useState("");
  const openCreate = () => {
    setEditing(null);
    setName("");
    setShortTitle("");
    setFloorLocation("Block A, Level 2 \xB7 Banjara Hills");
    setHeadDoctorId(doctors[0]?.id || "doc-1");
    setDescription("");
    setShowForm(true);
  };
  const openEdit = (d) => {
    setEditing(d);
    setName(d.name);
    setShortTitle(d.shortTitle);
    setFloorLocation(d.floorLocation);
    setHeadDoctorId(d.headDoctorId);
    setDescription(d.description);
    setShowForm(true);
  };
  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim() || !shortTitle.trim()) {
      showToast("Department name and short title are required.", "error");
      return;
    }
    if (editing) {
      updateDepartment(editing.id, { name: name.trim(), shortTitle: shortTitle.trim(), floorLocation, headDoctorId, description });
    } else {
      addDepartment({
        name: name.trim(),
        slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        shortTitle: shortTitle.trim(),
        floorLocation,
        headDoctorId,
        description: description.trim() || "Specialized ENT clinical department."
      });
    }
    setShowForm(false);
  };
  return <div className="space-y-6 animate-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#292344]">Department Management</h1>
          <p className="text-sm text-[#77718A] mt-0.5">
            Manage ENT divisions, clinic wings, and department head assignments.
          </p>
        </div>
        <button
    type="button"
    onClick={openCreate}
    className="glass-pill-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap shrink-0"
  >
          <Plus className="h-4 w-4" />
          <span>Add Department</span>
        </button>
      </div>

      {showForm && <form onSubmit={handleSave} className="glass-card-strong rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
    type="text"
    placeholder="Department Name *"
    value={name}
    onChange={(e) => setName(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <input
    type="text"
    placeholder="Short Title *"
    value={shortTitle}
    onChange={(e) => setShortTitle(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <input
    type="text"
    placeholder="Floor / Wing"
    value={floorLocation}
    onChange={(e) => setFloorLocation(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <select
    value={headDoctorId}
    onChange={(e) => setHeadDoctorId(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-white/90 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
              {doctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
            <textarea
    rows={2}
    placeholder="Description..."
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    className="sm:col-span-2 px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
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
              Save Department
            </button>
          </div>
        </form>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {departments.map((dept) => {
    const head = doctors.find((d) => d.id === dept.headDoctorId);
    return <div key={dept.id} className="glass-card rounded-2xl p-6 space-y-3 hover:border-[#A78BFA]/70 transition-colors">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-[#6956A5]">{dept.floorLocation}</p>
                  <h2 className="font-display text-lg font-bold text-[#292344] mt-0.5">{dept.name}</h2>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
      type="button"
      onClick={() => openEdit(dept)}
      aria-label={`Edit ${dept.name}`}
      className="text-[#6956A5] hover:bg-[#EDE9FE]/80 p-1.5 rounded-lg transition-colors"
    >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button
      type="button"
      aria-label={`Delete ${dept.name}`}
      onClick={() => requestConfirm({
        title: "Delete Department",
        message: `Delete "${dept.name}"?`,
        confirmLabel: "Delete",
        destructive: true,
        onConfirm: () => deleteDepartment(dept.id)
      })}
      className="text-[#C94C5C] hover:bg-red-50/80 p-1.5 rounded-lg transition-colors"
    >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-[#77718A] leading-relaxed">{dept.description}</p>
              <p className="text-xs text-[#77718A] pt-1 border-t border-[#E8E3F2]/80">
                Department Lead: <strong className="text-[#292344]">{head?.name || "Unassigned"}</strong>
              </p>
            </div>;
  })}
      </div>
    </div>;
};
export {
  AdminDepartments
};
