import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { HospitalProvider } from "./context/HospitalContext";
import { PublicLayout } from "./layouts/PublicLayout";
import { PortalLayout } from "./layouts/PortalLayout";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import { ToastContainer } from "./components/common/ToastContainer";
import { ConfirmModal } from "./components/common/ConfirmModal";
import { ScrollToTopButton } from "./components/common/ScrollToTopButton";
import { HomePage } from "./pages/public/HomePage";
import { scheduleIdlePrefetch } from "./utils/prefetch";
const AboutPage = lazy(() => import("./pages/public/AboutPage").then((m) => ({ default: m.AboutPage })));
const ServicesPage = lazy(() => import("./pages/public/ServicesPage").then((m) => ({ default: m.ServicesPage })));
const ServiceDetailPage = lazy(() => import("./pages/public/ServiceDetailPage").then((m) => ({ default: m.ServiceDetailPage })));
const DoctorsPage = lazy(() => import("./pages/public/DoctorsPage").then((m) => ({ default: m.DoctorsPage })));
const DoctorProfilePage = lazy(() => import("./pages/public/DoctorProfilePage").then((m) => ({ default: m.DoctorProfilePage })));
const BookingPage = lazy(() => import("./pages/public/BookingPage").then((m) => ({ default: m.BookingPage })));
const ContactPage = lazy(() => import("./pages/public/ContactPage").then((m) => ({ default: m.ContactPage })));
const LoginPage = lazy(() => import("./pages/public/LoginPage").then((m) => ({ default: m.LoginPage })));
const BlogPage = lazy(() => import("./pages/public/BlogPage").then((m) => ({ default: m.BlogPage })));
const BlogDetailPage = lazy(() => import("./pages/public/BlogDetailPage").then((m) => ({ default: m.BlogDetailPage })));
const FaqPage = lazy(() => import("./pages/public/FaqPage").then((m) => ({ default: m.FaqPage })));
const GalleryPage = lazy(() => import("./pages/public/GalleryPage").then((m) => ({ default: m.GalleryPage })));
const EmergencyPage = lazy(() => import("./pages/public/EmergencyPage").then((m) => ({ default: m.EmergencyPage })));
const SearchPage = lazy(() => import("./pages/public/SearchPage").then((m) => ({ default: m.SearchPage })));
const NotFoundPage = lazy(() => import("./pages/public/NotFoundPage").then((m) => ({ default: m.NotFoundPage })));
const PatientDashboard = lazy(() => import("./pages/patient/PatientDashboard").then((m) => ({ default: m.PatientDashboard })));
const PatientProfile = lazy(() => import("./pages/patient/PatientProfile").then((m) => ({ default: m.PatientProfile })));
const PatientAppointments = lazy(() => import("./pages/patient/PatientAppointments").then((m) => ({ default: m.PatientAppointments })));
const PatientRecords = lazy(() => import("./pages/patient/PatientRecords").then((m) => ({ default: m.PatientRecords })));
const PatientPrescriptions = lazy(() => import("./pages/patient/PatientPrescriptions").then((m) => ({ default: m.PatientPrescriptions })));
const PatientBilling = lazy(() => import("./pages/patient/PatientBilling").then((m) => ({ default: m.PatientBilling })));
const PatientNotifications = lazy(() => import("./pages/patient/PatientNotifications").then((m) => ({ default: m.PatientNotifications })));
const DoctorDashboard = lazy(() => import("./pages/doctor/DoctorDashboard").then((m) => ({ default: m.DoctorDashboard })));
const DoctorAppointments = lazy(() => import("./pages/doctor/DoctorAppointments").then((m) => ({ default: m.DoctorAppointments })));
const DoctorSchedule = lazy(() => import("./pages/doctor/DoctorSchedule").then((m) => ({ default: m.DoctorSchedule })));
const DoctorPatients = lazy(() => import("./pages/doctor/DoctorPatients").then((m) => ({ default: m.DoctorPatients })));
const DoctorPrescriptions = lazy(() => import("./pages/doctor/DoctorPrescriptions").then((m) => ({ default: m.DoctorPrescriptions })));
const ReceptionistDashboard = lazy(() => import("./pages/receptionist/ReceptionistDashboard").then((m) => ({ default: m.ReceptionistDashboard })));
const ReceptionistPatients = lazy(() => import("./pages/receptionist/ReceptionistPatients").then((m) => ({ default: m.ReceptionistPatients })));
const ReceptionistAppointments = lazy(() => import("./pages/receptionist/ReceptionistAppointments").then((m) => ({ default: m.ReceptionistAppointments })));
const ReceptionistBilling = lazy(() => import("./pages/receptionist/ReceptionistBilling").then((m) => ({ default: m.ReceptionistBilling })));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard").then((m) => ({ default: m.AdminDashboard })));
const AdminDoctors = lazy(() => import("./pages/admin/AdminDoctors").then((m) => ({ default: m.AdminDoctors })));
const AdminPatients = lazy(() => import("./pages/admin/AdminPatients").then((m) => ({ default: m.AdminPatients })));
const AdminAppointments = lazy(() => import("./pages/admin/AdminAppointments").then((m) => ({ default: m.AdminAppointments })));
const AdminDepartments = lazy(() => import("./pages/admin/AdminDepartments").then((m) => ({ default: m.AdminDepartments })));
const AdminServices = lazy(() => import("./pages/admin/AdminServices").then((m) => ({ default: m.AdminServices })));
const AdminStaff = lazy(() => import("./pages/admin/AdminStaff").then((m) => ({ default: m.AdminStaff })));
const AdminBilling = lazy(() => import("./pages/admin/AdminBilling").then((m) => ({ default: m.AdminBilling })));
const AdminContent = lazy(() => import("./pages/admin/AdminContent").then((m) => ({ default: m.AdminContent })));
const AdminReports = lazy(() => import("./pages/admin/AdminReports").then((m) => ({ default: m.AdminReports })));
const AdminSettings = lazy(() => import("./pages/admin/AdminSettings").then((m) => ({ default: m.AdminSettings })));
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};
const PageLoader = () => <div className="max-w-[1100px] mx-auto px-6 py-16">
    <div className="animate-pulse space-y-4">
      <div className="h-7 w-56 bg-[#EDE9FE] rounded-lg" />
      <div className="h-4 w-80 bg-[#EDE9FE] rounded-lg" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
        <div className="h-36 bg-white border border-[#E8E3F2] rounded-2xl" />
        <div className="h-36 bg-white border border-[#E8E3F2] rounded-2xl" />
        <div className="h-36 bg-white border border-[#E8E3F2] rounded-2xl" />
      </div>
    </div>
  </div>;
function App() {
  useEffect(() => scheduleIdlePrefetch(), []);
  return <HospitalProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {
    /* Public Website Routes */
  }
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route path="/doctors" element={<DoctorsPage />} />
              <Route path="/doctors/:id" element={<DoctorProfilePage />} />
              <Route path="/book-appointment" element={<BookingPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogDetailPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/emergency" element={<EmergencyPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>

            {
    /* Patient Portal Routes */
  }
            <Route
    path="/patient"
    element={<ProtectedRoute allowedRole="patient">
                  <PortalLayout />
                </ProtectedRoute>}
  >
              <Route index element={<PatientDashboard />} />
              <Route path="profile" element={<PatientProfile />} />
              <Route path="appointments" element={<PatientAppointments />} />
              <Route path="records" element={<PatientRecords />} />
              <Route path="prescriptions" element={<PatientPrescriptions />} />
              <Route path="billing" element={<PatientBilling />} />
              <Route path="notifications" element={<PatientNotifications />} />
            </Route>

            {
    /* Doctor Portal Routes */
  }
            <Route
    path="/doctor"
    element={<ProtectedRoute allowedRole="doctor">
                  <PortalLayout />
                </ProtectedRoute>}
  >
              <Route index element={<DoctorDashboard />} />
              <Route path="appointments" element={<DoctorAppointments />} />
              <Route path="schedule" element={<DoctorSchedule />} />
              <Route path="patients" element={<DoctorPatients />} />
              <Route path="prescriptions" element={<DoctorPrescriptions />} />
            </Route>

            {
    /* Receptionist Portal Routes */
  }
            <Route
    path="/receptionist"
    element={<ProtectedRoute allowedRole="receptionist">
                  <PortalLayout />
                </ProtectedRoute>}
  >
              <Route index element={<ReceptionistDashboard />} />
              <Route path="appointments" element={<ReceptionistAppointments />} />
              <Route path="patients" element={<ReceptionistPatients />} />
              <Route path="billing" element={<ReceptionistBilling />} />
            </Route>

            {
    /* Admin Portal Routes */
  }
            <Route
    path="/admin"
    element={<ProtectedRoute allowedRole="admin">
                  <PortalLayout />
                </ProtectedRoute>}
  >
              <Route index element={<AdminDashboard />} />
              <Route path="doctors" element={<AdminDoctors />} />
              <Route path="patients" element={<AdminPatients />} />
              <Route path="appointments" element={<AdminAppointments />} />
              <Route path="departments" element={<AdminDepartments />} />
              <Route path="services" element={<AdminServices />} />
              <Route path="staff" element={<AdminStaff />} />
              <Route path="billing" element={<AdminBilling />} />
              <Route path="content" element={<AdminContent />} />
              <Route path="reports" element={<AdminReports />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>
          </Routes>
        </Suspense>
        <ToastContainer />
        <ConfirmModal />
        <ScrollToTopButton />
      </BrowserRouter>
    </HospitalProvider>;
}
export {
  App as default
};
