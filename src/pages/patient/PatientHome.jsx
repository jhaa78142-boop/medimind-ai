import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HeartPulse, Flame, Moon, Activity, MessageCircle, ScanLine, CalendarCheck,
  AlarmClock, ArrowUpRight, Sparkles,
} from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, XAxis, CartesianGrid, Tooltip as RTooltip } from "recharts";
import SectionHeader from "../../components/SectionHeader";
import StatCard from "../../components/StatCard";
import Button from "../../components/Button";
import AIPulse from "../../components/AIPulse";
import { Badge, ProgressRing } from "../../components/Bits";
import { SkeletonStatCards, SkeletonChart, SkeletonCard } from "../../components/Skeleton";
import { useMountLoading } from "../../hooks/useMountLoading";
import { useCountUp } from "../../hooks/useCountUp";
import { GlassTooltip, chartAnimation, chartAxisTick, chartGridColor } from "../../lib/chartTheme";
import {
  currentPatient, vitalsHistory, upcomingAppointments, medicineReminders, healthTimeline,
} from "../../lib/mockData";

export default function PatientHome() {
  const loading = useMountLoading();
  const healthScore = useCountUp(currentPatient.healthScore);

  if (loading) {
    return (
      <div>
        <SectionHeader
          eyebrow="Patient console"
          title={`Welcome back, ${currentPatient.name.split(" ")[0]} 👋`}
          description="Here's your health snapshot for today, curated by MediMind AI."
        />
        <SkeletonStatCards />
        <div className="grid xl:grid-cols-3 gap-5">
          <SkeletonChart className="xl:col-span-2" height={230} />
          <SkeletonCard lines={2} />
        </div>
      </div>
    );
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Patient console"
        title={`Welcome back, ${currentPatient.name.split(" ")[0]} 👋`}
        description="Here's your health snapshot for today, curated by MediMind AI."
        action={
          <Button to="/patient/ai-chat" role="patient" icon={MessageCircle}>Ask AI Assistant</Button>
        }
      />

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard icon={HeartPulse} label="Resting Heart Rate" value="71 bpm" delta="Normal" accent="from-teal-500 to-cyan-600" />
        <StatCard icon={Activity} label="SpO₂ Level" value="98%" delta="Healthy" accent="from-blue-500 to-indigo-600" />
        <StatCard icon={Moon} label="Sleep last night" value="7.6 hrs" delta="+0.8 hrs" accent="from-violet-500 to-purple-600" />
        <StatCard icon={Flame} label="Active Calories" value="412 kcal" delta="On track" accent="from-orange-500 to-rose-600" />
      </div>

      <div className="grid xl:grid-cols-3 gap-5">
        {/* Vitals chart */}
        <div className="xl:col-span-2 card-shell p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display font-semibold text-ink">Weekly Vitals Trend</h3>
              <p className="text-xs text-slate-400 mt-0.5">Heart rate synced from wearable + manual logs</p>
            </div>
            <Badge tone="patient">Auto-synced</Badge>
          </div>
          <ResponsiveContainer width="100%" height={230}>
            <AreaChart data={vitalsHistory}>
              <defs>
                <linearGradient id="hr" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0EA5A5" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#0EA5A5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartGridColor} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tick={chartAxisTick} />
              <RTooltip content={<GlassTooltip />} />
              <Area type="monotone" dataKey="hr" stroke="#0891B2" strokeWidth={2.5} fill="url(#hr)" {...chartAnimation} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Health score ring */}
        <div className="card-shell p-6 flex flex-col items-center justify-center text-center">
          <p className="text-xs font-semibold tracking-wide uppercase text-slate-400 mb-4">AI Health Score</p>
          <div className="relative">
            <ProgressRing value={currentPatient.healthScore} size={140} stroke={11} color="#0891B2" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-3xl font-semibold text-ink">{healthScore}</span>
              <span className="text-[11px] text-slate-400">out of 100</span>
            </div>
          </div>
          <p className="text-xs text-emerald-600 font-semibold mt-4 flex items-center gap-1"><ArrowUpRight size={13}/> +4 points this month</p>
          <Link to="/patient/health-score" className="text-xs font-semibold text-teal-600 mt-3 hover:underline">View full breakdown →</Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mt-5">
        {/* Appointments */}
        <div className="card-shell p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-ink flex items-center gap-2"><CalendarCheck size={16} className="text-teal-600"/> Upcoming</h3>
            <Link to="/patient/appointments" className="text-xs font-semibold text-teal-600 hover:underline">See all</Link>
          </div>
          <div className="space-y-3">
            {upcomingAppointments.slice(0, 2).map(a => (
              <div key={a.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 text-white flex items-center justify-center text-xs font-semibold shrink-0">
                  {a.doctor.split(" ").map(n=>n[0]).slice(-2).join("")}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink truncate">{a.doctor}</p>
                  <p className="text-xs text-slate-400">{a.date} · {a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reminders */}
        <div className="card-shell p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-ink flex items-center gap-2"><AlarmClock size={16} className="text-teal-600"/> Medicine Reminders</h3>
            <Link to="/patient/reminders" className="text-xs font-semibold text-teal-600 hover:underline">Manage</Link>
          </div>
          <div className="space-y-3">
            {medicineReminders.slice(0, 3).map(m => (
              <div key={m.id} className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink truncate">{m.name}</p>
                  <p className="text-xs text-slate-400">{m.time}</p>
                </div>
                <Badge tone={m.taken ? "good" : "warn"}>{m.taken ? "Taken" : "Due"}</Badge>
              </div>
            ))}
          </div>
        </div>

        {/* AI insight */}
        <div className="rounded-2xl p-6 text-white bg-gradient-to-br from-ink to-ink-soft relative overflow-hidden">
          <div className="absolute -right-6 -bottom-6 h-28 w-28 rounded-full bg-cyan-400/10" />
          <h3 className="font-display font-semibold flex items-center gap-2.5 mb-3"><AIPulse size={22} tone="cyan" /> AI Insight</h3>
          <p className="text-sm text-slate-300 leading-relaxed mb-4">
            Your LDL cholesterol trended up slightly this month. Consider a follow-up with Dr. Verma and reducing saturated fat intake.
          </p>
          <Link to="/patient/report-analyzer" className="text-xs font-semibold text-cyan-300 hover:underline flex items-center gap-1">
            Review full report <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>

      {/* Timeline preview */}
      <div className="card-shell p-6 mt-5">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display font-semibold text-ink">Recent Activity</h3>
          <Link to="/patient/timeline" className="text-xs font-semibold text-teal-600 hover:underline">Full timeline →</Link>
        </div>
        <div className="space-y-5">
          {healthTimeline.slice(0, 3).map((t, i) => (
            <motion.div key={t.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className={`h-2.5 w-2.5 rounded-full ${t.tone === "good" ? "bg-emerald-500" : t.tone === "warn" ? "bg-amber-500" : "bg-slate-400"}`} />
                {i !== 2 && <span className="w-px flex-1 bg-slate-200 mt-1" />}
              </div>
              <div className="pb-1">
                <p className="text-xs text-slate-400">{t.date} · {t.type}</p>
                <p className="text-sm font-semibold text-ink">{t.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">{t.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
