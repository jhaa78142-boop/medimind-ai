export function Badge({ children, tone = "neutral" }) {
  const map = {
    neutral: "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300",
    good: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
    warn: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
    bad: "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400",
    info: "bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400",
    patient: "bg-teal-50 text-teal-700 dark:bg-teal-500/15 dark:text-teal-400",
    doctor: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-400",
    admin: "bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400",
  };
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${map[tone]}`}>
      {children}
    </span>
  );
}

export function EmptyState({ icon: Icon, title, detail }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6 text-slate-400">
      {Icon && <Icon size={34} className="mb-3 opacity-60" />}
      <p className="font-medium text-slate-500 dark:text-slate-300">{title}</p>
      {detail && <p className="text-sm mt-1 max-w-sm">{detail}</p>}
    </div>
  );
}

export function ProgressRing({ value, size = 96, stroke = 9, color = "#0EA5A5" }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} className="stroke-slate-200 dark:stroke-slate-700" strokeWidth={stroke} fill="none" />
      <circle
        cx={size / 2} cy={size / 2} r={r}
        stroke={color} strokeWidth={stroke} fill="none"
        strokeDasharray={c} strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 1s ease" }}
      />
    </svg>
  );
}
