import { useEffect } from "react";
import { Printer, X } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { BrandLogo } from "../common/BrandLogo";
import { formatCurrency, formatDate } from "../../utils/formatters";
const PrintDocumentModal = ({
  isOpen,
  onClose,
  appointment,
  prescription,
  invoice
}) => {
  const { siteContent } = useHospital();
  const visible = Boolean(isOpen && (appointment || prescription || invoice));
  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible, onClose]);
  if (!visible) return null;
  return <div
    role="dialog"
    aria-modal="true"
    className="fixed inset-0 z-50 flex items-center justify-center bg-[#292344]/40 backdrop-blur-sm p-4"
  >
      <div className="glass-modal max-w-2xl w-full max-h-[calc(100dvh-2rem)] overflow-y-auto p-5 sm:p-8 print-surface animate-page-enter">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E3F2] pb-4 mb-6 no-print">
          <h3 className="text-base font-semibold text-[#292344]">Printable Clinical Document</h3>
          <div className="flex items-center gap-2 shrink-0">
            <button
    type="button"
    onClick={() => window.print()}
    className="glass-pill-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold min-h-[40px]"
  >
              <Printer className="h-4 w-4" />
              <span>Print</span>
            </button>
            <button
    type="button"
    onClick={onClose}
    aria-label="Close print preview"
    className="glass-btn p-2.5 rounded-full text-[#77718A] hover:text-[#292344]"
  >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {
    /* Printable Document Header */
  }
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E8E3F2] pb-5 mb-6">
          <div className="space-y-1.5 min-w-0">
            <BrandLogo variant="dark" size="sm" showText showSubtitle subtitleText="Hyderabad Specialty Campus" />
            <p className="text-xs text-[#77718A] break-words">{siteContent.address}</p>
            <p className="text-xs text-[#77718A] break-words">
              Front Desk: {siteContent.appointmentPhone} · {siteContent.email}
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-xs font-medium text-[#77718A]">
              {appointment ? "Appointment Confirmation Receipt" : prescription ? "Sample Demonstration Prescription" : "Simulated Billing Invoice"}
            </p>
            <p className="font-mono text-sm font-semibold text-[#6956A5] mt-0.5">
              {appointment?.id || prescription?.id || invoice?.id}
            </p>
          </div>
        </div>

        {appointment && <div className="space-y-4 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-4 rounded-xl border border-[#E8E3F2]">
              <div>
                <p className="text-xs text-[#77718A]">Patient Name</p>
                <p className="font-semibold text-[#292344]">{appointment.patientName}</p>
                <p className="text-xs text-[#77718A] mt-0.5">{appointment.patientPhone}</p>
              </div>
              <div>
                <p className="text-xs text-[#77718A]">Specialist &amp; Department</p>
                <p className="font-semibold text-[#292344]">{appointment.doctorName}</p>
                <p className="text-xs text-[#77718A] mt-0.5">{appointment.departmentName}</p>
              </div>
              <div>
                <p className="text-xs text-[#77718A]">Date &amp; Time</p>
                <p className="font-semibold text-[#292344] tabular-nums">
                  {formatDate(appointment.date)} · {appointment.timeSlot}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#77718A]">Visit Type &amp; Status</p>
                <p className="font-semibold text-[#292344]">
                  {appointment.consultationType} ({appointment.status})
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#E8E3F2]">
              <span className="text-[#77718A]">Estimated Consultation Fee</span>
              <span className="font-mono text-base font-bold text-[#292344] tabular-nums">
                {formatCurrency(appointment.fee)}
              </span>
            </div>
            <p className="text-xs text-[#77718A] pt-2">
              Please arrive 15 minutes prior to your appointment with prior audiograms or scan reports if available. Frontend demonstration receipt.
            </p>
          </div>}

        {prescription && <div className="space-y-4 text-sm">
            <div className="rounded-xl bg-[#D69A35]/10 border border-[#D69A35]/30 px-3.5 py-2.5 text-xs text-[#292344]">
              Sample Clinical Demonstration Record — Not actual medical advice or a valid pharmacy prescription.
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-4 rounded-xl border border-[#E8E3F2]">
              <div>
                <p className="text-xs text-[#77718A]">Patient</p>
                <p className="font-semibold text-[#292344]">{prescription.patientName}</p>
                <p className="text-xs font-mono text-[#77718A]">{prescription.patientId}</p>
              </div>
              <div>
                <p className="text-xs text-[#77718A]">Prescribing Specialist</p>
                <p className="font-semibold text-[#292344]">{prescription.doctorName}</p>
                <p className="text-xs text-[#77718A]">{prescription.doctorQualification}</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-[#77718A] mb-1">Clinical Summary ({formatDate(prescription.date)})</p>
              <p className="text-[#292344]">{prescription.clinicalSummary}</p>
            </div>
            <div className="bg-white border border-[#E8E3F2] rounded-xl overflow-x-auto">
              <table className="w-full min-w-[440px] text-left text-xs">
                <thead className="bg-[#F3F0FA] text-[#292344] border-b border-[#E8E3F2]">
                  <tr>
                    <th className="py-2.5 px-3 font-medium">Sample Medication</th>
                    <th className="py-2.5 px-3 font-medium">Dosage</th>
                    <th className="py-2.5 px-3 font-medium">Frequency</th>
                    <th className="py-2.5 px-3 font-medium">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E3F2]">
                  {prescription.medications.map((med, idx) => <tr key={idx}>
                      <td className="py-2.5 px-3">
                        <p className="font-medium text-[#292344]">{med.name}</p>
                        {med.instructions && <p className="text-[#77718A] mt-0.5">{med.instructions}</p>}
                      </td>
                      <td className="py-2.5 px-3">{med.dosage}</td>
                      <td className="py-2.5 px-3">{med.frequency}</td>
                      <td className="py-2.5 px-3 tabular-nums">{med.duration}</td>
                    </tr>)}
                </tbody>
              </table>
            </div>
            {prescription.followUpDate && <p className="text-xs text-[#77718A]">
                Suggested Demo Follow-up Date: <span className="font-medium text-[#292344]">{formatDate(prescription.followUpDate)}</span>
              </p>}
          </div>}

        {invoice && <div className="space-y-4 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-4 rounded-xl border border-[#E8E3F2]">
              <div>
                <p className="text-xs text-[#77718A]">Billed To</p>
                <p className="font-semibold text-[#292344]">{invoice.patientName}</p>
                <p className="text-xs font-mono text-[#77718A]">{invoice.patientId}</p>
              </div>
              <div>
                <p className="text-xs text-[#77718A]">Invoice Details</p>
                <p className="font-semibold text-[#292344]">Issued {formatDate(invoice.date)}</p>
                <p className="text-xs text-[#77718A]">
                  Status: {invoice.status} {invoice.paymentMethod ? `(${invoice.paymentMethod})` : ""}
                </p>
              </div>
            </div>
            <div className="bg-white border border-[#E8E3F2] rounded-xl overflow-x-auto">
              <table className="w-full min-w-[320px] text-left text-xs">
                <thead className="bg-[#F3F0FA] text-[#292344] border-b border-[#E8E3F2]">
                  <tr>
                    <th className="py-2.5 px-3 font-medium">Service Description</th>
                    <th className="py-2.5 px-3 font-medium text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E3F2]">
                  {invoice.items.map((item, idx) => <tr key={idx}>
                      <td className="py-2.5 px-3 text-[#292344]">{item.description}</td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[#292344]">
                        {formatCurrency(item.amount)}
                      </td>
                    </tr>)}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#E8E3F2]">
              <span className="font-medium text-[#292344]">Total Amount</span>
              <span className="font-mono text-lg font-bold text-[#292344] tabular-nums">
                {formatCurrency(invoice.totalAmount)}
              </span>
            </div>
            <p className="text-xs text-[#77718A]">
              Simulated Billing Statement — No real payment gateway transaction occurred.
            </p>
          </div>}
      </div>
    </div>;
};
export {
  PrintDocumentModal
};
