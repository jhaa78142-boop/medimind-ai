import SectionHeader from "../../components/SectionHeader";
import { Badge } from "../../components/Bits";
import { FlaskConical } from "lucide-react";
import { drugInteractionLog } from "../../lib/mockData";

export default function DrugInteractions() {
  return (
    <div>
      <SectionHeader eyebrow="Safety layer" title="Drug Interaction Record" description="AI-flagged interaction risks across your patients' active prescriptions." />

      <div className="card-shell overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs font-semibold text-slate-400 border-b border-slate-100">
              <th className="px-5 py-3.5">Patient</th>
              <th className="px-5 py-3.5">Drug Combination</th>
              <th className="px-5 py-3.5">Severity</th>
              <th className="px-5 py-3.5">AI Note</th>
            </tr>
          </thead>
          <tbody>
            {drugInteractionLog.map(d => (
              <tr key={d.id} className="border-b border-slate-50 hover:bg-slate-50/60">
                <td className="px-5 py-4 font-medium text-ink">{d.patient}</td>
                <td className="px-5 py-4 text-slate-600 flex items-center gap-2"><FlaskConical size={14} className="text-indigo-400"/> {d.drugs}</td>
                <td className="px-5 py-4"><Badge tone={d.severity === "High" ? "bad" : d.severity === "Medium" ? "warn" : "good"}>{d.severity}</Badge></td>
                <td className="px-5 py-4 text-slate-500 max-w-xs">{d.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
