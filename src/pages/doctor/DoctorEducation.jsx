import { GraduationCap, Clock, Award } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import { Badge } from "../../components/Bits";

const cme = [
  { title: "2026 Guidelines: Hypertension Management Update", tag: "Cardiology", read: "12 min", credit: "1.0 CME" },
  { title: "AI-Assisted Diagnosis: Best Practices & Pitfalls", tag: "Digital Health", read: "8 min", credit: "0.5 CME" },
  { title: "Drug Interaction Reporting Standards 2026", tag: "Pharmacology", read: "6 min", credit: "0.5 CME" },
];

export default function DoctorEducation() {
  return (
    <div>
      <SectionHeader eyebrow="Continuing education" title="Education" description="Clinical updates and CME-eligible resources curated for your specialization." />

      <div className="rounded-2xl overflow-hidden relative mb-6 h-52">
        <img src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover" alt="Medical conference" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 to-transparent flex flex-col justify-center px-8">
          <span className="text-xs font-semibold text-indigo-300 mb-2">Featured</span>
          <h3 className="font-display text-2xl font-semibold text-white max-w-md">Using RAG-grounded AI safely in clinical workflows</h3>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {cme.map(c => (
          <div key={c.title} className="card-shell p-5">
            <GraduationCap size={20} className="text-indigo-600 mb-3" />
            <Badge tone="doctor">{c.tag}</Badge>
            <h3 className="font-semibold text-ink text-sm mt-2.5 leading-snug">{c.title}</h3>
            <div className="flex items-center gap-4 mt-3 text-xs text-slate-400">
              <span className="flex items-center gap-1"><Clock size={12}/> {c.read}</span>
              <span className="flex items-center gap-1 text-indigo-600 font-semibold"><Award size={12}/> {c.credit}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
