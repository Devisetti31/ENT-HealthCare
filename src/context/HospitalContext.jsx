import { createContext, useContext, useState, useEffect, useCallback } from "react";
import departmentsData from "../data/departments.json";
import servicesData from "../data/services.json";
import doctorsData from "../data/doctors.json";
import patientsData from "../data/patients.json";
import appointmentsData from "../data/appointments.json";
import prescriptionsData from "../data/prescriptions.json";
import invoicesData from "../data/invoices.json";
import testimonialsData from "../data/testimonials.json";
import faqsData from "../data/faqs.json";
import articlesData from "../data/articles.json";
import { generateUniqueId, getTodayISO } from "../utils/formatters";
const STORAGE_PREFIX = "aurelia_ent_hyd_v1_";
function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}
function saveStorage(key, value) {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch {
  }
}
const INITIAL_RECORDS = [
  {
    id: "REC-901",
    patientId: "PAT-1001",
    title: "Pure-Tone Audiogram Baseline",
    category: "Hearing Test Reports",
    uploadedAt: "2026-11-12",
    fileName: "audiogram_kavya_nov2026.pdf",
    fileSize: "420 KB",
    fileType: "application/pdf",
    notes: "Sample demo file entry showing bilateral normal low-frequency thresholds."
  },
  {
    id: "REC-902",
    patientId: "PAT-1001",
    title: "Paranasal Sinus CT Summary",
    category: "Scan Reports",
    uploadedAt: "2026-12-18",
    fileName: "sinus_ct_summary_demo.pdf",
    fileSize: "1.2 MB",
    fileType: "application/pdf",
    notes: "Sample diagnostic report uploaded ahead of Rhinology consultation."
  },
  {
    id: "REC-903",
    patientId: "PAT-1002",
    title: "Tinnitus Pitch Match Log",
    category: "Hearing Test Reports",
    uploadedAt: "2026-12-15",
    fileName: "tinnitus_evaluation_sample.pdf",
    fileSize: "310 KB",
    fileType: "application/pdf",
    notes: "Sample evaluation document for clinic follow-up."
  }
];
const INITIAL_NOTIFICATIONS = [
  {
    id: "NOTIF-1",
    userId: "PAT-1001",
    role: "patient",
    title: "Appointment Confirmed",
    message: "Your consultation with Dr. Ananya Deshmukh on 23 Dec 2026 at 10:00 AM is confirmed.",
    type: "appointment",
    createdAt: "2026-12-19",
    read: false
  },
  {
    id: "NOTIF-2",
    userId: "PAT-1001",
    role: "patient",
    title: "Pending Invoice Reminder",
    message: "Demo Invoice INV-2026-502 (\u20B91,600) is ready in your Billing & Payments tab.",
    type: "payment",
    createdAt: "2026-12-19",
    read: false
  },
  {
    id: "NOTIF-3",
    userId: "all",
    role: "all",
    title: "Banjara Hills ENT Clinic Hours",
    message: "Regular ENT clinic hours run Mon\u2013Sat 08:30 AM \u2013 06:30 PM. Emergency airway care remains 24/7.",
    type: "announcement",
    createdAt: "2026-12-15",
    read: true
  }
];
const INITIAL_STAFF = [
  {
    id: "STF-DOC-1",
    name: "Dr. Arvind Reddy",
    email: "doctor@aureliaent.demo",
    role: "doctor",
    department: "Otology & Audiology",
    active: true,
    linkedDoctorId: "doc-1"
  },
  {
    id: "STF-DOC-2",
    name: "Dr. Ananya Deshmukh",
    email: "a.deshmukh@aureliaent.demo",
    role: "doctor",
    department: "Rhinology & Sinus Surgery",
    active: true,
    linkedDoctorId: "doc-2"
  },
  {
    id: "STF-REC-1",
    name: "Anjali Rao",
    email: "reception@aureliaent.demo",
    role: "receptionist",
    department: "Front Desk & Patient Intake",
    active: true
  },
  {
    id: "STF-ADM-1",
    name: "Vikram Malhotra",
    email: "admin@aureliaent.demo",
    role: "admin",
    department: "Hospital Administration",
    active: true
  }
];
const INITIAL_CONTENT = {
  hospitalName: "Aurelia ENT Hospital",
  heroHeadline: "Precision Ear, Nose & Throat Care in Hyderabad",
  heroSubheadline: "Subspecialty diagnostics, audiology, endoscopic sinus care, voice therapy, and minimally invasive ENT surgery at our Banjara Hills, Hyderabad campus.",
  emergencyPhone: "+91 40 2335 3680",
  appointmentPhone: "+91 40 2335 7800",
  email: "care@aureliaenthyd.example.com",
  address: "Plot 42, Road No. 12, Banjara Hills, Hyderabad, Telangana 500034",
  workingHours: "Monday \u2013 Saturday: 08:30 AM \u2013 06:30 PM",
  emergencyHours: "24/7 Emergency ENT Triage & Airway Response",
  announcementBanner: "Banjara Hills, Hyderabad \xB7 Same-week diagnostic audiology & endoscopic sinus evaluations."
};
const INITIAL_SETTINGS = {
  slotDurationMinutes: 30,
  defaultConsultationFee: 1200,
  allowVideoConsultations: true,
  emailNotifications: true,
  smsReminders: true,
  workingDays: "Monday - Saturday"
};
const HospitalContext = createContext(null);
const HospitalProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(
    () => loadStorage("currentUser", null)
  );
  const [departments, setDepartments] = useState(
    () => loadStorage("departments", departmentsData)
  );
  const [services, setServices] = useState(
    () => loadStorage("services", servicesData)
  );
  const [doctors, setDoctors] = useState(() => {
    const stored = loadStorage("doctors", doctorsData);
    const defaultsById = new Map(doctorsData.map((d) => [d.id, d]));
    return stored.map((doc) => {
      if (!doc.avatar && defaultsById.get(doc.id)?.avatar) {
        return { ...doc, avatar: defaultsById.get(doc.id).avatar };
      }
      return doc;
    });
  });
  const [patients, setPatients] = useState(
    () => loadStorage("patients", patientsData)
  );
  const [appointments, setAppointments] = useState(
    () => loadStorage("appointments", appointmentsData)
  );
  const [prescriptions, setPrescriptions] = useState(
    () => loadStorage("prescriptions", prescriptionsData)
  );
  const [medicalRecords, setMedicalRecords] = useState(
    () => loadStorage("records", INITIAL_RECORDS)
  );
  const [invoices, setInvoices] = useState(
    () => loadStorage("invoices", invoicesData)
  );
  const [notifications, setNotifications] = useState(
    () => loadStorage("notifications", INITIAL_NOTIFICATIONS)
  );
  const [testimonials, setTestimonials] = useState(
    () => loadStorage("testimonials", testimonialsData)
  );
  const [faqs, setFaqs] = useState(
    () => loadStorage("faqs", faqsData)
  );
  const [articles] = useState(articlesData);
  const [staff, setStaff] = useState(
    () => loadStorage("staff", INITIAL_STAFF)
  );
  const [siteContent, setSiteContent] = useState(
    () => loadStorage("siteContent", INITIAL_CONTENT)
  );
  const [settings, setSettings] = useState(
    () => loadStorage("settings", INITIAL_SETTINGS)
  );
  const [toasts, setToasts] = useState([]);
  const [confirmState, setConfirmState] = useState(null);
  useEffect(() => saveStorage("currentUser", currentUser), [currentUser]);
  useEffect(() => saveStorage("departments", departments), [departments]);
  useEffect(() => saveStorage("services", services), [services]);
  useEffect(() => saveStorage("doctors", doctors), [doctors]);
  useEffect(() => saveStorage("patients", patients), [patients]);
  useEffect(() => saveStorage("appointments", appointments), [appointments]);
  useEffect(() => saveStorage("prescriptions", prescriptions), [prescriptions]);
  useEffect(() => saveStorage("records", medicalRecords), [medicalRecords]);
  useEffect(() => saveStorage("invoices", invoices), [invoices]);
  useEffect(() => saveStorage("notifications", notifications), [notifications]);
  useEffect(() => saveStorage("testimonials", testimonials), [testimonials]);
  useEffect(() => saveStorage("faqs", faqs), [faqs]);
  useEffect(() => saveStorage("staff", staff), [staff]);
  useEffect(() => saveStorage("siteContent", siteContent), [siteContent]);
  useEffect(() => saveStorage("settings", settings), [settings]);
  const showToast = useCallback((message, type = "success") => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);
  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);
  const requestConfirm = useCallback((config) => {
    setConfirmState({ ...config, isOpen: true });
  }, []);
  const closeConfirm = useCallback(() => {
    setConfirmState(null);
  }, []);
  const loginDemoRole = useCallback(
    (role) => {
      let user;
      if (role === "patient") {
        const p = patients[0] || patientsData[0];
        user = {
          id: "USR-PAT-1",
          role: "patient",
          name: p.name,
          email: p.email,
          linkedId: p.id,
          avatar: p.avatar,
          active: true
        };
      } else if (role === "doctor") {
        const d = doctors[0] || doctorsData[0];
        user = {
          id: "USR-DOC-1",
          role: "doctor",
          name: d.name,
          email: "doctor@aureliaent.demo",
          linkedId: d.id,
          avatar: d.avatar,
          active: true
        };
      } else if (role === "receptionist") {
        user = {
          id: "USR-REC-1",
          role: "receptionist",
          name: "Anjali Rao",
          email: "reception@aureliaent.demo",
          linkedId: "STF-REC-1",
          active: true
        };
      } else {
        user = {
          id: "USR-ADM-1",
          role: "admin",
          name: "Vikram Malhotra",
          email: "admin@aureliaent.demo",
          linkedId: "STF-ADM-1",
          active: true
        };
      }
      setCurrentUser(user);
      showToast(`Signed in to ${role} demo portal as ${user.name}.`, "info");
      return user;
    },
    [patients, doctors, showToast]
  );
  const loginWithCredentials = useCallback(
    (email, password, preferredRole) => {
      const normalized = email.trim().toLowerCase();
      if (!normalized || !password.trim()) {
        return { ok: false, error: "Please enter both email and password." };
      }
      if (normalized === "patient@aureliaent.demo" || preferredRole === "patient" && normalized === "kavya.sharma@example.com") {
        return { ok: true, user: loginDemoRole("patient") };
      }
      if (normalized === "doctor@aureliaent.demo") {
        return { ok: true, user: loginDemoRole("doctor") };
      }
      if (normalized === "reception@aureliaent.demo") {
        return { ok: true, user: loginDemoRole("receptionist") };
      }
      if (normalized === "admin@aureliaent.demo") {
        return { ok: true, user: loginDemoRole("admin") };
      }
      const matchedPatient = patients.find((p) => p.email.toLowerCase() === normalized);
      if (matchedPatient) {
        if (!matchedPatient.active) {
          return { ok: false, error: "This patient account is currently inactive." };
        }
        const user = {
          id: `USR-${matchedPatient.id}`,
          role: "patient",
          name: matchedPatient.name,
          email: matchedPatient.email,
          linkedId: matchedPatient.id,
          avatar: matchedPatient.avatar,
          active: true
        };
        setCurrentUser(user);
        showToast(`Welcome back, ${matchedPatient.name}.`, "success");
        return { ok: true, user };
      }
      const matchedStaff = staff.find((s) => s.email.toLowerCase() === normalized);
      if (matchedStaff) {
        if (!matchedStaff.active) {
          return { ok: false, error: "This staff account is deactivated." };
        }
        const user = {
          id: matchedStaff.id,
          role: matchedStaff.role,
          name: matchedStaff.name,
          email: matchedStaff.email,
          linkedId: matchedStaff.linkedDoctorId || matchedStaff.id,
          active: true
        };
        setCurrentUser(user);
        showToast(`Welcome back, ${matchedStaff.name}.`, "success");
        return { ok: true, user };
      }
      return { ok: false, error: "Invalid credentials. Try one of the demo role credentials below." };
    },
    [patients, staff, loginDemoRole, showToast]
  );
  const registerPatient = useCallback(
    (data) => {
      const exists = patients.some((p) => p.email.toLowerCase() === data.email.trim().toLowerCase());
      if (exists) {
        return { ok: false, error: "An account with this email already exists." };
      }
      const newPatient = {
        id: generateUniqueId("PAT"),
        name: data.name.trim(),
        email: data.email.trim(),
        phone: data.phone.trim(),
        dob: data.dob,
        gender: data.gender,
        address: "Hyderabad, Telangana",
        emergencyContactName: "Not specified",
        emergencyContactPhone: data.phone.trim(),
        bloodGroup: "O+",
        active: true,
        registeredAt: getTodayISO()
      };
      setPatients((prev) => [newPatient, ...prev]);
      const user = {
        id: `USR-${newPatient.id}`,
        role: "patient",
        name: newPatient.name,
        email: newPatient.email,
        linkedId: newPatient.id,
        active: true
      };
      setCurrentUser(user);
      showToast("Demo patient account created and signed in.", "success");
      return { ok: true, user };
    },
    [patients, showToast]
  );
  const logout = useCallback(() => {
    setCurrentUser(null);
    showToast("Signed out cleanly.", "info");
  }, [showToast]);
  const isSlotOccupied = useCallback(
    (doctorId, date, timeSlot, excludeAppointmentId) => {
      return appointments.some(
        (apt) => apt.id !== excludeAppointmentId && apt.doctorId === doctorId && apt.date === date && apt.timeSlot === timeSlot && apt.status !== "Cancelled"
      );
    },
    [appointments]
  );
  const createAppointment = useCallback(
    (payload) => {
      if (isSlotOccupied(payload.doctorId, payload.date, payload.timeSlot)) {
        return {
          ok: false,
          error: "This time slot was just reserved. Please select another available slot."
        };
      }
      const doctor = doctors.find((d) => d.id === payload.doctorId);
      const dept = departments.find((d) => d.id === payload.departmentId);
      if (!doctor || !dept) {
        return { ok: false, error: "Selected doctor or department was not found." };
      }
      let resolvedPatientId = payload.patientId;
      if (!resolvedPatientId) {
        const existingPatient = patients.find(
          (p) => p.email.toLowerCase() === payload.patientEmail.trim().toLowerCase()
        );
        if (existingPatient) {
          resolvedPatientId = existingPatient.id;
        } else {
          const created = {
            id: generateUniqueId("PAT"),
            name: payload.patientName.trim(),
            email: payload.patientEmail.trim(),
            phone: payload.patientPhone.trim(),
            dob: "1990-01-01",
            gender: "Other",
            address: "Registered via Appointment Booking",
            emergencyContactName: "On File",
            emergencyContactPhone: payload.patientPhone.trim(),
            bloodGroup: "O+",
            active: true,
            registeredAt: getTodayISO()
          };
          setPatients((prev) => [created, ...prev]);
          resolvedPatientId = created.id;
        }
      }
      const fee = payload.consultationType === "Follow-up consultation" ? Math.round(doctor.consultationFee * 0.7) : doctor.consultationFee;
      const newApt = {
        id: `APT-2026-${Math.floor(1e3 + Math.random() * 8999)}`,
        patientId: resolvedPatientId,
        patientName: payload.patientName.trim(),
        patientPhone: payload.patientPhone.trim(),
        patientEmail: payload.patientEmail.trim(),
        doctorId: doctor.id,
        doctorName: doctor.name,
        departmentId: dept.id,
        departmentName: dept.name,
        serviceName: payload.serviceName,
        date: payload.date,
        timeSlot: payload.timeSlot,
        consultationType: payload.consultationType,
        status: "Confirmed",
        fee,
        notes: payload.notes,
        createdAt: getTodayISO()
      };
      setAppointments((prev) => [newApt, ...prev]);
      const newInv = {
        id: `INV-2026-${Math.floor(600 + Math.random() * 399)}`,
        appointmentId: newApt.id,
        patientId: resolvedPatientId,
        patientName: newApt.patientName,
        doctorName: doctor.name,
        date: getTodayISO(),
        dueDate: payload.date,
        items: [{ description: `${payload.consultationType} \u2014 ${dept.shortTitle}`, amount: fee }],
        totalAmount: fee,
        status: "Pending"
      };
      setInvoices((prev) => [newInv, ...prev]);
      setNotifications((prev) => [
        {
          id: generateUniqueId("NOTIF"),
          userId: resolvedPatientId,
          role: "patient",
          title: "Appointment Confirmed",
          message: `Booking ${newApt.id} with ${doctor.name} on ${payload.date} at ${payload.timeSlot}.`,
          type: "appointment",
          createdAt: getTodayISO(),
          read: false
        },
        ...prev
      ]);
      showToast(`Appointment ${newApt.id} confirmed.`, "success");
      return { ok: true, appointment: newApt };
    },
    [doctors, departments, patients, isSlotOccupied, showToast]
  );
  const updateAppointmentStatus = useCallback(
    (id, status) => {
      setAppointments((prev) => prev.map((a) => a.id === id ? { ...a, status } : a));
      const target = appointments.find((a) => a.id === id);
      if (target && status === "Cancelled") {
        setNotifications((prev) => [
          {
            id: generateUniqueId("NOTIF"),
            userId: target.patientId,
            role: "patient",
            title: "Appointment Cancelled",
            message: `Appointment ${target.id} scheduled for ${target.date} has been cancelled.`,
            type: "cancellation",
            createdAt: getTodayISO(),
            read: false
          },
          ...prev
        ]);
      }
      showToast(`Appointment ${id} updated to ${status}.`, "info");
    },
    [appointments, showToast]
  );
  const rescheduleAppointment = useCallback(
    (id, date, timeSlot) => {
      const target = appointments.find((a) => a.id === id);
      if (!target) return { ok: false, error: "Appointment not found." };
      if (isSlotOccupied(target.doctorId, date, timeSlot, id)) {
        return { ok: false, error: "Selected time slot is already occupied." };
      }
      setAppointments(
        (prev) => prev.map((a) => a.id === id ? { ...a, date, timeSlot, status: "Confirmed" } : a)
      );
      showToast(`Appointment ${id} rescheduled to ${date} at ${timeSlot}.`, "success");
      return { ok: true };
    },
    [appointments, isSlotOccupied, showToast]
  );
  const reassignAppointmentDoctor = useCallback(
    (id, doctorId) => {
      const doc = doctors.find((d) => d.id === doctorId);
      if (!doc) return;
      const dept = departments.find((dp) => dp.id === doc.departmentId);
      setAppointments(
        (prev) => prev.map(
          (a) => a.id === id ? {
            ...a,
            doctorId: doc.id,
            doctorName: doc.name,
            departmentId: doc.departmentId,
            departmentName: dept ? dept.name : a.departmentName
          } : a
        )
      );
      showToast(`Assigned ${doc.name} to appointment ${id}.`, "success");
    },
    [doctors, departments, showToast]
  );
  const addPatient = useCallback(
    (patient) => {
      const created = {
        ...patient,
        id: generateUniqueId("PAT"),
        active: true,
        registeredAt: getTodayISO()
      };
      setPatients((prev) => [created, ...prev]);
      showToast(`Patient ${created.name} registered (${created.id}).`, "success");
      return created;
    },
    [showToast]
  );
  const updatePatient = useCallback(
    (id, updates) => {
      setPatients((prev) => prev.map((p) => p.id === id ? { ...p, ...updates } : p));
      if (currentUser?.linkedId === id) {
        setCurrentUser(
          (prev) => prev ? {
            ...prev,
            name: updates.name ?? prev.name,
            email: updates.email ?? prev.email,
            avatar: updates.avatar ?? prev.avatar
          } : null
        );
      }
      showToast("Patient profile updated.", "success");
    },
    [currentUser, showToast]
  );
  const togglePatientStatus = useCallback(
    (id) => {
      setPatients((prev) => prev.map((p) => p.id === id ? { ...p, active: !p.active } : p));
      showToast("Patient account status updated.", "info");
    },
    [showToast]
  );
  const addDoctor = useCallback(
    (doc) => {
      const created = {
        ...doc,
        id: `doc-${Date.now()}`,
        rating: 4.9,
        reviewCount: 0,
        feedback: []
      };
      setDoctors((prev) => [created, ...prev]);
      showToast(`Added ${created.name} to specialist directory.`, "success");
      return created;
    },
    [showToast]
  );
  const updateDoctor = useCallback(
    (id, updates) => {
      setDoctors((prev) => prev.map((d) => d.id === id ? { ...d, ...updates } : d));
      showToast("Doctor record updated.", "success");
    },
    [showToast]
  );
  const deleteDoctor = useCallback(
    (id) => {
      setDoctors((prev) => prev.filter((d) => d.id !== id));
      showToast("Doctor removed from directory.", "info");
    },
    [showToast]
  );
  const toggleDoctorActive = useCallback(
    (id) => {
      setDoctors((prev) => prev.map((d) => d.id === id ? { ...d, active: !d.active } : d));
      showToast("Doctor availability status updated.", "info");
    },
    [showToast]
  );
  const addDepartment = useCallback(
    (dept) => {
      const created = {
        ...dept,
        id: `dept-${Date.now()}`,
        serviceCount: 0
      };
      setDepartments((prev) => [...prev, created]);
      showToast(`Department "${created.name}" added.`, "success");
    },
    [showToast]
  );
  const updateDepartment = useCallback(
    (id, updates) => {
      setDepartments((prev) => prev.map((d) => d.id === id ? { ...d, ...updates } : d));
      showToast("Department updated.", "success");
    },
    [showToast]
  );
  const deleteDepartment = useCallback(
    (id) => {
      setDepartments((prev) => prev.filter((d) => d.id !== id));
      showToast("Department deleted.", "info");
    },
    [showToast]
  );
  const addService = useCallback(
    (service) => {
      const created = {
        ...service,
        id: `srv-${Date.now()}`
      };
      setServices((prev) => [created, ...prev]);
      showToast(`Service "${created.name}" created.`, "success");
    },
    [showToast]
  );
  const updateService = useCallback(
    (id, updates) => {
      setServices((prev) => prev.map((s) => s.id === id ? { ...s, ...updates } : s));
      showToast("Service updated.", "success");
    },
    [showToast]
  );
  const toggleServicePublished = useCallback(
    (id) => {
      setServices((prev) => prev.map((s) => s.id === id ? { ...s, published: !s.published } : s));
      showToast("Service publication status updated.", "info");
    },
    [showToast]
  );
  const createPrescription = useCallback(
    (rx) => {
      const created = {
        ...rx,
        id: `RX-2026-${Math.floor(400 + Math.random() * 599)}`,
        isSampleDemo: true
      };
      setPrescriptions((prev) => [created, ...prev]);
      showToast(`Sample prescription ${created.id} saved.`, "success");
      return created;
    },
    [showToast]
  );
  const addMedicalRecord = useCallback(
    (record) => {
      const created = {
        ...record,
        id: generateUniqueId("REC"),
        uploadedAt: getTodayISO()
      };
      setMedicalRecords((prev) => [created, ...prev]);
      showToast("Medical document added to local browser preview.", "success");
      return created;
    },
    [showToast]
  );
  const deleteMedicalRecord = useCallback(
    (id) => {
      setMedicalRecords((prev) => prev.filter((r) => r.id !== id));
      showToast("Record removed from browser list.", "info");
    },
    [showToast]
  );
  const createInvoice = useCallback(
    (inv) => {
      const created = {
        ...inv,
        id: `INV-2026-${Math.floor(600 + Math.random() * 399)}`,
        date: getTodayISO(),
        dueDate: "2027-01-10"
      };
      setInvoices((prev) => [created, ...prev]);
      showToast(`Invoice ${created.id} generated.`, "success");
      return created;
    },
    [showToast]
  );
  const payInvoice = useCallback(
    (id, method) => {
      setInvoices(
        (prev) => prev.map(
          (inv) => inv.id === id ? { ...inv, status: "Paid", paymentMethod: method, paidAt: getTodayISO() } : inv
        )
      );
      const target = invoices.find((i) => i.id === id);
      if (target) {
        setNotifications((prev) => [
          {
            id: generateUniqueId("NOTIF"),
            userId: target.patientId,
            role: "patient",
            title: "Simulated Payment Recorded",
            message: `Invoice ${target.id} (\u20B9${target.totalAmount.toLocaleString("en-IN")}) marked as Paid via ${method}.`,
            type: "payment",
            createdAt: getTodayISO(),
            read: false
          },
          ...prev
        ]);
      }
      showToast(`Simulated payment recorded for ${id}.`, "success");
    },
    [invoices, showToast]
  );
  const markNotificationRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: !n.read } : n));
  }, []);
  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast("All notifications marked as read.", "info");
  }, [showToast]);
  const submitTestimonial = useCallback(
    (item) => {
      const created = {
        ...item,
        id: generateUniqueId("TEST"),
        date: getTodayISO(),
        approved: false
      };
      setTestimonials((prev) => [created, ...prev]);
      showToast("Thank you! Your review has been submitted for admin approval.", "success");
    },
    [showToast]
  );
  const approveTestimonial = useCallback(
    (id, approved) => {
      setTestimonials((prev) => prev.map((t) => t.id === id ? { ...t, approved } : t));
      showToast(approved ? "Testimonial approved and published." : "Testimonial hidden.", "info");
    },
    [showToast]
  );
  const deleteTestimonial = useCallback(
    (id) => {
      setTestimonials((prev) => prev.filter((t) => t.id !== id));
      showToast("Testimonial removed.", "info");
    },
    [showToast]
  );
  const addFaq = useCallback(
    (faq) => {
      setFaqs((prev) => [...prev, { ...faq, id: generateUniqueId("FAQ") }]);
      showToast("FAQ added.", "success");
    },
    [showToast]
  );
  const deleteFaq = useCallback(
    (id) => {
      setFaqs((prev) => prev.filter((f) => f.id !== id));
      showToast("FAQ deleted.", "info");
    },
    [showToast]
  );
  const addStaff = useCallback(
    (account) => {
      setStaff((prev) => [{ ...account, id: generateUniqueId("STF") }, ...prev]);
      showToast(`Staff account for ${account.name} created.`, "success");
    },
    [showToast]
  );
  const toggleStaffActive = useCallback(
    (id) => {
      setStaff((prev) => prev.map((s) => s.id === id ? { ...s, active: !s.active } : s));
      showToast("Staff account status updated.", "info");
    },
    [showToast]
  );
  const updateStaffRole = useCallback(
    (id, role) => {
      setStaff((prev) => prev.map((s) => s.id === id ? { ...s, role } : s));
      showToast("Staff role updated.", "success");
    },
    [showToast]
  );
  const updateSiteContent = useCallback(
    (updates) => {
      setSiteContent((prev) => ({ ...prev, ...updates }));
      showToast("Website content saved.", "success");
    },
    [showToast]
  );
  const updateSettings = useCallback(
    (updates) => {
      setSettings((prev) => ({ ...prev, ...updates }));
      showToast("Hospital settings saved.", "success");
    },
    [showToast]
  );
  const resetDemoData = useCallback(() => {
    Object.keys(localStorage).forEach((k) => {
      if (k.startsWith(STORAGE_PREFIX)) localStorage.removeItem(k);
    });
    setDepartments(departmentsData);
    setServices(servicesData);
    setDoctors(doctorsData);
    setPatients(patientsData);
    setAppointments(appointmentsData);
    setPrescriptions(prescriptionsData);
    setMedicalRecords(INITIAL_RECORDS);
    setInvoices(invoicesData);
    setNotifications(INITIAL_NOTIFICATIONS);
    setTestimonials(testimonialsData);
    setFaqs(faqsData);
    setStaff(INITIAL_STAFF);
    setSiteContent(INITIAL_CONTENT);
    setSettings(INITIAL_SETTINGS);
    showToast("All demonstration records reset to initial defaults.", "info");
  }, [showToast]);
  return <HospitalContext.Provider
    value={{
      currentUser,
      departments,
      services,
      doctors,
      patients,
      appointments,
      prescriptions,
      medicalRecords,
      invoices,
      notifications,
      testimonials,
      faqs,
      articles,
      staff,
      siteContent,
      settings,
      toasts,
      confirmState,
      showToast,
      dismissToast,
      requestConfirm,
      closeConfirm,
      loginWithCredentials,
      loginDemoRole,
      registerPatient,
      logout,
      isSlotOccupied,
      createAppointment,
      updateAppointmentStatus,
      rescheduleAppointment,
      reassignAppointmentDoctor,
      addPatient,
      updatePatient,
      togglePatientStatus,
      addDoctor,
      updateDoctor,
      deleteDoctor,
      toggleDoctorActive,
      addDepartment,
      updateDepartment,
      deleteDepartment,
      addService,
      updateService,
      toggleServicePublished,
      createPrescription,
      addMedicalRecord,
      deleteMedicalRecord,
      createInvoice,
      payInvoice,
      markNotificationRead,
      markAllNotificationsRead,
      submitTestimonial,
      approveTestimonial,
      deleteTestimonial,
      addFaq,
      deleteFaq,
      addStaff,
      toggleStaffActive,
      updateStaffRole,
      updateSiteContent,
      updateSettings,
      resetDemoData
    }}
  >
      {children}
    </HospitalContext.Provider>;
};
function useHospital() {
  const ctx = useContext(HospitalContext);
  if (!ctx) throw new Error("useHospital must be used inside HospitalProvider");
  return ctx;
}
export {
  HospitalProvider,
  useHospital
};
