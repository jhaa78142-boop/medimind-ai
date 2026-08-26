import { motion } from "framer-motion";
import { Repeat, Calendar, CheckCircle2 } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import { Badge } from "../../components/Bits";

const followUps = [
  { id: 1, patient: "Rahul Sharma", reason: "Review lipid panel after 4 weeks", due: "Sep 08, 2026", status: "Scheduled" },
  { id: 2, patient: "Aditya Verma", reason: "Post-screening risk reassessment", due: "Aug 22, 2026", status: "Due soon" },
  { id: 3, patient: "Sneha Kulkarni", reason: "Post-op wound check", due: "Aug 18, 2026", status: "Due soon" },
  { id: 4, patient: "Priya Nair", reason: "HbA1c re-test", due: "Sep 15, 2026", status: "Scheduled" },
];

export default function FollowUps() {
  return (
    <div>
      <SectionHeader eyebrow="Continuity of care" title="Follow-ups" description="AI-tracked follow-up actions so nothing slips through the cracks." />

      <div className="space-y-3">
        {followUps.map((f, i) => (
          <motion.div key={f.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card-shell p-5 flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-4">
              <div className="h-11 w-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center"><Repeat size={18} /></div>
              <div>
                <p className="font-semibold text-ink text-sm">{f.patient}</p>
                <p className="text-xs text-slate-400">{f.reason}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400 flex items-center gap-1"><Calendar size={12}/> {f.due}</span>
              <Badge tone={f.status === "Due soon" ? "warn" : "info"}>{f.status}</Badge>
              <button className="h-8 w-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center hover:bg-emerald-100"><CheckCircle2 size={15}/></button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
