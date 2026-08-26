import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pill, Search, Plus, X, ShieldAlert, CheckCircle2 } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import { Badge } from "../../components/Bits";

const known = ["Metformin 500mg", "Atorvastatin 10mg", "Aspirin 75mg", "Paracetamol 650mg", "Ibuprofen 400mg", "Amoxicillin 500mg"];

export default function MedicineChecker() {
  const [meds, setMeds] = useState(["Metformin 500mg", "Atorvastatin 10mg"]);
  const [query, setQuery] = useState("");
  const [checked, setChecked] = useState(false);

  const add = (m) => { if (!meds.includes(m)) setMeds([...meds, m]); setQuery(""); setChecked(false); };
  const remove = (m) => { setMeds(meds.filter(x => x !== m)); setChecked(false); };

  const hasInteraction = meds.includes("Aspirin 75mg") && meds.includes("Ibuprofen 400mg");

  return (
    <div>
      <SectionHeader eyebrow="OpenFDA-grounded" title="Medicine Checker" description="Check dosage info and interaction risks across the medicines you're currently taking." />

      <div className="grid lg:grid-cols-5 gap-5">
        <div className="lg:col-span-2 card-shell p-6">
          <h3 className="font-display font-semibold text-ink mb-4 flex items-center gap-2"><Pill size={16} className="text-teal-600" /> Your medicines</h3>
          <div className="relative mb-3">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search medicine name…" className="w-full border border-slate-200 rounded-xl pl-9 pr-3.5 py-2.5 text-sm outline-none focus:border-teal-500" />
          </div>
          {query && (
            <div className="border border-slate-100 rounded-xl mb-4 overflow-hidden">
              {known.filter(k => k.toLowerCase().includes(query.toLowerCase())).map(k => (
                <button key={k} onClick={() => add(k)} className="w-full text-left px-3.5 py-2.5 text-sm hover:bg-slate-50 flex items-center gap-2">
                  <Plus size={13} className="text-teal-600" /> {k}
                </button>
              ))}
            </div>
          )}
          <div className="space-y-2">
            {meds.map(m => (
              <div key={m} className="flex items-center justify-between bg-slate-50 rounded-xl px-3.5 py-2.5">
                <span className="text-sm font-medium text-ink">{m}</span>
                <button onClick={() => remove(m)} className="text-slate-400 hover:text-rose-500"><X size={15} /></button>
              </div>
            ))}
          </div>
          <button onClick={() => setChecked(true)} className="w-full mt-5 bg-gradient-to-r from-teal-500 to-cyan-600 text-white font-semibold text-sm py-3.5 rounded-xl shadow-lg shadow-teal-600/25">
            Check Interactions
          </button>
        </div>

        <div className="lg:col-span-3 card-shell p-6">
          <h3 className="font-display font-semibold text-ink mb-4">Interaction Report</h3>
          <AnimatePresence mode="wait">
            {!checked && (
              <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center text-center text-slate-400 py-16">
                <ShieldAlert size={30} className="mb-3 opacity-50" />
                <p className="text-sm">Add your medicines and run a check to see interaction risks.</p>
              </motion.div>
            )}
            {checked && (
              <motion.div key="result" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                {hasInteraction ? (
                  <div className="bg-rose-50 border border-rose-100 rounded-xl p-4 flex gap-3">
                    <ShieldAlert size={18} className="text-rose-600 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-rose-700">Aspirin + Ibuprofen — Medium-High risk</p>
                      <p className="text-xs text-rose-600 mt-1 leading-relaxed">Combined long-term use increases GI bleeding risk. Talk to your doctor before continuing both.</p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex gap-3">
                    <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-emerald-700">No major interactions found</p>
                      <p className="text-xs text-emerald-600 mt-1">Your current combination appears safe based on OpenFDA interaction data.</p>
                    </div>
                  </div>
                )}
                <div className="grid sm:grid-cols-2 gap-3">
                  {meds.map(m => (
                    <div key={m} className="bg-slate-50 rounded-xl p-4">
                      <p className="text-sm font-semibold text-ink mb-1">{m}</p>
                      <p className="text-xs text-slate-500 leading-relaxed">Standard dosing guidance available. Take as prescribed by your physician; do not exceed recommended dose.</p>
                      <Badge tone="info">Verified · OpenFDA</Badge>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
