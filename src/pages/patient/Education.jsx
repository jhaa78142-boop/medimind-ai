import { motion } from "framer-motion";
import { BookOpen, Clock, PlayCircle } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import { Badge } from "../../components/Bits";
import { educationArticles } from "../../lib/mockData";

const images = [
  "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=500&q=80",
];

export default function Education() {
  return (
    <div>
      <SectionHeader eyebrow="Knowledge base" title="Health Education" description="Curated, doctor-reviewed reading to help you understand your health better." />

      <div className="rounded-2xl overflow-hidden relative mb-6 h-56">
        <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover" alt="Wellness talk" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 to-transparent flex flex-col justify-center px-8">
          <span className="text-xs font-semibold text-cyan-300 mb-2 flex items-center gap-1.5"><PlayCircle size={14}/> Featured video</span>
          <h3 className="font-display text-2xl font-semibold text-white max-w-sm">5-minute guide: reading your own lab report</h3>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {educationArticles.map((a, i) => (
          <motion.div key={a.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="card-shell overflow-hidden">
            <img src={images[i % images.length]} alt={a.title} className="h-36 w-full object-cover" />
            <div className="p-4">
              <Badge tone="patient">{a.tag}</Badge>
              <h3 className="font-semibold text-ink mt-2.5 text-sm leading-snug flex items-center gap-2"><BookOpen size={14} className="text-teal-600 shrink-0" /> {a.title}</h3>
              <p className="text-xs text-slate-400 mt-2 flex items-center gap-1.5"><Clock size={11}/> {a.read}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
