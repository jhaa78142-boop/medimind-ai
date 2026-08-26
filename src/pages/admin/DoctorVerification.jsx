import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Check, X, FileText, Building2 } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import { Badge } from "../../components/Bits";
import { pendingDoctorVerifications } from "../../lib/mockData";

export default function DoctorVerification() {
  const [queue, setQueue] = useState(pendingDoctorVerifications);
  const act = (id) => setQueue(q => q.filter(d => d.id !== id));

  return (
    <div>
      <SectionHeader eyebrow="Trust & safety" title="Doctor Verification" description="Review submitted credentials before granting platform access." />

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <div className="card-shell p-5"><p className="text-2xl font-display font-semibold">{queue.length}</p><p className="text-xs text-slate-400 mt-1">Awaiting review</p></div>
        <div className="card-shell p-5"><p className="text-2xl font-display font-semibold text-emerald-600">1,042</p><p className="text-xs text-slate-400 mt-1">Verified doctors</p></div>
        <div className="card-shell p-5"><p className="text-2xl font-display font-semibold text-rose-500">6</p><p className="text-xs text-slate-400 mt-1">Rejected (30 days)</p></div>
      </div>

      <div className="space-y-4">
        <AnimatePresence>
          {queue.map(d => (
            <motion.div key={d.id} initial={{ opacity: 1 }} exit={{ opacity: 0, x: -20, height: 0 }} className="card-shell p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-violet-50 text-violet-700 flex items-center justify-center font-display font-semibold">
                  {d.name.split(" ").slice(-1)[0][0]}
                </div>
                <div>
                  <p className="font-semibold text-ink text-sm">{d.name}</p>
                  <p className="text-xs text-slate-400 flex items-center gap-3 mt-0.5">
                    <span className="flex items-center gap-1"><Building2 size={11}/> {d.hospital}</span>
                    <span className="flex items-center gap-1"><FileText size={11}/> {d.license}</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge tone="doctor">{d.specialization}</Badge>
                <span className="text-xs text-slate-400">{d.submitted}</span>
                <button onClick={() => act(d.id)} className="flex items-center gap-1.5 text-xs font-semibold bg-emerald-600 text-white px-4 py-2 rounded-full hover:bg-emerald-700"><Check size={13}/> Approve</button>
                <button onClick={() => act(d.id)} className="flex items-center gap-1.5 text-xs font-semibold bg-rose-50 text-rose-600 px-4 py-2 rounded-full hover:bg-rose-100"><X size={13}/> Reject</button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {queue.length === 0 && (
          <div className="card-shell p-12 text-center text-slate-400">
            <ShieldCheck size={30} className="mx-auto mb-3 opacity-50" />
            <p className="text-sm">All caught up — no pending verifications.</p>
          </div>
        )}
      </div>
    </div>
  );
}
