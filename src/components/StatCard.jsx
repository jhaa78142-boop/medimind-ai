import { motion } from "framer-motion";
import { useCountUp } from "../hooks/useCountUp";

export default function StatCard({ icon: Icon, label, value, delta, deltaTone = "good", accent = "from-teal-500 to-cyan-600" }) {
  const toneClass = {
    good: "text-emerald-600 bg-emerald-50",
    warn: "text-amber-600 bg-amber-50",
    bad: "text-rose-600 bg-rose-50",
  }[deltaTone];

  const animatedValue = useCountUp(value);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="card-shell p-5 flex flex-col gap-3"
    >
      <div className="flex items-center justify-between">
        <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${accent} flex items-center justify-center text-white shadow-sm`}>
          <Icon size={19} strokeWidth={2.2} />
        </div>
        {delta && (
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${toneClass}`}>{delta}</span>
        )}
      </div>
      <div>
        <p className="text-2xl font-display font-semibold text-ink leading-none">{animatedValue}</p>
        <p className="text-sm text-slate-500 mt-1.5">{label}</p>
      </div>
    </motion.div>
  );
}
