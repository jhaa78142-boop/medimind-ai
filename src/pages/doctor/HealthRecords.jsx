import { useState } from "react";
import SectionHeader from "../../components/SectionHeader";
import { Badge } from "../../components/Bits";
import { ChevronRight, FileText } from "lucide-react";
import { doctorPatients } from "../../lib/mockData";

const recordsFor = {
  1: ["Lipid Profile — Aug 10, 2026", "ECG — Aug 05, 2026", "Prescription — Jul 28, 2026"],
  2: ["HbA1c Report — Aug 09, 2026", "Diet plan notes — Jul 30, 2026"],
  3: ["Allergy panel — Jul 29, 2026"],
  4: ["Post-op notes — Aug 11, 2026", "Wound care instructions — Aug 11, 2026"],
  5: ["Coronary risk screening — Aug 12, 2026", "Stress test results — Aug 12, 2026"],
};

export default function HealthRecords() {
  const [active, setActive] = useState(doctorPatients[0]);

  return (
    <div>
      <SectionHeader eyebrow="Shared record" title="Patient Health Records" description="Complete medical history, shared securely by each patient." />

      <div className="grid lg:grid-cols-5 gap-5">
        <div className="lg:col-span-2 card-shell p-3">
          {doctorPatients.map(p => (
            <button key={p.id} onClick={() => setActive(p)} className={`w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl text-left ${active.id === p.id ? "bg-indigo-50" : "hover:bg-slate-50"}`}>
              <span className="text-sm font-medium text-ink">{p.name}</span>
              <ChevronRight size={14} className="text-slate-300" />
            </button>
          ))}
        </div>
        <div className="lg:col-span-3 card-shell p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-ink">{active.name}'s Records</h3>
            <Badge tone="doctor">{active.condition}</Badge>
          </div>
          <div className="space-y-2.5">
            {(recordsFor[active.id] || []).map(r => (
              <div key={r} className="flex items-center gap-3 bg-slate-50 rounded-xl px-4 py-3">
                <FileText size={15} className="text-indigo-400" />
                <span className="text-sm text-ink">{r}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
