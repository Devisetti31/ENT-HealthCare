import { useState } from "react";
import { Plus, Printer } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { StatusBadge } from "../../components/common/StatusBadge";
import { PrintDocumentModal } from "../../components/modals/PrintDocumentModal";
import { formatCurrency, formatDate } from "../../utils/formatters";
const ReceptionistBilling = () => {
  const { patients, doctors, invoices, createInvoice, payInvoice, showToast } = useHospital();
  const [showNew, setShowNew] = useState(false);
  const [patientId, setPatientId] = useState(patients[0]?.id || "");
  const [doctorName, setDoctorName] = useState(doctors[0]?.name || "");
  const [desc, setDesc] = useState("ENT Diagnostic Consultation");
  const [amount, setAmount] = useState("1200");
  const [printInv, setPrintInv] = useState(null);
  const outstanding = invoices.filter((i) => i.status === "Pending").reduce((sum, i) => sum + i.totalAmount, 0);
  const handleGenerate = (e) => {
    e.preventDefault();
    const patient = patients.find((p) => p.id === patientId);
    const num = Number(amount);
    if (!patient || !desc.trim() || Number.isNaN(num) || num <= 0) {
      showToast("Enter valid invoice description and positive amount.", "error");
      return;
    }
    createInvoice({
      patientId: patient.id,
      patientName: patient.name,
      doctorName,
      items: [{ description: desc.trim(), amount: num }],
      totalAmount: num,
      status: "Pending"
    });
    setShowNew(false);
  };
  return <div className="space-y-6 animate-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#292344]">Front-Desk Billing (Simulated)</h1>
          <p className="text-sm text-[#77718A]">
            Generate clinic invoices, record simulated desk settlements, and print receipts.
          </p>
        </div>
        <button
    type="button"
    onClick={() => setShowNew((prev) => !prev)}
    className="glass-pill-primary inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap shrink-0"
  >
          <Plus className="h-4 w-4" />
          <span>Generate Invoice</span>
        </button>
      </div>

      <div className="glass-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm text-[#77718A]">Outstanding Desk Balances (Simulated)</span>
        <span className="font-mono text-xl font-bold text-[#D69A35] tabular-nums">
          {formatCurrency(outstanding)}
        </span>
      </div>

      {showNew && <form onSubmit={handleGenerate} className="glass-card-strong rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-base font-bold text-[#292344]">Generate New Invoice</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <select
    value={patientId}
    onChange={(e) => setPatientId(e.target.value)}
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] text-sm bg-white/90 text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
              {patients.map((p) => <option key={p.id} value={p.id}>
                  {p.name}
                </option>)}
            </select>
            <select
    value={doctorName}
    onChange={(e) => setDoctorName(e.target.value)}
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] text-sm bg-white/90 text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
              {doctors.map((d) => <option key={d.id} value={d.name}>
                  {d.name}
                </option>)}
            </select>
            <input
    type="text"
    value={desc}
    onChange={(e) => setDesc(e.target.value)}
    placeholder="Service description"
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <input
    type="number"
    min="1"
    value={amount}
    onChange={(e) => setAmount(e.target.value)}
    placeholder="Amount (₹)"
    className="px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowNew(false)} className="glass-btn px-4 py-2 rounded-full text-sm text-[#292344]">
              Cancel
            </button>
            <button type="submit" className="glass-pill-primary px-5 py-2 rounded-full text-sm font-semibold">
              Create Invoice
            </button>
          </div>
        </form>}

      <div className="bg-white border border-[#E8E3F2] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(105,86,165,0.06)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F3F0FA] border-b border-[#E8E3F2] text-xs text-[#77718A]">
              <tr>
                <th className="py-3 px-4 font-medium">Invoice ID</th>
                <th className="py-3 px-4 font-medium">Patient</th>
                <th className="py-3 px-4 font-medium">Date</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium text-right">Amount</th>
                <th className="py-3 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E3F2]">
              {invoices.map((inv) => <tr key={inv.id} className="hover:bg-[#FAF9FF] transition-colors">
                  <td className="py-3 px-4 font-mono text-xs font-semibold text-[#6956A5]">{inv.id}</td>
                  <td className="py-3 px-4 text-[#292344]">{inv.patientName}</td>
                  <td className="py-3 px-4 text-xs tabular-nums text-[#77718A]">{formatDate(inv.date)}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={inv.status} />
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-semibold tabular-nums text-[#292344]">
                    {formatCurrency(inv.totalAmount)}
                  </td>
                  <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                    <button
    type="button"
    onClick={() => setPrintInv(inv)}
    className="inline-flex items-center gap-1 text-xs font-semibold text-[#292344] hover:text-[#6956A5]"
  >
                      <Printer className="h-3.5 w-3.5" />
                      <span>Print</span>
                    </button>
                    {inv.status === "Pending" && <button
    type="button"
    onClick={() => payInvoice(inv.id, "Cash Desk")}
    className="glass-pill-primary px-3 py-1.5 rounded-full text-xs font-semibold"
  >
                        Record Desk Payment
                      </button>}
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>

      <PrintDocumentModal isOpen={!!printInv} onClose={() => setPrintInv(null)} invoice={printInv} />
    </div>;
};
export {
  ReceptionistBilling
};
