import { useState } from "react";
import { CreditCard, Printer } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { StatusBadge } from "../../components/common/StatusBadge";
import { DemoNoticeBanner } from "../../components/common/DemoNoticeBanner";
import { PrintDocumentModal } from "../../components/modals/PrintDocumentModal";
import { formatCurrency, formatDate } from "../../utils/formatters";
const PatientBilling = () => {
  const { currentUser, invoices, payInvoice } = useHospital();
  const [printInv, setPrintInv] = useState(null);
  const [payingInv, setPayingInv] = useState(null);
  const [method, setMethod] = useState("Simulated Card");
  const myInvoices = invoices.filter((i) => i.patientId === currentUser?.linkedId);
  const pendingTotal = myInvoices.filter((i) => i.status === "Pending").reduce((sum, i) => sum + i.totalAmount, 0);
  const paidTotal = myInvoices.filter((i) => i.status === "Paid").reduce((sum, i) => sum + i.totalAmount, 0);
  return <div className="space-y-6 animate-page-enter">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#292344]">Billing &amp; Simulated Payments</h1>
        <p className="text-sm text-[#77718A]">
          Review consultation invoices, simulate settlement, and print itemized billing receipts.
        </p>
      </div>

      <DemoNoticeBanner message="Simulated Billing Interface: No real payment processor or bank gateway is connected. Selecting 'Confirm Simulated Payment' simply updates invoice status locally in browser storage." />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-[#77718A]">Pending Invoices Total</p>
          <p className="font-mono text-2xl font-bold text-[#D69A35] mt-1 tabular-nums">
            {formatCurrency(pendingTotal)}
          </p>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-[#77718A]">Total Paid (Demo)</p>
          <p className="font-mono text-2xl font-bold text-[#23866A] mt-1 tabular-nums">
            {formatCurrency(paidTotal)}
          </p>
        </div>
      </div>

      <div className="bg-white border border-[#E8E3F2] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(105,86,165,0.06)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F3F0FA] border-b border-[#E8E3F2] text-xs text-[#77718A]">
              <tr>
                <th className="py-3 px-4 font-medium">Invoice ID</th>
                <th className="py-3 px-4 font-medium">Date</th>
                <th className="py-3 px-4 font-medium">Doctor</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium text-right">Amount</th>
                <th className="py-3 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E3F2]">
              {myInvoices.map((inv) => <tr key={inv.id} className="hover:bg-[#FAF9FF] transition-colors">
                  <td className="py-3 px-4 font-mono text-xs font-semibold text-[#6956A5]">{inv.id}</td>
                  <td className="py-3 px-4 text-xs tabular-nums text-[#77718A]">{formatDate(inv.date)}</td>
                  <td className="py-3 px-4 text-[#292344]">{inv.doctorName}</td>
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
    onClick={() => setPayingInv(inv)}
    className="glass-pill-primary inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold"
  >
                        <CreditCard className="h-3.5 w-3.5" />
                        <span>Pay Now</span>
                      </button>}
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>

      {payingInv && <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-[#292344]/35 backdrop-blur-sm p-4">
          <div className="glass-modal rounded-2xl max-w-md w-full max-h-[calc(100dvh-2rem)] overflow-y-auto p-5 sm:p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#292344]">
              Simulated Payment — {payingInv.id}
            </h3>
            <p className="text-sm text-[#77718A]">
              Total Due: <strong className="font-mono text-[#6956A5]">{formatCurrency(payingInv.totalAmount)}</strong>
            </p>
            <div className="space-y-2">
              <label className="block text-[13px] leading-[1.4] font-medium text-[#292344]">Select Simulated Method</label>
              <select
    value={method}
    onChange={(e) => setMethod(e.target.value)}
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] text-sm bg-white/90 text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  >
                <option value="Simulated Card">Simulated Credit / Debit Card</option>
                <option value="Simulated UPI">Simulated Instant Bank Transfer</option>
              </select>
            </div>
            <p className="text-xs text-[#77718A]">
              Demo action only — no financial credentials are collected or transmitted.
            </p>
            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <button
    type="button"
    onClick={() => setPayingInv(null)}
    className="glass-btn px-4 py-2 rounded-full text-sm text-[#292344]"
  >
                Cancel
              </button>
              <button
    type="button"
    onClick={() => {
      payInvoice(payingInv.id, method);
      setPayingInv(null);
    }}
    className="glass-pill-primary px-5 py-2 rounded-full text-sm font-semibold"
  >
                Confirm Simulated Payment
              </button>
            </div>
          </div>
        </div>}

      <PrintDocumentModal isOpen={!!printInv} onClose={() => setPrintInv(null)} invoice={printInv} />
    </div>;
};
export {
  PatientBilling
};
