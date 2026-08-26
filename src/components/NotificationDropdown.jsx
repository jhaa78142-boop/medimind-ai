import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, CalendarCheck, ShieldCheck, Sparkles, AlertTriangle } from "lucide-react";
import { roleTheme } from "../lib/nav";

const notificationsByRole = {
  patient: [
    { icon: FileText, title: "Dr. Verma sent a follow-up note", detail: "Regarding your Aug 10 lipid profile.", time: "12 min ago" },
    { icon: CalendarCheck, title: "Appointment confirmed", detail: "Dr. Anjali Verma · Aug 15, 10:30 AM", time: "1 hr ago" },
    { icon: Sparkles, title: "New AI health insight ready", detail: "Your weekly vitals summary has been generated.", time: "3 hrs ago" },
  ],
  doctor: [
    { icon: FileText, title: "3 new patient reports to review", detail: "Uploaded ahead of today's consultations.", time: "20 min ago" },
    { icon: CalendarCheck, title: "New appointment booked", detail: "Farhan Sheikh · 3:30 PM today", time: "1 hr ago" },
    { icon: Sparkles, title: "AI summary ready", detail: "Aditya Verma's coronary risk screening.", time: "2 hrs ago" },
  ],
  admin: [
    { icon: ShieldCheck, title: "2 doctors pending verification", detail: "Dr. Farhan Sheikh, Dr. Ritu Kapoor awaiting review.", time: "35 min ago" },
    { icon: AlertTriangle, title: "Early warning: respiratory cluster", detail: "Andheri zone — 42 patients in 48 hrs.", time: "1 hr ago" },
    { icon: Sparkles, title: "Knowledge base re-index completed", detail: "1,290 chunks synced from OpenFDA.", time: "4 hrs ago" },
  ],
};

export default function NotificationDropdown({ open, onClose, role, anchorRef }) {
  const panelRef = useRef(null);
  const items = notificationsByRole[role] || [];
  const theme = roleTheme[role];

  useEffect(() => {
    if (!open) return;
    const handleClick = (e) => {
      if (panelRef.current?.contains(e.target)) return;
      if (anchorRef?.current?.contains(e.target)) return;
      onClose();
    };
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose, anchorRef]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          initial={{ opacity: 0, y: -8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.98, transition: { duration: 0.12 } }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="absolute right-0 top-full mt-2 w-80 glass rounded-2xl border border-slate-200/70 shadow-xl shadow-slate-900/10 overflow-hidden z-50 dark:border-slate-700/70"
        >
          <div className="px-4 py-3 border-b border-slate-200/70 dark:border-slate-700/70 flex items-center justify-between">
            <p className="text-sm font-semibold text-ink">Notifications</p>
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${theme.bg} ${theme.text}`}>{items.length} new</span>
          </div>
          <div className="max-h-80 overflow-y-auto scrollbar-none">
            {items.map((n, i) => (
              <div key={i} className="flex gap-3 px-4 py-3 border-b border-slate-100/70 dark:border-slate-800/70 last:border-0 hover:bg-slate-50/60 dark:hover:bg-white/5">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${theme.bg} ${theme.text}`}>
                  <n.icon size={14} />
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-ink leading-snug">{n.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{n.detail}</p>
                  <p className="text-[11px] text-slate-400 mt-1">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
