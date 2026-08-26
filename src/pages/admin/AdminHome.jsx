import { Link } from "react-router-dom";
import { Users, ShieldCheck, CalendarClock, Bot, AlertTriangle, ArrowUpRight } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip, CartesianGrid, Legend } from "recharts";
import SectionHeader from "../../components/SectionHeader";
import StatCard from "../../components/StatCard";
import Button from "../../components/Button";
import { Badge } from "../../components/Bits";
import { SkeletonStatCards, SkeletonChart, SkeletonCard } from "../../components/Skeleton";
import { useMountLoading } from "../../hooks/useMountLoading";
import { GlassTooltip, chartAnimation, chartAxisTick, chartGridColor } from "../../lib/chartTheme";
import { adminStats, userGrowth, pendingDoctorVerifications, earlyWarnings } from "../../lib/mockData";

export default function AdminHome() {
  const loading = useMountLoading();

  if (loading) {
    return (
      <div>
        <SectionHeader eyebrow="Admin console" title="Platform Overview" description="Real-time health of the MediMind AI platform across users, doctors and AI systems." />
        <SkeletonStatCards />
        <div className="grid xl:grid-cols-3 gap-5">
          <SkeletonChart className="xl:col-span-2" height={240} />
          <SkeletonCard lines={4} />
        </div>
      </div>
    );
  }

  return (
    <div>
      <SectionHeader
        eyebrow="Admin console"
        title="Platform Overview"
        description="Real-time health of the MediMind AI platform across users, doctors and AI systems."
        action={
          <Button to="/admin/verification" role="admin" icon={ShieldCheck}>{adminStats.pendingVerifications} pending verifications</Button>
        }
      />

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard icon={Users} label="Total Users" value={adminStats.totalUsers.toLocaleString()} delta="+6.1% MoM" accent="from-violet-600 to-fuchsia-700" />
        <StatCard icon={ShieldCheck} label="Verified Doctors" value={adminStats.doctors.toLocaleString()} delta={`${adminStats.pendingVerifications} pending`} deltaTone="warn" accent="from-indigo-500 to-blue-600" />
        <StatCard icon={CalendarClock} label="Appointments Today" value={adminStats.appointmentsToday} delta="Platform-wide" accent="from-teal-500 to-cyan-600" />
        <StatCard icon={Bot} label="AI Queries Today" value={adminStats.aiQueriesToday.toLocaleString()} delta="Chat + RAG + OCR" accent="from-orange-500 to-rose-600" />
      </div>

      <div className="grid xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 card-shell p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-ink">User Growth</h3>
            <Badge tone="admin">Last 6 months</Badge>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={userGrowth}>
              <defs>
                <linearGradient id="pat" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7C3AED" stopOpacity={0.3}/><stop offset="100%" stopColor="#7C3AED" stopOpacity={0}/></linearGradient>
                <linearGradient id="doc" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2563EB" stopOpacity={0.3}/><stop offset="100%" stopColor="#2563EB" stopOpacity={0}/></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartGridColor} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={chartAxisTick} />
              <Tooltip content={<GlassTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="patients" name="Patients" stroke="#7C3AED" strokeWidth={2.5} fill="url(#pat)" {...chartAnimation} />
              <Area type="monotone" dataKey="doctors" name="Doctors" stroke="#2563EB" strokeWidth={2.5} fill="url(#doc)" {...chartAnimation} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card-shell p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-ink">Verification Queue</h3>
            <Link to="/admin/verification" className="text-xs font-semibold text-violet-600 hover:underline">Review all</Link>
          </div>
          <div className="space-y-3">
            {pendingDoctorVerifications.map(d => (
              <div key={d.id} className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-violet-50 text-violet-700 flex items-center justify-center text-xs font-semibold shrink-0">
                  {d.name.split(" ").slice(-1)[0][0]}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-ink truncate">{d.name}</p>
                  <p className="text-xs text-slate-400">{d.specialization} · {d.submitted}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card-shell p-6 mt-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-ink flex items-center gap-2"><AlertTriangle size={16} className="text-amber-500"/> Early Warning Signals</h3>
          <Link to="/admin/early-warning" className="text-xs font-semibold text-violet-600 hover:underline flex items-center gap-1">Full report <ArrowUpRight size={12}/></Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {earlyWarnings.map(w => (
            <div key={w.id} className="bg-slate-50 rounded-xl p-4">
              <Badge tone={w.level === "High" ? "bad" : w.level === "Medium" ? "warn" : "good"}>{w.level} priority</Badge>
              <p className="text-sm font-semibold text-ink mt-2.5">{w.title}</p>
              <p className="text-xs text-slate-500 mt-1">{w.detail}</p>
              <p className="text-[11px] text-slate-400 mt-2">{w.time}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
