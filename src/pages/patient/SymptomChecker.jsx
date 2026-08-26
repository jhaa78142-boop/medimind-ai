import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Stethoscope, Plus, X, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import { Badge } from "../../components/Bits";

const commonSymptoms = ["Fever", "Headache", "Cough", "Fatigue", "Sore throat", "Nausea", "Body ache", "Shortness of breath"];

export default function SymptomChecker() {
  const [selected, setSelected] = useState(["Headache", "Fatigue"]);
  const [custom, setCustom] = useState("");
  const [duration, setDuration] = useState("1-2 days");
  const [severity, setSeverity] = useState(4);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const toggle = (s) => setSelected(sel => sel.includes(s) ? sel.filter(x => x !== s) : [...sel, s]);

  const analyze = () => {
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setLoading(false);
      setResult({
        urgency: severity >= 7 ? "High" : severity >= 4 ? "Medium" : "Low",
        conditions: [
          { name: "Tension headache with viral fatigue", confidence: 71 },
          { name: "Mild dehydration", confidence: 54 },
          { name: "Seasonal viral infection", confidence: 38 },
        ],
        advice: "Rest, stay hydrated, and monitor your temperature every 6 hours. If symptoms persist beyond 48 hours or worsen, book a consultation.",
      });
    }, 1400);
  };

  return (
    <div>
      <SectionHeader eyebrow="NLP-based triage" title="Symptom Checker" description="Select symptoms or describe them in your own words — MediMind AI will estimate urgency and possible causes." />

      <div className="grid lg:grid-cols-5 gap-5">
        <div className="lg:col-span-3 card-shell p-6">
          <h3 className="font-display font-semibold text-ink mb-4 flex items-center gap-2"><Stethoscope size={16} className="text-teal-600" /> Tell us what's going on</h3>

          <p className="text-xs font-semibold text-slate-500 mb-2">COMMON SYMPTOMS</p>
          <div className="flex flex-wrap gap-2 mb-5">
            {commonSymptoms.map(s => (
              <button key={s} onClick={() => toggle(s)}
                className={`text-xs font-medium px-3.5 py-2 rounded-full border transition-colors
                  ${selected.includes(s) ? "bg-teal-600 border-teal-600 text-white" : "border-slate-200 text-slate-500 hover:border-teal-300"}`}>
                {s}
              </button>
            ))}
          </div>

          <div className="flex gap-2 mb-5">
            <input value={custom} onChange={e => setCustom(e.target.value)} placeholder="Add another symptom…"
              className="flex-1 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-teal-500" />
            <button onClick={() => { if (custom.trim()) { setSelected(s => [...s, custom.trim()]); setCustom(""); } }}
              className="h-10 w-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center hover:bg-teal-100"><Plus size={16} /></button>
          </div>

          {selected.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {selected.map(s => (
                <span key={s} className="inline-flex items-center gap-1.5 text-xs font-medium bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full">
                  {s} <button onClick={() => toggle(s)}><X size={12} /></button>
                </span>
              ))}
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-5 mb-6">
            <div>
              <label className="text-xs font-semibold text-slate-500">DURATION</label>
              <select value={duration} onChange={e => setDuration(e.target.value)} className="mt-1.5 w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-teal-500 bg-white">
                <option>Just started</option>
                <option>1-2 days</option>
                <option>3-7 days</option>
                <option>More than a week</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500">SEVERITY ({severity}/10)</label>
              <input type="range" min="1" max="10" value={severity} onChange={e => setSeverity(+e.target.value)}
                className="mt-3.5 w-full accent-teal-600" />
            </div>
          </div>

          <button onClick={analyze} disabled={loading || selected.length === 0}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-600 text-white font-semibold text-sm py-3.5 rounded-xl shadow-lg shadow-teal-600/25 disabled:opacity-50">
            {loading ? <><Loader2 size={16} className="animate-spin" /> Analyzing symptoms…</> : "Run AI Analysis"}
          </button>
        </div>

        <div className="lg:col-span-2 card-shell p-6 flex flex-col">
          <h3 className="font-display font-semibold text-ink mb-4">AI Assessment</h3>
          <AnimatePresence mode="wait">
            {!result && !loading && (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col items-center justify-center text-center text-slate-400 py-10">
                <Stethoscope size={30} className="mb-3 opacity-50" />
                <p className="text-sm">Run an analysis to see AI-suggested possibilities and urgency.</p>
              </motion.div>
            )}
            {loading && (
              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col items-center justify-center text-slate-400 py-10">
                <Loader2 size={26} className="animate-spin mb-3 text-teal-500" />
                <p className="text-sm">Cross-checking symptoms with medical knowledge base…</p>
              </motion.div>
            )}
            {result && (
              <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
                <div className={`flex items-center gap-2.5 rounded-xl px-4 py-3
                  ${result.urgency === "High" ? "bg-rose-50 text-rose-700" : result.urgency === "Medium" ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}>
                  {result.urgency === "High" ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
                  <div>
                    <p className="text-sm font-semibold">Urgency: {result.urgency}</p>
                    <p className="text-xs opacity-80">Based on selected symptoms and severity</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-2.5">POSSIBLE CAUSES</p>
                  <div className="space-y-3">
                    {result.conditions.map(c => (
                      <div key={c.name}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="font-medium text-ink">{c.name}</span>
                          <span className="text-slate-400">{c.confidence}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-100">
                          <motion.div initial={{ width: 0 }} animate={{ width: `${c.confidence}%` }} transition={{ duration: 0.8 }} className="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-600" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-xs font-semibold text-slate-500 mb-1.5">RECOMMENDATION</p>
                  <p className="text-sm text-ink leading-relaxed">{result.advice}</p>
                </div>

                <Badge tone="info">This is not a medical diagnosis — consult a doctor for confirmation.</Badge>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
