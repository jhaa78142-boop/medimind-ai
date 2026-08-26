import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Plus, Trash2, Send } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import { doctorPatients } from "../../lib/mockData";

export default function Prescription() {
  const [patient, setPatient] = useState(doctorPatients[0].name);
  const [rows, setRows] = useState([{ id: 1, med: "Atorvastatin 10mg", freq: "Once daily · night", days: "30" }]);
  const [sent, setSent] = useState(false);

  const addRow = () => setRows(r => [...r, { id: Date.now(), med: "", freq: "", days: "" }]);
  const removeRow = (id) => setRows(r => r.filter(x => x.id !== id));
  const update = (id, key, val) => setRows(r => r.map(x => x.id === id ? { ...x, [key]: val } : x));

  return (
    <div>
      <SectionHeader eyebrow="Digital Rx" title="Prescription" description="Issue and store prescriptions directly to the patient's health record." />

      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 card-shell p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <label className="text-xs font-semibold text-slate-500">PATIENT</label>
              <select value={patient} onChange={e => setPatient(e.target.value)} className="mt-1.5 block border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 bg-white">
                {doctorPatients.map(p => <option key={p.id}>{p.name}</option>)}
              </select>
            </div>
            <FileText size={20} className="text-indigo-300" />
          </div>

          <div className="space-y-3">
            {rows.map(r => (
              <div key={r.id} className="grid grid-cols-12 gap-2 items-center">
                <input value={r.med} onChange={e => update(r.id, "med", e.target.value)} placeholder="Medicine & dosage" className="col-span-6 border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500" />
                <input value={r.freq} onChange={e => update(r.id, "freq", e.target.value)} placeholder="Frequency" className="col-span-3 border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500" />
                <input value={r.days} onChange={e => update(r.id, "days", e.target.value)} placeholder="Days" className="col-span-2 border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-indigo-500" />
                <button onClick={() => removeRow(r.id)} className="col-span-1 text-slate-400 hover:text-rose-500 flex justify-center"><Trash2 size={15} /></button>
              </div>
            ))}
          </div>
          <button onClick={addRow} className="flex items-center gap-1.5 text-sm font-semibold text-indigo-600 mt-4"><Plus size={15}/> Add medicine</button>

          <label className="text-xs font-semibold text-slate-500 block mt-6">NOTES FOR PATIENT</label>
          <textarea rows={3} placeholder="e.g. Take after meals, avoid alcohol…" className="mt-1.5 w-full border border-slate-200 rounded-xl px-3.5 py-3 text-sm outline-none focus:border-indigo-500 resize-none" />

          <button onClick={() => setSent(true)} className="mt-6 flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-blue-700 text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-lg shadow-indigo-600/25">
            <Send size={15} /> Issue Prescription
          </button>
          {sent && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-emerald-600 font-medium mt-3">✓ Prescription sent to {patient}'s health record and notified via app.</motion.p>}
        </div>

        <div className="card-shell p-6">
          <h3 className="font-display font-semibold text-ink mb-4">Preview</h3>
          <div className="border border-dashed border-slate-200 rounded-xl p-4 text-sm">
            <p className="font-display font-semibold text-ink">Dr. Anjali Verma</p>
            <p className="text-xs text-slate-400 mb-3">Cardiology · MCI-2024-58213</p>
            <p className="text-xs text-slate-500 mb-1">Patient: <b className="text-ink">{patient}</b></p>
            <div className="mt-3 divide-y divide-slate-100">
              {rows.filter(r => r.med).map(r => (
                <div key={r.id} className="py-2">
                  <p className="font-medium text-ink text-sm">{r.med}</p>
                  <p className="text-xs text-slate-400">{r.freq} · {r.days} days</p>
                </div>
              ))}
              {rows.every(r => !r.med) && <p className="text-xs text-slate-400 py-2">No medicines added yet.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
