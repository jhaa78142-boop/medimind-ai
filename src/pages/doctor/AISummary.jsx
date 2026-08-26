import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, FileText, AlertTriangle, TrendingUp, ChevronRight } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import { Badge } from "../../components/Bits";
import { doctorPatients } from "../../lib/mockData";

export default function AISummary() {
  const [active, setActive] = useState(doctorPatients[0]);

  return (
    <div>
      <SectionHeader eyebrow="LLM-generated" title="AI Patient Summary" description="Auto-summarised history and reports, ready before every consultation." />

      <div className="grid lg:grid-cols-5 gap-5">
        <div className="lg:col-span-2 card-shell p-3">
          {doctorPatients.map(p => (
            <button key={p.id} onClick={() => setActive(p)}
              className={`w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl text-left transition-colors ${active.id === p.id ? "bg-indigo-50" : "hover:bg-slate-50"}`}>
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-9 w-9 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-semibold shrink-0">
                  {p.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink truncate">{p.name}</p>
                  <p className="text-xs text-slate-400 truncate">{p.condition}</p>
                </div>
              </div>
              <ChevronRight size={14} className="text-slate-300 shrink-0" />
            </button>
          ))}
        </div>

        <motion.div key={active.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-3 card-shell p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display font-semibold text-ink flex items-center gap-2"><Sparkles size={16} className="text-indigo-600"/> Summary for {active.name}</h3>
            <Badge tone="doctor">Generated 2 min ago</Badge>
          </div>

          <div className="bg-indigo-50/60 rounded-xl p-4 mb-5 text-sm text-ink leading-relaxed">
            {active.name} ({active.age}, {active.gender === "M" ? "Male" : "Female"}) presents with <b>{active.condition.toLowerCase()}</b>.
            Recent vitals are within acceptable range with mild trend deviations. AI recommends confirming
            medication adherence and reviewing the most recent lab upload before finalising today's plan.
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-5">
            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-2"><TrendingUp size={13}/> Trend</p>
              <p className="text-sm text-ink">Health score improved 6 points since last visit.</p>
            </div>
            <div className="bg-amber-50 rounded-xl p-4">
              <p className="text-xs font-semibold text-amber-700 flex items-center gap-1.5 mb-2"><AlertTriangle size={13}/> Flag</p>
              <p className="text-sm text-amber-700">{active.risk === "High" ? "Elevated risk indicators — prioritise this consult." : "No urgent flags detected."}</p>
            </div>
          </div>

          <p className="text-xs font-semibold text-slate-500 mb-2">SOURCE DOCUMENTS</p>
          <div className="space-y-2">
            {["Lipid Profile — Aug 10, 2026", "Consultation notes — Jul 22, 2026", "Prescription history — 3 entries"].map(d => (
              <div key={d} className="flex items-center gap-2.5 text-sm text-slate-600 bg-slate-50 rounded-lg px-3.5 py-2.5">
                <FileText size={14} className="text-slate-400" /> {d}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
