import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, CalendarClock, Sparkles, ClipboardCheck, ArrowUpRight, Star } from "lucide-react";
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip, CartesianGrid } from "recharts";
import SectionHeader from "../../components/SectionHeader";
import StatCard from "../../components/StatCard";
import Button from "../../components/Button";
import { Badge } from "../../components/Bits";
import { SkeletonStatCards, SkeletonChart, SkeletonCard } from "../../components/Skeleton";
import { useMountLoading } from "../../hooks/useMountLoading";
import { GlassTooltip, chartAnimation, chartAxisTick, chartGridColor } from "../../lib/chartTheme";
import { currentDoctor, doctorAppointmentsToday, doctorPatients } from "../../lib/mockData";

const weekLoad = [
  { day: "Mon", patients: 9 }, { day: "Tue", patients: 12 }, { day: "Wed", patients: 7 },
  { day: "Thu", patients: 14 }, { day: "Fri", patients: 10 }, { day: "Sat", patients: 6 }, { day: "Sun", patients: 2 },
];

export default function DoctorHome() {
  const loading = useMountLoading();

  if (loading) {
    return (
      <div>
        <SectionHeader eyebrow="Doctor console" title={`Good morning, ${currentDoctor.name.split(" ")[1]} 👋`} description={`${currentDoctor.specialization} · ${currentDoctor.hospital}`} />
        <SkeletonStatCards />
        <div className="grid xl:grid-cols-3 gap-5">
          <SkeletonChart className="xl:col-span-2" />
          <SkeletonCard lines={4} />
        </div>
      </div>
    );
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Doctor console"
        title={`Good morning, ${currentDoctor.name.split(" ")[1]} 👋`}
        description={`${currentDoctor.specialization} · ${currentDoctor.hospital}`}
        action={
          <Button to="/doctor/appointments" role="doctor" icon={CalendarClock}>Today's Schedule</Button>
        }
      />

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard icon={Users} label="Active Patients" value={currentDoctor.patients} delta="+8 this week" accent="from-indigo-500 to-blue-600" />
        <StatCard icon={CalendarClock} label="Today's Appointments" value={doctorAppointmentsToday.length} delta="2 video" accent="from-blue-500 to-cyan-600" />
        <StatCard icon={Sparkles} label="AI Summaries Generated" value="342" delta="Saves ~5 hrs/wk" accent="from-violet-500 to-purple-600" />
        <StatCard icon={Star} label="Patient Rating" value={currentDoctor.rating} delta="Top 5%" accent="from-amber-500 to-orange-600" />
      </div>

      <div className="grid xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 card-shell p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-ink">Weekly Patient Load</h3>
            <Badge tone="doctor">This week</Badge>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weekLoad}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartGridColor} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tick={chartAxisTick} />
              <Tooltip content={<GlassTooltip />} />
              <Bar dataKey="patients" fill="#4F46E5" radius={[8, 8, 0, 0]} {...chartAnimation} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card-shell p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-ink">Today's Queue</h3>
            <Link to="/doctor/appointments" className="text-xs font-semibold text-indigo-600 hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {doctorAppointmentsToday.slice(0, 4).map(a => (
              <div key={a.id} className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-xs font-semibold shrink-0">
                  {a.patient.split(" ").map(n => n[0]).slice(0, 2).join("")}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-ink truncate">{a.patient}</p>
                  <p className="text-xs text-slate-400">{a.time} · {a.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mt-5">
        <div className="lg:col-span-2 card-shell p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-ink">High-Priority Patients</h3>
            <Link to="/doctor/patients" className="text-xs font-semibold text-indigo-600 hover:underline">Manage patients</Link>
          </div>
          <div className="space-y-2">
            {doctorPatients.filter(p => p.risk === "High").map(p => (
              <div key={p.id} className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-ink">{p.name}</p>
                  <p className="text-xs text-slate-400">{p.condition}</p>
                </div>
                <Badge tone="bad">High risk</Badge>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl p-6 text-white bg-gradient-to-br from-ink to-ink-soft relative overflow-hidden">
          <div className="absolute -right-6 -bottom-6 h-28 w-28 rounded-full bg-indigo-400/10" />
          <h3 className="font-display font-semibold flex items-center gap-2 mb-3"><ClipboardCheck size={16} className="text-indigo-300"/> AI Prep Note</h3>
          <p className="text-sm text-slate-300 leading-relaxed mb-4">
            3 patients today have new lab reports uploaded since their last visit. Summaries are ready for review before each consult.
          </p>
          <Link to="/doctor/ai-summary" className="text-xs font-semibold text-indigo-300 hover:underline flex items-center gap-1">
            Open AI Summaries <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </div>
  );
}
