import {
  LayoutDashboard, MessageCircle, Stethoscope, ScanLine, Pill, CalendarCheck,
  AlarmClock, HeartPulse, History, Mic, BookOpen, UserCircle, Settings,
  Users, CalendarClock, Sparkles, FileText, Repeat, FlaskConical, ClipboardList,
  GraduationCap, ShieldCheck, BarChart3, Gauge, AlertTriangle, Database,
  MessageSquare, FileClock,
} from "lucide-react";

export const patientNav = [
  { to: "/patient", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/patient/ai-chat", label: "AI Chat", icon: MessageCircle },
  { to: "/patient/symptom-checker", label: "Symptom Checker", icon: Stethoscope },
  { to: "/patient/report-analyzer", label: "Report & Image Analyzer", icon: ScanLine },
  { to: "/patient/medicine-checker", label: "Medicine Checker", icon: Pill },
  { to: "/patient/appointments", label: "Appointments", icon: CalendarCheck },
  { to: "/patient/reminders", label: "Medicine Reminder", icon: AlarmClock },
  { to: "/patient/health-score", label: "Health Score & Records", icon: HeartPulse },
  { to: "/patient/timeline", label: "Timeline", icon: History },
  { to: "/patient/voice-assistant", label: "Voice Assistant", icon: Mic },
  { to: "/patient/education", label: "Education", icon: BookOpen },
  { to: "/patient/profile", label: "Profile", icon: UserCircle },
  { to: "/patient/settings", label: "Settings", icon: Settings },
];

export const doctorNav = [
  { to: "/doctor", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/doctor/patients", label: "Patients", icon: Users },
  { to: "/doctor/appointments", label: "Appointments", icon: CalendarClock },
  { to: "/doctor/ai-summary", label: "AI Patient Summary", icon: Sparkles },
  { to: "/doctor/prescription", label: "Prescription", icon: FileText },
  { to: "/doctor/follow-ups", label: "Follow-ups", icon: Repeat },
  { to: "/doctor/drug-interactions", label: "Drug Interaction Record", icon: FlaskConical },
  { to: "/doctor/health-records", label: "Health Records", icon: ClipboardList },
  { to: "/doctor/education", label: "Education", icon: GraduationCap },
  { to: "/doctor/profile", label: "Profile", icon: UserCircle },
  { to: "/doctor/settings", label: "Settings", icon: Settings },
];

export const adminNav = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/users", label: "User Management", icon: Users },
  { to: "/admin/verification", label: "Doctor Verification", icon: ShieldCheck },
  { to: "/admin/appointments", label: "Appointments", icon: CalendarClock },
  { to: "/admin/analytics", label: "Reports & Analytics", icon: BarChart3 },
  { to: "/admin/ai-quality", label: "AI Quality Data", icon: Gauge },
  { to: "/admin/early-warning", label: "Early Warning", icon: AlertTriangle },
  { to: "/admin/knowledge-base", label: "Knowledge Base (RAG)", icon: Database },
  { to: "/admin/feedback", label: "Feedback", icon: MessageSquare },
  { to: "/admin/settings", label: "System Settings", icon: Settings },
  { to: "/admin/audit-log", label: "Audit Log", icon: FileClock },
];

export const roleTheme = {
  patient: {
    gradient: "from-teal-500 to-cyan-600",
    ring: "ring-teal-500",
    text: "text-teal-600",
    bg: "bg-teal-50",
    active: "bg-teal-600 text-white shadow-teal-600/30",
    soft: "bg-teal-500/10",
  },
  doctor: {
    gradient: "from-indigo-500 to-blue-600",
    ring: "ring-indigo-500",
    text: "text-indigo-600",
    bg: "bg-indigo-50",
    active: "bg-indigo-600 text-white shadow-indigo-600/30",
    soft: "bg-indigo-500/10",
  },
  admin: {
    gradient: "from-violet-600 to-fuchsia-700",
    ring: "ring-violet-600",
    text: "text-violet-600",
    bg: "bg-violet-50",
    active: "bg-violet-700 text-white shadow-violet-700/30",
    soft: "bg-violet-500/10",
  },
};
