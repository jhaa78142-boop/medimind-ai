import { motion } from "framer-motion";
import { FileText, CalendarCheck, Pill, Stethoscope, Syringe } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import { healthTimeline } from "../../lib/mockData";

const iconMap = { Report: FileText, Appointment: CalendarCheck, Prescription: Pill, Symptom: Stethoscope, Vaccination: Syringe };

export default function Timeline() {
  return (
    <div>
      <SectionHeader eyebrow="Your health story" title="Health Timeline" description="A chronological record of everything MediMind AI has tracked for you." />

      <div className="card-shell p-6 md:p-8">
        <div className="relative pl-8 space-y-8">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-slate-200" />
          {healthTimeline.map((t, i) => {
            const Icon = iconMap[t.type] || FileText;
            const tone = t.tone === "good" ? "bg-emerald-500" : t.tone === "warn" ? "bg-amber-500" : "bg-slate-400";
            return (
              <motion.div key={t.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }} className="relative">
                <div className={`absolute -left-8 top-0 h-8 w-8 rounded-full ${tone} text-white flex items-center justify-center ring-4 ring-white`}>
                  <Icon size={14} />
                </div>
                <p className="text-xs text-slate-400">{t.date} · {t.type}</p>
                <p className="font-semibold text-ink mt-0.5">{t.title}</p>
                <p className="text-sm text-slate-500 mt-1 max-w-xl">{t.detail}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
