import { LineChart, Line, ResponsiveContainer, XAxis, Tooltip, CartesianGrid, YAxis } from "recharts";
import { HeartPulse, FileDown, Users2, Activity, Droplet } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import Button from "../../components/Button";
import { ProgressRing, Badge } from "../../components/Bits";
import { useCountUp } from "../../hooks/useCountUp";
import { GlassTooltip, chartAnimation, chartAxisTick, chartGridColor } from "../../lib/chartTheme";
import { healthScoreTrend, currentPatient } from "../../lib/mockData";

const factors = [
  { label: "Vitals stability", score: 88, icon: HeartPulse },
  { label: "Medication adherence", score: 74, icon: Droplet },
  { label: "Activity level", score: 81, icon: Activity },
];

const records = [
  { title: "Annual Physical Exam", date: "Jul 02, 2026", doctor: "Dr. Meera Nair" },
  { title: "Lipid Profile", date: "Aug 10, 2026", doctor: "AI-analyzed · Self-uploaded" },
  { title: "COVID-19 Vaccination (Booster)", date: "Feb 14, 2026", doctor: "City Medical Center" },
];

export default function HealthScore() {
  const healthScore = useCountUp(currentPatient.healthScore);
  return (
    <div>
      <SectionHeader
        eyebrow="AI-derived wellness"
        title="Health Score & Records"
        description="A single score summarising your vitals, adherence and activity — updated weekly."
        action={
          <Button variant="outline" icon={FileDown}>Export PDF</Button>
        }
      />

      <div className="grid lg:grid-cols-3 gap-5 mb-5">
        <div className="card-shell p-6 flex flex-col items-center justify-center text-center">
          <div className="relative">
            <ProgressRing value={currentPatient.healthScore} size={150} stroke={12} color="#0891B2" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-3xl font-semibold">{healthScore}</span>
              <span className="text-[11px] text-slate-400">Excellent</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 w-full mt-6">
            {factors.map(f => (
              <div key={f.label} className="text-center">
                <f.icon size={16} className="mx-auto text-teal-600 mb-1" />
                <p className="font-display font-semibold text-sm">{f.score}</p>
                <p className="text-[10px] text-slate-400 leading-tight">{f.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 card-shell p-6">
          <h3 className="font-display font-semibold text-ink mb-4">6-Month Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={healthScoreTrend}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartGridColor} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={chartAxisTick} />
              <YAxis hide domain={[50, 100]} />
              <Tooltip content={<GlassTooltip />} />
              <Line type="monotone" dataKey="score" stroke="#0891B2" strokeWidth={3} dot={{ r: 4, fill: "#0891B2" }} {...chartAnimation} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card-shell p-6">
        <h3 className="font-display font-semibold text-ink mb-4 flex items-center gap-2"><Users2 size={16} className="text-teal-600"/> Health Records</h3>
        <div className="divide-y divide-slate-100">
          {records.map(r => (
            <div key={r.title} className="flex items-center justify-between py-3.5">
              <div>
                <p className="text-sm font-semibold text-ink">{r.title}</p>
                <p className="text-xs text-slate-400">{r.doctor}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-400">{r.date}</span>
                <Badge tone="patient">Stored</Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
