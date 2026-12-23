import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { useHospital } from "../../context/HospitalContext";
import { StatusBadge } from "../../components/common/StatusBadge";
import { DemoNoticeBanner } from "../../components/common/DemoNoticeBanner";
import { formatCurrency, formatDate } from "../../utils/formatters";
const AdminBilling = () => {
  const { invoices, payInvoice } = useHospital();
  const [filter, setFilter] = useState("All");
  const paidTotal = invoices.filter((i) => i.status === "Paid").reduce((s, i) => s + i.totalAmount, 0);
  const pendingTotal = invoices.filter((i) => i.status === "Pending").reduce((s, i) => s + i.totalAmount, 0);
  const filtered = filter === "All" ? invoices : invoices.filter((i) => i.status === filter);
  const summaryChart = [
    { label: "Collected (Demo)", amount: paidTotal },
    { label: "Pending (Demo)", amount: pendingTotal }
  ];
  return <div className="space-y-6 animate-page-enter">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#292344]">Billing &amp; Revenue Overview</h1>
        <p className="text-sm text-[#77718A] mt-0.5">
          Monitor simulated invoices, pending balances, and clinic collections.
        </p>
      </div>

      <DemoNoticeBanner message="Simulated Billing & Revenue: All financial totals shown represent local demonstration data stored in your browser." />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 grid grid-cols-1 gap-4">
          <div className="glass-card rounded-2xl p-5">
            <p className="text-xs text-[#77718A]">Completed Payments (Demo)</p>
            <p className="font-mono text-2xl font-bold text-[#23866A] mt-1 tabular-nums">{formatCurrency(paidTotal)}</p>
          </div>
          <div className="glass-card rounded-2xl p-5">
            <p className="text-xs text-[#77718A]">Pending Invoices (Demo)</p>
            <p className="font-mono text-2xl font-bold text-[#D69A35] mt-1 tabular-nums">{formatCurrency(pendingTotal)}</p>
          </div>
        </div>
        <div className="lg:col-span-7 min-w-0 glass-card-strong rounded-2xl p-4 sm:p-5">
          <h2 className="font-display text-sm font-bold text-[#292344] mb-3">Payment Status Breakdown</h2>
          <div className="h-44 rounded-xl bg-gradient-to-br from-white/85 to-[#F3F0FA]/60 border border-[#E8E3F2]/80 p-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={summaryChart} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E3F2" />
                <XAxis type="number" tick={{ fontSize: 11, fill: "#77718A" }} />
                <YAxis type="category" dataKey="label" width={104} tick={{ fontSize: 10, fill: "#292344" }} />
                <Tooltip
    contentStyle={{
      borderRadius: "12px",
      border: "1px solid #E8E3F2",
      boxShadow: "0 8px 24px rgba(105,86,165,0.12)",
      backgroundColor: "rgba(255,255,255,0.94)"
    }}
  />
                <Bar dataKey="amount" fill="#6956A5" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {["All", "Paid", "Pending"].map((tab) => <button
    key={tab}
    type="button"
    onClick={() => setFilter(tab)}
    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${filter === tab ? "glass-pill-primary" : "glass-btn text-[#292344]"}`}
  >
            {tab}
          </button>)}
      </div>

      <div className="bg-white border border-[#E8E3F2] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(105,86,165,0.06)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F3F0FA] border-b border-[#E8E3F2] text-xs text-[#77718A]">
              <tr>
                <th className="py-3.5 px-4 font-medium">Invoice ID</th>
                <th className="py-3.5 px-4 font-medium">Patient</th>
                <th className="py-3.5 px-4 font-medium">Doctor</th>
                <th className="py-3.5 px-4 font-medium">Date</th>
                <th className="py-3.5 px-4 font-medium">Status</th>
                <th className="py-3.5 px-4 font-medium text-right">Amount</th>
                <th className="py-3.5 px-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E3F2]">
              {filtered.map((inv) => <tr key={inv.id} className="hover:bg-[#FAF9FF] transition-colors">
                  <td className="py-3.5 px-4 font-mono text-xs font-semibold text-[#6956A5]">{inv.id}</td>
                  <td className="py-3.5 px-4 font-medium text-[#292344]">{inv.patientName}</td>
                  <td className="py-3.5 px-4 text-[#77718A]">{inv.doctorName}</td>
                  <td className="py-3.5 px-4 text-xs text-[#77718A] tabular-nums">{formatDate(inv.date)}</td>
                  <td className="py-3.5 px-4"><StatusBadge status={inv.status} /></td>
                  <td className="py-3.5 px-4 text-right font-mono font-semibold text-[#292344] tabular-nums">
                    {formatCurrency(inv.totalAmount)}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    {inv.status === "Pending" ? <button
    type="button"
    onClick={() => payInvoice(inv.id, "Cash Desk")}
    className="text-xs font-semibold text-[#6956A5] hover:underline"
  >
                        Mark Paid
                      </button> : <span className="text-xs text-[#77718A]">{inv.paymentMethod || "Paid"}</span>}
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>;
};
export {
  AdminBilling
};
