import { motion } from "framer-motion";
import { Video, Building2, Check, X, Clock } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import { Badge } from "../../components/Bits";
import { doctorAppointmentsToday } from "../../lib/mockData";

export default function DoctorAppointments() {
  return (
    <div>
      <SectionHeader eyebrow="Schedule" title="Appointments" description="Accept, reschedule or start today's consultations." />

      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-3">
          {doctorAppointmentsToday.map((a, i) => (
            <motion.div key={a.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card-shell p-5 flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-4">
                <div className="h-11 w-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-display font-semibold">
                  {a.patient.split(" ").map(n => n[0]).slice(0, 2).join("")}
                </div>
                <div>
                  <p className="font-semibold text-ink text-sm">{a.patient}</p>
                  <p className="text-xs text-slate-400">{a.reason}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge tone="neutral"><Clock size={11} className="inline mr-1"/>{a.time}</Badge>
                <Badge tone={a.type === "Video" ? "info" : "neutral"}>{a.type === "Video" ? <Video size={11} className="inline mr-1"/> : <Building2 size={11} className="inline mr-1"/>}{a.type}</Badge>
                <button className="h-8 w-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center hover:bg-emerald-100"><Check size={14}/></button>
                <button className="h-8 w-8 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center hover:bg-rose-100"><X size={14}/></button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="card-shell p-6">
          <h3 className="font-display font-semibold text-ink mb-4">This Week</h3>
          <div className="grid grid-cols-7 gap-1.5 text-center mb-4">
            {["S","M","T","W","T","F","S"].map((d, i) => (
              <div key={i} className={`text-xs py-2 rounded-lg font-semibold ${i === 4 ? "bg-indigo-600 text-white" : "text-slate-400"}`}>{d}</div>
            ))}
          </div>
          <div className="space-y-2.5">
            {[["Mon","6 booked"],["Tue","9 booked"],["Wed","4 booked"],["Thu","11 booked"],["Fri","8 booked, today"]].map(([d, c]) => (
              <div key={d} className="flex items-center justify-between text-sm">
                <span className="text-slate-500">{d}</span>
                <span className="font-medium text-ink">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
