import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./lib/ThemeContext";
import { ToastProvider } from "./components/Toast";

import Splash from "./pages/Splash";
import Welcome from "./pages/Welcome";
import NotFound from "./pages/NotFound";
import Error500 from "./pages/Error500";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import PatientRegister from "./pages/auth/PatientRegister";
import DoctorRegister from "./pages/auth/DoctorRegister";

import DashboardLayout from "./layouts/DashboardLayout";
import { patientNav, doctorNav, adminNav } from "./lib/nav";
import { currentPatient, currentDoctor, currentAdmin } from "./lib/mockData";

import PatientHome from "./pages/patient/PatientHome";
import AIChat from "./pages/patient/AIChat";
import SymptomChecker from "./pages/patient/SymptomChecker";
import ReportAnalyzer from "./pages/patient/ReportAnalyzer";
import MedicineChecker from "./pages/patient/MedicineChecker";
import Appointments from "./pages/patient/Appointments";
import MedicineReminder from "./pages/patient/MedicineReminder";
import HealthScore from "./pages/patient/HealthScore";
import Timeline from "./pages/patient/Timeline";
import VoiceAssistant from "./pages/patient/VoiceAssistant";
import Education from "./pages/patient/Education";
import PatientProfile from "./pages/patient/PatientProfile";
import PatientSettings from "./pages/patient/PatientSettings";

import DoctorHome from "./pages/doctor/DoctorHome";
import DoctorPatients from "./pages/doctor/DoctorPatients";
import DoctorAppointments from "./pages/doctor/DoctorAppointments";
import AISummary from "./pages/doctor/AISummary";
import Prescription from "./pages/doctor/Prescription";
import FollowUps from "./pages/doctor/FollowUps";
import DrugInteractions from "./pages/doctor/DrugInteractions";
import HealthRecords from "./pages/doctor/HealthRecords";
import DoctorEducation from "./pages/doctor/DoctorEducation";
import DoctorProfile from "./pages/doctor/DoctorProfile";
import DoctorSettings from "./pages/doctor/DoctorSettings";

import AdminHome from "./pages/admin/AdminHome";
import UserManagement from "./pages/admin/UserManagement";
import DoctorVerification from "./pages/admin/DoctorVerification";
import AdminAppointments from "./pages/admin/AdminAppointments";
import ReportsAnalytics from "./pages/admin/ReportsAnalytics";
import AIQuality from "./pages/admin/AIQuality";
import EarlyWarning from "./pages/admin/EarlyWarning";
import KnowledgeBase from "./pages/admin/KnowledgeBase";
import Feedback from "./pages/admin/Feedback";
import SystemSettings from "./pages/admin/SystemSettings";
import AuditLog from "./pages/admin/AuditLog";

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ToastProvider>
          <Routes>
            <Route path="/" element={<Splash />} />
            <Route path="/welcome" element={<Welcome />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/register/patient" element={<PatientRegister />} />
            <Route path="/register/doctor" element={<DoctorRegister />} />

            <Route path="/patient" element={<DashboardLayout role="patient" items={patientNav} user={{ name: currentPatient.name, sub: "Patient" }} />}>
              <Route index element={<PatientHome />} />
              <Route path="ai-chat" element={<AIChat />} />
              <Route path="symptom-checker" element={<SymptomChecker />} />
              <Route path="report-analyzer" element={<ReportAnalyzer />} />
              <Route path="medicine-checker" element={<MedicineChecker />} />
              <Route path="appointments" element={<Appointments />} />
              <Route path="reminders" element={<MedicineReminder />} />
              <Route path="health-score" element={<HealthScore />} />
              <Route path="timeline" element={<Timeline />} />
              <Route path="voice-assistant" element={<VoiceAssistant />} />
              <Route path="education" element={<Education />} />
              <Route path="profile" element={<PatientProfile />} />
              <Route path="settings" element={<PatientSettings />} />
            </Route>

            <Route path="/doctor" element={<DashboardLayout role="doctor" items={doctorNav} user={{ name: currentDoctor.name, sub: currentDoctor.specialization }} />}>
              <Route index element={<DoctorHome />} />
              <Route path="patients" element={<DoctorPatients />} />
              <Route path="appointments" element={<DoctorAppointments />} />
              <Route path="ai-summary" element={<AISummary />} />
              <Route path="prescription" element={<Prescription />} />
              <Route path="follow-ups" element={<FollowUps />} />
              <Route path="drug-interactions" element={<DrugInteractions />} />
              <Route path="health-records" element={<HealthRecords />} />
              <Route path="education" element={<DoctorEducation />} />
              <Route path="profile" element={<DoctorProfile />} />
              <Route path="settings" element={<DoctorSettings />} />
            </Route>

            <Route path="/admin" element={<DashboardLayout role="admin" items={adminNav} user={{ name: currentAdmin.name, sub: currentAdmin.role }} />}>
              <Route index element={<AdminHome />} />
              <Route path="users" element={<UserManagement />} />
              <Route path="verification" element={<DoctorVerification />} />
              <Route path="appointments" element={<AdminAppointments />} />
              <Route path="analytics" element={<ReportsAnalytics />} />
              <Route path="ai-quality" element={<AIQuality />} />
              <Route path="early-warning" element={<EarlyWarning />} />
              <Route path="knowledge-base" element={<KnowledgeBase />} />
              <Route path="feedback" element={<Feedback />} />
              <Route path="settings" element={<SystemSettings />} />
              <Route path="audit-log" element={<AuditLog />} />
            </Route>

            <Route path="/500" element={<Error500 />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ToastProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
