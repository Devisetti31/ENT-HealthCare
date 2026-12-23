import { useState } from "react";
import { Plus, X, Save } from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
const ALL_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const DoctorSchedule = () => {
  const { currentUser, doctors, updateDoctor, showToast } = useHospital();
  const doctor = doctors.find((d) => d.id === currentUser?.linkedId) || doctors[0];
  const [days, setDays] = useState(doctor.availableDays);
  const [hours, setHours] = useState(doctor.consultationHours);
  const [slots, setSlots] = useState(doctor.timeSlots);
  const [unavailableDates, setUnavailableDates] = useState(doctor.unavailableDates);
  const [active, setActive] = useState(doctor.active);
  const [newSlot, setNewSlot] = useState("");
  const [newBlockedDate, setNewBlockedDate] = useState("");
  const toggleDay = (day) => {
    setDays((prev) => prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]);
  };
  const handleAddSlot = () => {
    const clean = newSlot.trim().toUpperCase();
    if (!clean) return;
    if (slots.includes(clean)) {
      showToast("Time slot already exists.", "error");
      return;
    }
    setSlots((prev) => [...prev, clean]);
    setNewSlot("");
  };
  const handleAddBlockedDate = () => {
    if (!newBlockedDate) return;
    if (!unavailableDates.includes(newBlockedDate)) {
      setUnavailableDates((prev) => [...prev, newBlockedDate]);
    }
    setNewBlockedDate("");
  };
  const handleSave = () => {
    updateDoctor(doctor.id, {
      availableDays: days,
      consultationHours: hours,
      timeSlots: slots,
      unavailableDates,
      active
    });
  };
  return <div className="max-w-3xl space-y-6 animate-page-enter">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#292344]">Schedule &amp; Slot Management</h1>
        <p className="text-sm text-[#77718A]">
          Configure clinic days, consultation hours, individual appointment slots, and blocked dates.
        </p>
      </div>

      <div className="glass-card-strong rounded-2xl p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E8E3F2]/80">
          <div>
            <h2 className="font-display text-base font-bold text-[#292344]">Accepting Bookings</h2>
            <p className="text-xs text-[#77718A]">Toggle whether patients can currently book new slots with you.</p>
          </div>
          <button
    type="button"
    onClick={() => setActive((prev) => !prev)}
    className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${active ? "bg-[#23866A] text-white shadow-xs" : "glass-btn text-[#292344]"}`}
  >
            {active ? "Active & Bookable" : "Paused / Unavailable"}
          </button>
        </div>

        <div>
          <label className="block text-[13px] leading-[1.4] font-semibold text-[#292344] mb-2">Available Clinic Days</label>
          <div className="flex flex-wrap gap-2">
            {ALL_DAYS.map((day) => {
    const selected = days.includes(day);
    return <button
      key={day}
      type="button"
      onClick={() => toggleDay(day)}
      className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors ${selected ? "glass-pill-primary" : "glass-btn text-[#292344]"}`}
    >
                  {day}
                </button>;
  })}
          </div>
        </div>

        <div>
          <label className="block text-[13px] leading-[1.4] font-semibold text-[#292344] mb-1">Consultation Hours Label</label>
          <input
    type="text"
    value={hours}
    onChange={(e) => setHours(e.target.value)}
    className="w-full sm:w-80 px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
        </div>

        <div>
          <label className="block text-[13px] leading-[1.4] font-semibold text-[#292344] mb-2">Time Slots</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {slots.map((slot) => <span
    key={slot}
    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EDE9FE]/70 border border-[#E8E3F2] font-mono text-xs text-[#292344]"
  >
                {slot}
                <button
    type="button"
    onClick={() => setSlots((prev) => prev.filter((s) => s !== slot))}
    aria-label={`Remove ${slot}`}
    className="text-[#9892A6] hover:text-[#C94C5C]"
  >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>)}
          </div>
          <div className="flex flex-col sm:flex-row gap-2 max-w-sm">
            <input
    type="text"
    value={newSlot}
    onChange={(e) => setNewSlot(e.target.value)}
    placeholder="e.g., 04:00 PM"
    className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <button
    type="button"
    onClick={handleAddSlot}
    className="glass-btn inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-[#292344] whitespace-nowrap shrink-0 min-h-[40px]"
  >
              <Plus className="h-3.5 w-3.5 text-[#6956A5]" />
              <span>Add Slot</span>
            </button>
          </div>
        </div>

        <div>
          <label className="block text-[13px] leading-[1.4] font-semibold text-[#292344] mb-2">Unavailable / Leave Dates</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {unavailableDates.map((d) => <span
    key={d}
    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FDF2F3]/90 border border-[#F3CCD0] font-mono text-xs text-[#C94C5C]"
  >
                {d}
                <button
    type="button"
    onClick={() => setUnavailableDates((prev) => prev.filter((x) => x !== d))}
    aria-label={`Remove blocked date ${d}`}
  >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>)}
          </div>
          <div className="flex flex-col sm:flex-row gap-2 max-w-sm">
            <input
    type="date"
    value={newBlockedDate}
    onChange={(e) => setNewBlockedDate(e.target.value)}
    className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm text-[#292344] focus:outline-none focus:border-[#6956A5] focus:bg-white transition-colors"
  />
            <button
    type="button"
    onClick={handleAddBlockedDate}
    className="glass-btn inline-flex items-center justify-center px-4 py-2 rounded-full text-sm font-semibold text-[#292344] whitespace-nowrap shrink-0 min-h-[40px]"
  >
              Block Date
            </button>
          </div>
        </div>

        <button
    type="button"
    onClick={handleSave}
    className="glass-pill-primary inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold"
  >
          <Save className="h-4 w-4" />
          <span>Save Schedule Settings</span>
        </button>
      </div>
    </div>;
};
export {
  DoctorSchedule
};
