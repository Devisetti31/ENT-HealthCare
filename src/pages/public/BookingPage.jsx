import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  CheckCircle2,
  Printer,
  ArrowLeft,
  ArrowRight,
  Search,
  AlertCircle
} from "lucide-react";
import { useHospital } from "../../context/HospitalContext";
import { SafeImage } from "../../components/common/SafeImage";
import { StatusBadge } from "../../components/common/StatusBadge";
import { PrintDocumentModal } from "../../components/modals/PrintDocumentModal";
import { formatCurrency, formatDate, getDayName } from "../../utils/formatters";
const STEPS = [
  "Department",
  "Doctor",
  "Date",
  "Time Slot",
  "Patient Info",
  "Visit Type",
  "Review",
  "Confirmed"
];
const BookingPage = () => {
  const [searchParams] = useSearchParams();
  const {
    departments,
    doctors,
    patients,
    appointments,
    currentUser,
    isSlotOccupied,
    createAppointment,
    updateAppointmentStatus,
    rescheduleAppointment,
    requestConfirm
  } = useHospital();
  const initialDept = searchParams.get("department") || "";
  const initialDoc = searchParams.get("doctor") || "";
  const initialService = searchParams.get("service") || "";
  const [step, setStep] = useState(initialDoc ? 3 : initialDept ? 2 : 1);
  const [departmentId, setDepartmentId] = useState(initialDept);
  const [doctorId, setDoctorId] = useState(initialDoc);
  const [serviceName, setServiceName] = useState(initialService);
  const [date, setDate] = useState("2026-12-23");
  const [timeSlot, setTimeSlot] = useState("");
  const [consultationType, setConsultationType] = useState("In-person consultation");
  const signedInPatient = currentUser?.role === "patient" ? patients.find((p) => p.id === currentUser.linkedId) : void 0;
  const [patientName, setPatientName] = useState(signedInPatient?.name || "");
  const [patientPhone, setPatientPhone] = useState(signedInPatient?.phone || "");
  const [patientEmail, setPatientEmail] = useState(signedInPatient?.email || "");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState("");
  const [confirmedAppointment, setConfirmedAppointment] = useState(null);
  const [printOpen, setPrintOpen] = useState(false);
  const [lookupQuery, setLookupQuery] = useState("");
  const [rescheduleTarget, setRescheduleTarget] = useState(null);
  const [rescheduleDate, setRescheduleDate] = useState("2026-12-24");
  const [rescheduleSlot, setRescheduleSlot] = useState("");
  const [rescheduleError, setRescheduleError] = useState("");
  useEffect(() => {
    if (signedInPatient) {
      setPatientName(signedInPatient.name);
      setPatientPhone(signedInPatient.phone);
      setPatientEmail(signedInPatient.email);
    }
  }, [signedInPatient]);
  const activeDoctors = useMemo(
    () => doctors.filter((d) => d.active),
    [doctors]
  );
  const deptDoctors = useMemo(() => {
    if (!departmentId) return activeDoctors;
    const filtered = activeDoctors.filter((d) => d.departmentId === departmentId);
    return filtered.length > 0 ? filtered : activeDoctors;
  }, [activeDoctors, departmentId]);
  const selectedDoctor = doctors.find((d) => d.id === doctorId);
  const selectedDepartment = departments.find((d) => d.id === departmentId);
  const dayOfWeek = getDayName(date);
  const isDoctorUnavailableOnDate = selectedDoctor && (selectedDoctor.unavailableDates.includes(date) || dayOfWeek && !selectedDoctor.availableDays.includes(dayOfWeek));
  const estimatedFee = selectedDoctor ? consultationType === "Follow-up consultation" ? Math.round(selectedDoctor.consultationFee * 0.7) : selectedDoctor.consultationFee : 0;
  const handleNext = () => {
    setFormError("");
    if (step === 1 && !departmentId) {
      setFormError("Please select an ENT department to continue.");
      return;
    }
    if (step === 2 && !doctorId) {
      setFormError("Please select an ENT specialist.");
      return;
    }
    if (step === 3) {
      if (!date) {
        setFormError("Please choose an appointment date.");
        return;
      }
      if (isDoctorUnavailableOnDate) {
        setFormError(
          `${selectedDoctor?.name} is available on ${selectedDoctor?.availableDays.join(", ")}. Please pick an open clinic day.`
        );
        return;
      }
    }
    if (step === 4 && !timeSlot) {
      setFormError("Please select an available time slot.");
      return;
    }
    if (step === 5) {
      if (!patientName.trim() || !patientPhone.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patientEmail.trim())) {
        setFormError("Please enter a valid patient name, phone number, and email address.");
        return;
      }
    }
    setStep((s) => Math.min(7, s + 1));
  };
  const handleConfirm = () => {
    if (!selectedDoctor || !selectedDepartment) return;
    const result = createAppointment({
      patientId: signedInPatient?.id,
      patientName,
      patientPhone,
      patientEmail,
      doctorId: selectedDoctor.id,
      departmentId: selectedDepartment.id,
      serviceName: serviceName || void 0,
      date,
      timeSlot,
      consultationType,
      notes
    });
    if (!result.ok) {
      setFormError(result.error || "Could not complete booking.");
      return;
    }
    if (result.appointment) {
      setConfirmedAppointment(result.appointment);
      setStep(8);
    }
  };
  const matchingAppointments = useMemo(() => {
    const q = lookupQuery.trim().toLowerCase();
    if (!q) {
      return signedInPatient ? appointments.filter((a) => a.patientId === signedInPatient.id) : appointments.slice(0, 4);
    }
    return appointments.filter(
      (a) => a.id.toLowerCase().includes(q) || a.patientEmail.toLowerCase().includes(q) || a.patientName.toLowerCase().includes(q)
    );
  }, [appointments, lookupQuery, signedInPatient]);
  const handleRescheduleSave = () => {
    if (!rescheduleTarget || !rescheduleDate || !rescheduleSlot) {
      setRescheduleError("Please choose both a date and an open time slot.");
      return;
    }
    const res = rescheduleAppointment(rescheduleTarget.id, rescheduleDate, rescheduleSlot);
    if (!res.ok) {
      setRescheduleError(res.error || "Time slot conflict.");
      return;
    }
    setRescheduleTarget(null);
    setRescheduleError("");
  };
  return <div className="max-w-[1150px] mx-auto px-4 sm:px-6 py-10 space-y-12 animate-page-enter">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#6956A5] mb-2">
          Patient Scheduling
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#292344] mb-2">
          Book an ENT Appointment
        </h1>
        <p className="text-sm text-[#77718A]">
          Select your department, specialist, date, and open time slot. Occupied slots are blocked automatically to prevent double-booking.
        </p>
      </div>

      {
    /* 8-Step Glass Stepper */
  }
      <div className="glass-card-strong p-4">
        <div className="md:hidden flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="h-7 w-7 rounded-full flex items-center justify-center text-xs font-mono font-semibold shrink-0 bg-[#6956A5] text-white">
              {step}
            </span>
            <span className="text-sm font-semibold text-[#292344] truncate">
              {STEPS[step - 1]}
            </span>
          </div>
          <span className="text-xs font-mono text-[#77718A] shrink-0">
            {step} / {STEPS.length}
          </span>
        </div>
        <div className="hidden md:block overflow-x-auto">
          <div className="flex items-center justify-between min-w-[680px] gap-2">
            {STEPS.map((label, idx) => {
    const num = idx + 1;
    const active = step === num;
    const done = step > num;
    return <div key={label} className="flex items-center gap-2 flex-1">
                  <span
      className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-mono font-semibold shrink-0 transition-colors ${active ? "bg-[#6956A5] text-white shadow-xs" : done ? "bg-[#EDE9FE] text-[#6956A5]" : "bg-white/75 border border-[#E8E3F2] text-[#9892A6]"}`}
    >
                    {num}
                  </span>
                  <span
      className={`text-xs font-medium whitespace-nowrap ${active ? "text-[#292344] font-semibold" : done ? "text-[#6956A5]" : "text-[#77718A]"}`}
    >
                    {label}
                  </span>
                </div>;
  })}
          </div>
        </div>
      </div>

      {
    /* Wizard Glass Card */
  }
      <div className="glass-card-strong p-6 sm:p-8">
        {
    /* Step 1: Select Department */
  }
        {step === 1 && <div className="space-y-5">
            <h2 className="font-display text-xl font-bold text-[#292344]">
              Step 1: Select ENT Department
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {departments.map((dept) => {
    const selected = departmentId === dept.id;
    return <button
      key={dept.id}
      type="button"
      onClick={() => {
        setDepartmentId(dept.id);
        setDoctorId("");
        setTimeSlot("");
      }}
      className={`text-left p-5 rounded-2xl border transition-all ${selected ? "border-[#6956A5] bg-[#EDE9FE]/80 shadow-xs" : "border-white/90 bg-white/70 hover:border-[#A78BFA] hover:bg-white/90"}`}
    >
                    <p className="text-xs font-semibold text-[#6956A5] mb-1">{dept.floorLocation}</p>
                    <p className="font-sans text-base font-bold text-[#292344] mb-1">{dept.name}</p>
                    <p className="text-sm text-[#77718A] leading-relaxed">{dept.description}</p>
                  </button>;
  })}
            </div>
          </div>}

        {
    /* Step 2: Select Doctor */
  }
        {step === 2 && <div className="space-y-5">
            <h2 className="font-display text-xl font-bold text-[#292344]">
              Step 2: Select Specialist Doctor
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {deptDoctors.map((doc) => {
    const selected = doctorId === doc.id;
    return <button
      key={doc.id}
      type="button"
      onClick={() => {
        setDoctorId(doc.id);
        setDepartmentId(doc.departmentId);
        setTimeSlot("");
      }}
      className={`text-left p-4 rounded-2xl border flex items-start gap-4 transition-all ${selected ? "border-[#6956A5] bg-[#EDE9FE]/80 shadow-xs" : "border-white/90 bg-white/70 hover:border-[#A78BFA] hover:bg-white/90"}`}
    >
                    <SafeImage
      src={doc.avatar}
      alt={doc.name}
      fallbackTitle={doc.name}
      className="h-16 w-16 rounded-xl object-cover object-top shrink-0 border border-white/90"
    />
                    <div className="min-w-0">
                      <p className="font-sans text-base font-bold text-[#292344]">{doc.name}</p>
                      <p className="text-xs text-[#6956A5] font-medium">{doc.specialization}</p>
                      <p className="text-xs text-[#77718A] mt-1">
                        Days: {doc.availableDays.join(", ")}
                      </p>
                      <p className="text-xs font-mono font-semibold text-[#292344] mt-1 tabular-nums">
                        Consultation: {formatCurrency(doc.consultationFee)}
                      </p>
                    </div>
                  </button>;
  })}
            </div>
          </div>}

        {
    /* Step 3: Select Date */
  }
        {step === 3 && selectedDoctor && <div className="space-y-5 max-w-lg">
            <h2 className="font-display text-xl font-bold text-[#292344]">
              Step 3: Choose Appointment Date
            </h2>
            <div className="bg-[#EDE9FE]/65 border border-white/90 rounded-2xl p-4 text-sm">
              <p className="font-semibold text-[#292344]">{selectedDoctor.name}</p>
              <p className="text-xs text-[#77718A] mt-1">
                Available Clinic Days: {selectedDoctor.availableDays.join(", ")} ({selectedDoctor.consultationHours})
              </p>
            </div>
            <div>
              <label htmlFor="booking-date" className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1.5">
                Preferred Date
              </label>
              <input
    id="booking-date"
    type="date"
    min="2026-12-22"
    value={date}
    onChange={(e) => {
      setDate(e.target.value);
      setTimeSlot("");
    }}
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
              {date && <p className="text-xs text-[#77718A] mt-2">
                  Selected day: <strong className="text-[#292344]">{dayOfWeek}</strong>
                  {isDoctorUnavailableOnDate && <span className="text-[#C94C5C] ml-2">
                      (Doctor not scheduled on this date — try {selectedDoctor.availableDays[0]})
                    </span>}
                </p>}
            </div>
          </div>}

        {
    /* Step 4: Select Available Time Slot */
  }
        {step === 4 && selectedDoctor && <div className="space-y-5">
            <h2 className="font-display text-xl font-bold text-[#292344]">
              Step 4: Select Available Time Slot
            </h2>
            <p className="text-sm text-[#77718A]">
              Open slots for <strong className="text-[#292344]">{selectedDoctor.name}</strong> on{" "}
              <strong className="text-[#292344]">{formatDate(date)}</strong>:
            </p>
            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-4 gap-3">
              {selectedDoctor.timeSlots.map((slot) => {
    const occupied = isSlotOccupied(selectedDoctor.id, date, slot);
    const selected = timeSlot === slot;
    return <button
      key={slot}
      type="button"
      disabled={occupied}
      onClick={() => setTimeSlot(slot)}
      className={`px-4 py-3 rounded-xl border text-sm font-mono tabular-nums transition-all ${occupied ? "bg-[#F3F0FA]/50 border-[#E8E3F2] text-[#9892A6] cursor-not-allowed line-through" : selected ? "bg-[#6956A5] border-[#6956A5] text-white font-semibold shadow-xs" : "bg-white/80 border-white/95 text-[#292344] hover:border-[#6956A5] hover:bg-white"}`}
    >
                    {slot} {occupied ? "(Booked)" : ""}
                  </button>;
  })}
            </div>
          </div>}

        {
    /* Step 5: Patient Details */
  }
        {step === 5 && <div className="space-y-5 max-w-2xl">
            <h2 className="font-display text-xl font-bold text-[#292344]">
              Step 5: Enter Patient Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Full Name</label>
                <input
    type="text"
    value={patientName}
    onChange={(e) => setPatientName(e.target.value)}
    placeholder="Patient full name"
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
              </div>
              <div>
                <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Phone Number</label>
                <input
    type="tel"
    value={patientPhone}
    onChange={(e) => setPatientPhone(e.target.value)}
    placeholder="+91 98490 00000"
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">Email Address</label>
                <input
    type="email"
    value={patientEmail}
    onChange={(e) => setPatientEmail(e.target.value)}
    placeholder="patient@example.com"
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">
                  Reason for Visit / Service Interest (Optional)
                </label>
                <input
    type="text"
    value={serviceName}
    onChange={(e) => setServiceName(e.target.value)}
    placeholder="e.g., Hearing Loss Evaluation, Sinus Pressure"
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white mb-3"
  />
                <textarea
    rows={3}
    value={notes}
    onChange={(e) => setNotes(e.target.value)}
    placeholder="Brief symptoms or notes for the clinic..."
    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
              </div>
            </div>
          </div>}

        {
    /* Step 6: Consultation Type */
  }
        {step === 6 && <div className="space-y-5">
            <h2 className="font-display text-xl font-bold text-[#292344]">
              Step 6: Select Consultation Type
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
    {
      type: "In-person consultation",
      desc: "Full physical otoscopy, nasal endoscopy, or diagnostic booth exam at our hospital campus."
    },
    {
      type: "Video consultation",
      desc: "Remote specialist review for imaging results, sleep study discussion, or initial guidance."
    },
    {
      type: "Follow-up consultation",
      desc: "Post-procedure check or medication review within 30 days (30% reduced consultation fee)."
    }
  ].map((opt) => {
    const selected = consultationType === opt.type;
    return <button
      key={opt.type}
      type="button"
      onClick={() => setConsultationType(opt.type)}
      className={`text-left p-5 rounded-2xl border transition-all ${selected ? "border-[#6956A5] bg-[#EDE9FE]/80 shadow-xs" : "border-white/90 bg-white/70 hover:border-[#A78BFA] hover:bg-white/90"}`}
    >
                    <p className="font-sans text-base font-bold text-[#292344] mb-1.5">
                      {opt.type}
                    </p>
                    <p className="text-sm text-[#77718A] leading-relaxed">{opt.desc}</p>
                  </button>;
  })}
            </div>
          </div>}

        {
    /* Step 7: Review Details */
  }
        {step === 7 && selectedDoctor && selectedDepartment && <div className="space-y-6">
            <h2 className="font-display text-xl font-bold text-[#292344]">
              Step 7: Review Appointment Summary
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#EDE9FE]/60 border border-white/90 rounded-2xl p-4 sm:p-6 text-sm">
              <div className="min-w-0">
                <p className="text-xs text-[#77718A]">Department</p>
                <p className="font-semibold text-[#292344] break-words">{selectedDepartment.name}</p>
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[#77718A]">ENT Specialist</p>
                <p className="font-semibold text-[#292344] break-words">{selectedDoctor.name}</p>
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[#77718A]">Date &amp; Time</p>
                <p className="font-semibold text-[#292344] tabular-nums">
                  {formatDate(date)} · {timeSlot}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[#77718A]">Consultation Type</p>
                <p className="font-semibold text-[#292344]">{consultationType}</p>
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[#77718A]">Patient</p>
                <p className="font-semibold text-[#292344] break-words">{patientName}</p>
                <p className="text-xs text-[#77718A] break-all">{patientPhone} · {patientEmail}</p>
              </div>
              <div>
                <p className="text-xs text-[#77718A]">Estimated Consultation Fee</p>
                <p className="font-mono text-lg font-bold text-[#6956A5] tabular-nums">
                  {formatCurrency(estimatedFee)}
                </p>
              </div>
            </div>
          </div>}

        {
    /* Step 8: Confirmed */
  }
        {step === 8 && confirmedAppointment && <div className="space-y-6 text-center max-w-xl mx-auto py-4">
            <div className="h-14 w-14 rounded-full bg-[#E8F6F1] text-[#23866A] flex items-center justify-center mx-auto border border-[#BFE6D9]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#23866A] mb-1">Appointment Confirmed</p>
              <h2 className="font-display text-2xl font-bold text-[#292344]">
                Booking Reference: <span className="font-mono text-[#6956A5]">{confirmedAppointment.id}</span>
              </h2>
              <p className="text-sm text-[#77718A] mt-2">
                Your slot with {confirmedAppointment.doctorName} on {formatDate(confirmedAppointment.date)} at {confirmedAppointment.timeSlot} is now reserved.
              </p>
            </div>
            <div className="bg-white/75 border border-white/90 rounded-2xl p-4 sm:p-5 text-left text-sm space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[#77718A]">Status</span>
                <StatusBadge status={confirmedAppointment.status} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[#77718A]">Visit Type</span>
                <span className="font-medium text-[#292344]">{confirmedAppointment.consultationType}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[#77718A]">Fee (Simulated Billing)</span>
                <span className="font-mono font-semibold text-[#292344] tabular-nums">
                  {formatCurrency(confirmedAppointment.fee)}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
    type="button"
    onClick={() => setPrintOpen(true)}
    className="glass-pill-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
  >
                <Printer className="h-4 w-4" />
                <span>Print Receipt</span>
              </button>
              <button
    type="button"
    onClick={() => {
      setConfirmedAppointment(null);
      setStep(1);
      setTimeSlot("");
    }}
    className="glass-btn px-5 py-2.5 rounded-full text-sm font-semibold text-[#292344]"
  >
                Book Another Visit
              </button>
            </div>
          </div>}

        {formError && <div className="mt-5 flex items-center gap-2 text-sm text-[#C94C5C]">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{formError}</span>
          </div>}

        {
    /* Navigation Controls */
  }
        {step < 8 && <div className="flex flex-wrap items-center justify-between gap-3 pt-6 mt-8 border-t border-[#E8E3F2]/80">
            <button
    type="button"
    disabled={step === 1}
    onClick={() => {
      setFormError("");
      setStep((s) => Math.max(1, s - 1));
    }}
    className="glass-btn inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold text-[#292344] disabled:opacity-40 disabled:cursor-not-allowed min-h-[44px]"
  >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </button>

            {step < 7 ? <button
    type="button"
    onClick={handleNext}
    className="glass-pill-primary inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full text-sm font-semibold"
  >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" />
              </button> : <button
    type="button"
    onClick={handleConfirm}
    className="glass-pill-primary inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold"
  >
                <CheckCircle2 className="h-4 w-4" />
                <span>Confirm Appointment</span>
              </button>}
          </div>}
      </div>

      {
    /* Appointment History, Lookup, Reschedule & Cancel */
  }
      <section className="glass-card-strong p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#292344]">
              Appointment Lookup, Rescheduling &amp; History
            </h2>
            <p className="text-xs text-[#77718A] mt-1">
              Search by booking ID (e.g. APT-2026-8410), patient name, or email to reschedule, cancel, or print a receipt.
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="h-4 w-4 text-[#77718A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
    type="text"
    value={lookupQuery}
    onChange={(e) => setLookupQuery(e.target.value)}
    placeholder="Search ID, name, or email..."
    className="w-full pl-10 pr-3 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#E8E3F2] bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F3F0FA] border-b border-[#E8E3F2] text-xs text-[#77718A]">
              <tr>
                <th className="py-3 px-4 font-medium">Booking ID</th>
                <th className="py-3 px-4 font-medium">Patient</th>
                <th className="py-3 px-4 font-medium">Doctor</th>
                <th className="py-3 px-4 font-medium">Schedule</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E3F2]">
              {matchingAppointments.slice(0, 6).map((apt) => <tr key={apt.id} className="hover:bg-[#FAF9FF] transition-colors">
                  <td className="py-3 px-4 font-mono text-xs font-semibold text-[#6956A5]">{apt.id}</td>
                  <td className="py-3 px-4 text-[#292344]">{apt.patientName}</td>
                  <td className="py-3 px-4 text-[#292344]">{apt.doctorName}</td>
                  <td className="py-3 px-4 tabular-nums text-xs text-[#77718A]">
                    {formatDate(apt.date)} · {apt.timeSlot}
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={apt.status} />
                  </td>
                  <td className="py-3 px-4 text-right space-x-3 whitespace-nowrap">
                    <button
    type="button"
    onClick={() => {
      setConfirmedAppointment(apt);
      setPrintOpen(true);
    }}
    className="text-xs font-medium text-[#6956A5] hover:underline"
  >
                      Receipt
                    </button>
                    {apt.status !== "Cancelled" && apt.status !== "Completed" && <>
                        <button
    type="button"
    onClick={() => {
      setRescheduleTarget(apt);
      setRescheduleDate(apt.date);
      setRescheduleSlot("");
      setRescheduleError("");
    }}
    className="text-xs font-medium text-[#292344] hover:underline"
  >
                          Reschedule
                        </button>
                        <button
    type="button"
    onClick={() => requestConfirm({
      title: "Cancel Appointment",
      message: `Cancel booking ${apt.id} with ${apt.doctorName} on ${formatDate(apt.date)}?`,
      confirmLabel: "Cancel Appointment",
      destructive: true,
      onConfirm: () => updateAppointmentStatus(apt.id, "Cancelled")
    })}
    className="text-xs font-medium text-[#C94C5C] hover:underline"
  >
                          Cancel
                        </button>
                      </>}
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </section>

      {
    /* Reschedule Glass Modal */
  }
      {rescheduleTarget && <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-[#292344]/35 backdrop-blur-sm p-4">
          <div className="glass-modal max-w-md w-full max-h-[calc(100dvh-2rem)] overflow-y-auto p-5 sm:p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#292344]">
              Reschedule {rescheduleTarget.id}
            </h3>
            <p className="text-xs text-[#77718A]">
              Doctor: {rescheduleTarget.doctorName}
            </p>
            <div>
              <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1">New Date</label>
              <input
    type="date"
    min="2026-12-22"
    value={rescheduleDate}
    onChange={(e) => {
      setRescheduleDate(e.target.value);
      setRescheduleSlot("");
    }}
    className="w-full px-3.5 py-2 rounded-xl border border-[#E8E3F2] bg-[#F3F0FA]/70 text-sm focus:outline-none focus:border-[#6956A5] focus:bg-white"
  />
            </div>
            <div>
              <label className="block text-[13px] leading-[1.4] font-medium text-[#292344] mb-1.5">Available Time Slot</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {(doctors.find((d) => d.id === rescheduleTarget.doctorId)?.timeSlots || []).map((slot) => {
    const taken = isSlotOccupied(rescheduleTarget.doctorId, rescheduleDate, slot, rescheduleTarget.id);
    return <button
      key={slot}
      type="button"
      disabled={taken}
      onClick={() => setRescheduleSlot(slot)}
      className={`py-2.5 px-2 rounded-xl border text-xs font-mono tabular-nums transition-colors ${taken ? "bg-[#F3F0FA]/50 text-[#9892A6] cursor-not-allowed line-through border-[#E8E3F2]" : rescheduleSlot === slot ? "bg-[#6956A5] border-[#6956A5] text-white" : "bg-white/80 border-[#E8E3F2] text-[#292344] hover:border-[#6956A5]"}`}
    >
                      {slot}
                    </button>;
  })}
              </div>
            </div>
            {rescheduleError && <p className="text-xs text-[#C94C5C]">{rescheduleError}</p>}
            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <button
    type="button"
    onClick={() => setRescheduleTarget(null)}
    className="glass-btn px-4 py-2 rounded-full text-sm font-semibold text-[#292344] min-h-[42px]"
  >
                Close
              </button>
              <button
    type="button"
    onClick={handleRescheduleSave}
    className="glass-pill-primary px-5 py-2 rounded-full text-sm font-semibold"
  >
                Save New Time
              </button>
            </div>
          </div>
        </div>}

      <PrintDocumentModal
    isOpen={printOpen}
    onClose={() => setPrintOpen(false)}
    appointment={confirmedAppointment}
  />
    </div>;
};
export {
  BookingPage
};
