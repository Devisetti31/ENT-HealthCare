import { useState } from "react";
import { Plus, Edit2 } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { StatusBadge } from "../../components/common/StatusBadge";
const AdminServices = () => {
  const { services, departments, doctors, addService, updateService, toggleServicePublished, showToast } = useHospital();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Ear");
  const [departmentId, setDepartmentId] = useState(departments[0]?.id || "dept-ear");
  const [summary, setSummary] = useState("");
  const [durationMinutes, setDurationMinutes] = useState("30");
  const openCreate = () => {
    setEditing(null);
    setName("");
    setCategory("Ear");
    setDepartmentId("dept-ear");
    setSummary("");
    setDurationMinutes("30");
    setShowForm(true);
  };
  const openEdit = (s) => {
    setEditing(s);
    setName(s.name);
    setCategory(s.category);
    setDepartmentId(s.departmentId);
    setSummary(s.summary);
    setDurationMinutes(String(s.durationMinutes));
    setShowForm(true);
  };
  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim() || !summary.trim()) {
      showToast("Service name and summary are required.", "error");
      return;
    }
    if (editing) {
      updateService(editing.id, {
        name: name.trim(),
        category,
        departmentId,
        summary: summary.trim(),
        durationMinutes: Number(durationMinutes) || 30
      });
    } else {
      addService({
        slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name: name.trim(),
        category,
        departmentId,
        summary: summary.trim(),
        overview: summary.trim(),
        symptoms: ["Evaluated during specialist clinical consultation"],
        causes: ["Determined via diagnostic exam"],
        diagnosticProcedures: ["Targeted ENT physical examination"],
        treatments: ["Individualized conservative or procedural care plan"],
        specialistDoctorId: doctors[0]?.id || "doc-1",
        durationMinutes: Number(durationMinutes) || 30,
        published: true
      });
    }
    setShowForm(false);
  };
  return <div className="space-y-6 animate-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#292344]">ENT Service Management</h1>
          <p className="text-sm text-[#77718A] mt-0.5">
            Manage the {services.length} clinical services across Ear, Nose, and Throat divisions.
          </p>
        </div>
        <button
    type="button"
    onClick={openCreate}
    className="glass-pill-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap shrink-0"
  >
          <Plus className="h-4 w-4" />
          <span>Add Service</span>
        </button>
      </div>

      {showForm && <form onSubmit={handleSave} className="glass-card-strong rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
    type="text"
    placeholder="Service Name *"
    value={name}
    onChange={(e) => setName(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-white/90 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
              <option value="Ear">Ear</option>
              <option value="Nose">Nose</option>
              <option value="Throat">Throat</option>
            </select>
            <input
    type="number"
    placeholder="Duration (min)"
    value={durationMinutes}
    onChange={(e) => setDurationMinutes(e.target.value)}
    className="px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <textarea
    rows={2}
    placeholder="Clinical Summary *"
    value={summary}
    onChange={(e) => setSummary(e.target.value)}
    className="sm:col-span-3 px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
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
              Save Service
            </button>
          </div>
        </form>}

      <div className="bg-white border border-[#E8E3F2] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(105,86,165,0.06)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F3F0FA] border-b border-[#E8E3F2] text-xs text-[#77718A]">
              <tr>
                <th className="py-3.5 px-4 font-medium">Service Name</th>
                <th className="py-3.5 px-4 font-medium">Category</th>
                <th className="py-3.5 px-4 font-medium">Duration</th>
                <th className="py-3.5 px-4 font-medium">Visibility</th>
                <th className="py-3.5 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E3F2]">
              {services.map((srv) => <tr key={srv.id} className="hover:bg-[#FAF9FF] transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-[#292344]">{srv.name}</td>
                  <td className="py-3.5 px-4 text-xs text-[#77718A]">{srv.category}</td>
                  <td className="py-3.5 px-4 text-xs text-[#77718A] tabular-nums">{srv.durationMinutes} min</td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={srv.published ? "Published" : "Draft"} />
                  </td>
                  <td className="py-3.5 px-4 text-right space-x-3 whitespace-nowrap">
                    <button
    type="button"
    onClick={() => toggleServicePublished(srv.id)}
    className="text-xs font-semibold text-[#292344] hover:text-[#6956A5] hover:underline"
  >
                      {srv.published ? "Unpublish" : "Publish"}
                    </button>
                    <button
    type="button"
    onClick={() => openEdit(srv)}
    aria-label={`Edit ${srv.name}`}
    className="text-xs font-semibold text-[#6956A5] hover:text-[#574591]"
  >
                      <Edit2 className="h-3.5 w-3.5 inline" />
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
  AdminServices
};
