import { useState } from "react";
import { Save, RotateCcw } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
const AdminSettings = () => {
  const { settings, updateSettings, resetDemoData, requestConfirm } = useHospital();
  const [slotDurationMinutes, setSlotDurationMinutes] = useState(String(settings.slotDurationMinutes));
  const [defaultConsultationFee, setDefaultConsultationFee] = useState(String(settings.defaultConsultationFee));
  const [workingDays, setWorkingDays] = useState(settings.workingDays);
  const [allowVideoConsultations, setAllowVideoConsultations] = useState(settings.allowVideoConsultations);
  const [emailNotifications, setEmailNotifications] = useState(settings.emailNotifications);
  const [smsReminders, setSmsReminders] = useState(settings.smsReminders);
  const handleSave = (e) => {
    e.preventDefault();
    updateSettings({
      slotDurationMinutes: Number(slotDurationMinutes) || 30,
      defaultConsultationFee: Number(defaultConsultationFee) || 1200,
      workingDays,
      allowVideoConsultations,
      emailNotifications,
      smsReminders
    });
  };
  return <div className="max-w-3xl space-y-6 animate-page-enter">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#292344]">System Settings</h1>
        <p className="text-sm text-[#77718A] mt-0.5">
          Configure appointment intervals, default fees, notification toggles, and demonstration state reset.
        </p>
      </div>

      <form onSubmit={handleSave} className="glass-card-strong rounded-2xl p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[13px] leading-[1.4] font-medium text-[#77718A] mb-1.5">Slot Duration (Minutes)</label>
            <input
    type="number"
    value={slotDurationMinutes}
    onChange={(e) => setSlotDurationMinutes(e.target.value)}
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
          <div>
            <label className="block text-[13px] leading-[1.4] font-medium text-[#77718A] mb-1.5">Default Consultation Fee (₹)</label>
            <input
    type="number"
    value={defaultConsultationFee}
    onChange={(e) => setDefaultConsultationFee(e.target.value)}
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[13px] leading-[1.4] font-medium text-[#77718A] mb-1.5">Hospital Working Days</label>
            <input
    type="text"
    value={workingDays}
    onChange={(e) => setWorkingDays(e.target.value)}
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
          </div>
        </div>

        <div className="space-y-3 pt-3 border-t border-[#E8E3F2]/80 text-sm text-[#292344]">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
    type="checkbox"
    checked={allowVideoConsultations}
    onChange={(e) => setAllowVideoConsultations(e.target.checked)}
    className="h-4 w-4 accent-[#6956A5]"
  />
            <span>Enable Video Consultations in Appointment Booking</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
    type="checkbox"
    checked={emailNotifications}
    onChange={(e) => setEmailNotifications(e.target.checked)}
    className="h-4 w-4 accent-[#6956A5]"
  />
            <span>Generate Email Reminder Notifications (Simulated)</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
    type="checkbox"
    checked={smsReminders}
    onChange={(e) => setSmsReminders(e.target.checked)}
    className="h-4 w-4 accent-[#6956A5]"
  />
            <span>Generate SMS Reminder Alerts (Simulated)</span>
          </label>
        </div>

        <button
    type="submit"
    className="glass-pill-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
  >
          <Save className="h-4 w-4" />
          <span>Save Settings</span>
        </button>
      </form>

      <div className="glass-card rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-base font-bold text-[#292344]">Reset Local Demo Data</h2>
          <p className="text-xs text-[#77718A] mt-0.5">
            Restore all appointments, patients, doctors, invoices, and settings in localStorage to initial defaults.
          </p>
        </div>
        <button
    type="button"
    onClick={() => requestConfirm({
      title: "Reset All Demo Data",
      message: "This clears localStorage edits and restores initial mock hospital records. Continue?",
      confirmLabel: "Reset Data",
      destructive: true,
      onConfirm: resetDemoData
    })}
    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C94C5C]/30 bg-white/80 text-xs font-semibold text-[#C94C5C] hover:bg-red-50/90 transition-colors"
  >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Demo Storage</span>
        </button>
      </div>
    </div>;
};
export {
  AdminSettings
};
