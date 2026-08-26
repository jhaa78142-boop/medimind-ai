import { useState } from "react";
import { motion } from "framer-motion";
import { AlarmClock, Plus, Check, Bell, X } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import Button from "../../components/Button";
import { useToast } from "../../components/Toast";
import { medicineReminders as seed } from "../../lib/mockData";

export default function MedicineReminder() {
  const [reminders, setReminders] = useState(seed);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", dosage: "", time: "" });
  const { toast } = useToast();

  const toggleTaken = (id) => {
    setReminders(r => r.map(x => {
      if (x.id !== id) return x;
      const next = { ...x, taken: !x.taken };
      toast(next.taken ? `Marked ${x.name} as taken` : `Marked ${x.name} as not taken`, { tone: next.taken ? "success" : "info" });
      return next;
    }));
  };
  const addReminder = (e) => {
    e.preventDefault();
    if (!form.name) return;
    setReminders(r => [...r, { id: Date.now(), name: form.name, dosage: form.dosage || "As prescribed", time: form.time || "08:00 AM", taken: false }]);
    toast(`Reminder added for ${form.name}`, { tone: "success" });
    setForm({ name: "", dosage: "", time: "" });
    setShowForm(false);
  };

  return (
    <div>
      <SectionHeader
        eyebrow="Stay on schedule"
        title="Medicine Reminder"
        description="Automated push + email reminders so you never miss a dose."
        action={
          <Button role="patient" icon={Plus} onClick={() => setShowForm(true)}>Add Reminder</Button>
        }
      />

      {showForm && (
        <motion.form initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} onSubmit={addReminder} className="card-shell p-5 mb-5 grid sm:grid-cols-4 gap-3 items-end">
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold text-slate-500">MEDICINE NAME</label>
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Vitamin D3" className="mt-1.5 w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-teal-500" />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500">DOSAGE</label>
            <input value={form.dosage} onChange={e => setForm({ ...form, dosage: e.target.value })} placeholder="1 tablet, daily" className="mt-1.5 w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-teal-500" />
          </div>
          <div className="flex gap-2">
            <input type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} className="mt-1.5 w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-teal-500" />
            <button type="submit" className="mt-1.5 h-[42px] px-4 rounded-xl bg-teal-600 text-white text-sm font-semibold">Save</button>
            <button type="button" onClick={() => setShowForm(false)} className="mt-1.5 h-[42px] w-[42px] rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center"><X size={16} /></button>
          </div>
        </motion.form>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {reminders.map((m, i) => (
          <motion.div key={m.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className={`card-shell p-5 flex items-center gap-4 ${m.taken ? "opacity-70" : ""}`}>
            <div className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 ${m.taken ? "bg-emerald-50 text-emerald-600" : "bg-teal-50 text-teal-600"}`}>
              <AlarmClock size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-ink text-sm truncate">{m.name}</p>
              <p className="text-xs text-slate-400">{m.dosage}</p>
              <p className="text-xs font-semibold text-teal-600 mt-1 flex items-center gap-1"><Bell size={11}/> {m.time}</p>
            </div>
            <button onClick={() => toggleTaken(m.id)}
              className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${m.taken ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-400 hover:bg-teal-50 hover:text-teal-600"}`}>
              <Check size={16} />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
