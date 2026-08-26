import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Star, MapPin, Clock, Video, Building2, CalendarCheck, X } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import Button from "../../components/Button";
import { Badge } from "../../components/Bits";
import { useToast } from "../../components/Toast";
import { doctorsDirectory, upcomingAppointments } from "../../lib/mockData";

export default function Appointments() {
  const [tab, setTab] = useState("book");
  const [booked, setBooked] = useState(null);
  const { toast } = useToast();

  const handleBook = (doctor) => {
    setBooked(doctor);
    toast(`Appointment request sent to ${doctor.name}`, { tone: "success" });
  };

  return (
    <div>
      <SectionHeader eyebrow="Care scheduling" title="Appointments" description="Find a verified doctor or manage your upcoming visits." />

      <div className="flex gap-2 mb-6">
        <button onClick={() => setTab("book")} className={`text-sm font-semibold px-4 py-2.5 rounded-full ${tab === "book" ? "bg-ink text-white" : "bg-slate-100 text-slate-500"}`}>Find a Doctor</button>
        <button onClick={() => setTab("upcoming")} className={`text-sm font-semibold px-4 py-2.5 rounded-full ${tab === "upcoming" ? "bg-ink text-white" : "bg-slate-100 text-slate-500"}`}>My Appointments</button>
      </div>

      {tab === "book" && (
        <div>
          <div className="relative mb-5 max-w-md">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input placeholder="Search by specialization, doctor, hospital…" className="w-full border border-slate-200 rounded-full pl-9 pr-4 py-2.5 text-sm outline-none focus:border-teal-500 bg-white" />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {doctorsDirectory.map((d, i) => (
              <motion.div key={d.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card-shell p-5 flex gap-4">
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white flex items-center justify-center font-display font-semibold shrink-0">
                  {d.name.split(" ").slice(-1)[0][0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-ink text-sm">{d.name}</p>
                      <p className="text-xs text-slate-400">{d.specialization} · {d.experience}</p>
                    </div>
                    <span className="flex items-center gap-1 text-xs font-semibold text-amber-500 shrink-0"><Star size={12} fill="currentColor" /> {d.rating}</span>
                  </div>
                  <p className="text-xs text-slate-400 flex items-center gap-1 mt-2"><MapPin size={12} /> {d.hospital}</p>
                  <p className="text-xs text-emerald-600 flex items-center gap-1 mt-1"><Clock size={12} /> {d.available}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-sm font-semibold text-ink">{d.fee}</span>
                    <Button size="sm" role="patient" onClick={() => handleBook(d)}>Book</Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {tab === "upcoming" && (
        <div className="space-y-3">
          {upcomingAppointments.map(a => (
            <div key={a.id} className="card-shell p-5 flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white flex items-center justify-center font-display font-semibold">
                  {a.doctor.split(" ").slice(-1)[0][0]}
                </div>
                <div>
                  <p className="font-semibold text-ink text-sm">{a.doctor}</p>
                  <p className="text-xs text-slate-400">{a.specialization} · {a.date} · {a.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge tone={a.mode === "Video" ? "info" : "neutral"}>{a.mode === "Video" ? <Video size={11} className="inline mr-1"/> : <Building2 size={11} className="inline mr-1"/>}{a.mode}</Badge>
                <Badge tone={a.status === "Confirmed" ? "good" : "warn"}>{a.status}</Badge>
              </div>
            </div>
          ))}
        </div>
      )}

      {booked && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setBooked(null)}>
          <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={e => e.stopPropagation()} className="bg-white rounded-2xl p-6 w-full max-w-sm text-center">
            <button onClick={() => setBooked(null)} className="ml-auto block text-slate-400"><X size={18} /></button>
            <div className="h-14 w-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4"><CalendarCheck size={24} /></div>
            <h3 className="font-display font-semibold text-lg text-ink">Appointment Requested</h3>
            <p className="text-sm text-slate-500 mt-2">Your booking with <b>{booked.name}</b> ({booked.specialization}) for {booked.available} has been sent for confirmation.</p>
            <button onClick={() => setBooked(null)} className="w-full mt-5 bg-gradient-to-r from-teal-500 to-cyan-600 text-white font-semibold text-sm py-3 rounded-xl">Done</button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
