import { useState } from "react";
import { Search, Filter, Eye } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import { Badge } from "../../components/Bits";
import { SkeletonTable } from "../../components/Skeleton";
import { useMountLoading } from "../../hooks/useMountLoading";
import { doctorPatients } from "../../lib/mockData";

export default function DoctorPatients() {
  const [q, setQ] = useState("");
  const loading = useMountLoading();
  const filtered = doctorPatients.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));

  if (loading) {
    return (
      <div>
        <SectionHeader eyebrow="Panel" title="Patients" description="Everyone currently under your care, with AI-flagged risk levels." />
        <SkeletonTable rows={5} cols={5} />
      </div>
    );
  }

  return (
    <div>
      <SectionHeader eyebrow="Panel" title="Patients" description="Everyone currently under your care, with AI-flagged risk levels." />

      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search patients…" className="w-full border border-slate-200 rounded-full pl-9 pr-4 py-2.5 text-sm outline-none focus:border-indigo-500 bg-white" />
        </div>
        <button className="flex items-center gap-2 text-sm font-medium text-slate-500 border border-slate-200 px-4 py-2.5 rounded-full bg-white"><Filter size={14}/> Filter</button>
      </div>

      <div className="card-shell overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs font-semibold text-slate-400 border-b border-slate-100">
              <th className="px-5 py-3.5">Patient</th>
              <th className="px-5 py-3.5">Age / Gender</th>
              <th className="px-5 py-3.5">Condition</th>
              <th className="px-5 py-3.5">Last Visit</th>
              <th className="px-5 py-3.5">Risk</th>
              <th className="px-5 py-3.5"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50/60">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-xs font-semibold">
                      {p.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                    </div>
                    <span className="font-medium text-ink">{p.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-slate-500">{p.age} · {p.gender}</td>
                <td className="px-5 py-3.5 text-slate-500">{p.condition}</td>
                <td className="px-5 py-3.5 text-slate-500">{p.lastVisit}</td>
                <td className="px-5 py-3.5"><Badge tone={p.risk === "High" ? "bad" : p.risk === "Medium" ? "warn" : "good"}>{p.risk}</Badge></td>
                <td className="px-5 py-3.5 text-right"><button className="text-indigo-600 hover:text-indigo-700"><Eye size={16} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
