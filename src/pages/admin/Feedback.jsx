import { Star, MessageSquare } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import { Badge } from "../../components/Bits";
import { feedbackList } from "../../lib/mockData";

export default function Feedback() {
  return (
    <div>
      <SectionHeader eyebrow="Voice of the user" title="Feedback" description="Ratings and comments submitted by patients and doctors." />

      <div className="grid sm:grid-cols-3 gap-4 mb-5">
        <div className="card-shell p-5"><p className="text-2xl font-display font-semibold">4.6</p><p className="text-xs text-slate-400 mt-1">Average rating (30d)</p></div>
        <div className="card-shell p-5"><p className="text-2xl font-display font-semibold">312</p><p className="text-xs text-slate-400 mt-1">Responses this month</p></div>
        <div className="card-shell p-5"><p className="text-2xl font-display font-semibold text-emerald-600">89%</p><p className="text-xs text-slate-400 mt-1">Positive sentiment</p></div>
      </div>

      <div className="space-y-3">
        {feedbackList.map(f => (
          <div key={f.id} className="card-shell p-5">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-violet-50 text-violet-700 flex items-center justify-center text-xs font-semibold">
                  {f.user.split(" ").map(n => n[0]).slice(0, 2).join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{f.user}</p>
                  <Badge tone={f.role === "Doctor" ? "doctor" : "patient"}>{f.role}</Badge>
                </div>
              </div>
              <div className="flex items-center gap-1 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={13} fill={i < f.rating ? "currentColor" : "none"} />)}
              </div>
            </div>
            <p className="text-sm text-slate-600 flex items-start gap-2 mt-2"><MessageSquare size={14} className="text-slate-300 mt-0.5 shrink-0"/> {f.note}</p>
            <p className="text-xs text-slate-400 mt-2">{f.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
