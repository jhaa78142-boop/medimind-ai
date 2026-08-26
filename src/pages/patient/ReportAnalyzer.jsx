import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, FileText, ScanLine, Loader2, CheckCircle2, AlertTriangle, Image as ImageIcon } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import { Badge } from "../../components/Bits";

const pastReports = [
  { id: 1, name: "Lipid Profile — Aug 10", type: "Lab Report", status: "Analyzed", flag: "warn" },
  { id: 2, name: "Chest X-Ray — Jul 22", type: "X-Ray", status: "Analyzed", flag: "good" },
  { id: 3, name: "CBC Report — Jun 30", type: "Lab Report", status: "Analyzed", flag: "good" },
];

export default function ReportAnalyzer() {
  const [mode, setMode] = useState("report");
  const [status, setStatus] = useState("idle"); // idle, uploading, analyzing, done

  const simulate = () => {
    setStatus("uploading");
    setTimeout(() => setStatus("analyzing"), 900);
    setTimeout(() => setStatus("done"), 2400);
  };

  return (
    <div>
      <SectionHeader eyebrow="OCR + Computer Vision" title="Report & Image Analyzer" description="Upload lab reports, prescriptions, or scans — MediMind AI extracts and explains the findings." />

      <div className="flex gap-2 mb-5">
        <button onClick={() => { setMode("report"); setStatus("idle"); }} className={`text-xs font-semibold px-4 py-2 rounded-full border ${mode === "report" ? "bg-teal-600 text-white border-teal-600" : "border-slate-200 text-slate-500"}`}>
          <FileText size={13} className="inline mr-1.5 -mt-0.5" /> Lab Report / Prescription
        </button>
        <button onClick={() => { setMode("image"); setStatus("idle"); }} className={`text-xs font-semibold px-4 py-2 rounded-full border ${mode === "image" ? "bg-teal-600 text-white border-teal-600" : "border-slate-200 text-slate-500"}`}>
          <ImageIcon size={13} className="inline mr-1.5 -mt-0.5" /> X-Ray / MRI Scan
        </button>
      </div>

      <div className="grid lg:grid-cols-5 gap-5">
        <div className="lg:col-span-2 card-shell p-6">
          <div
            onClick={status === "idle" ? simulate : undefined}
            className={`border-2 border-dashed rounded-2xl flex flex-col items-center justify-center text-center py-12 px-4 cursor-pointer transition-colors
            ${status === "idle" ? "border-teal-300 bg-teal-50/40 hover:bg-teal-50" : "border-slate-200 bg-slate-50"}`}>
            <UploadCloud size={30} className="text-teal-500 mb-3" />
            <p className="text-sm font-semibold text-ink">Click to upload {mode === "report" ? "a report (PDF/JPG)" : "a scan image"}</p>
            <p className="text-xs text-slate-400 mt-1">or drag and drop · max 10MB</p>
          </div>

          <div className="mt-5 space-y-2 text-xs text-slate-500">
            <p className="font-semibold text-slate-600">Recent uploads</p>
            {pastReports.map(r => (
              <div key={r.id} className="flex items-center justify-between bg-slate-50 rounded-lg px-3 py-2.5">
                <span className="flex items-center gap-2 text-ink font-medium"><FileText size={13} className="text-slate-400" /> {r.name}</span>
                <Badge tone={r.flag}>{r.status}</Badge>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 card-shell p-6">
          <h3 className="font-display font-semibold text-ink mb-4 flex items-center gap-2"><ScanLine size={16} className="text-teal-600"/> AI Findings</h3>
          <AnimatePresence mode="wait">
            {status === "idle" && (
              <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center text-center text-slate-400 py-16">
                <ScanLine size={30} className="mb-3 opacity-50" />
                <p className="text-sm">Upload a document to see structured AI findings here.</p>
              </motion.div>
            )}
            {(status === "uploading" || status === "analyzing") && (
              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center text-slate-400 py-16">
                <Loader2 size={26} className="animate-spin mb-3 text-teal-500" />
                <p className="text-sm">{status === "uploading" ? "Uploading file securely…" : mode === "report" ? "Running OCR + extracting structured values…" : "Running computer-vision analysis…"}</p>
              </motion.div>
            )}
            {status === "done" && mode === "report" && (
              <motion.div key="done-report" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
                <div className="grid grid-cols-3 gap-3">
                  {[["LDL Cholesterol", "142 mg/dL", "warn"], ["HDL Cholesterol", "48 mg/dL", "good"], ["Triglycerides", "156 mg/dL", "good"]].map(([label, val, tone]) => (
                    <div key={label} className="bg-slate-50 rounded-xl p-3.5">
                      <p className="text-[11px] text-slate-400">{label}</p>
                      <p className="font-display font-semibold text-ink mt-0.5">{val}</p>
                      <Badge tone={tone}>{tone === "warn" ? "Above range" : "Normal"}</Badge>
                    </div>
                  ))}
                </div>
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex gap-3">
                  <AlertTriangle size={17} className="text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-amber-800">LDL slightly elevated</p>
                    <p className="text-xs text-amber-700 mt-1 leading-relaxed">Consider reducing saturated fats and scheduling a follow-up with your cardiologist within 4 weeks.</p>
                  </div>
                </div>
                <button className="text-sm font-semibold text-teal-600 hover:underline">Share this report with Dr. Anjali Verma →</button>
              </motion.div>
            )}
            {status === "done" && mode === "image" && (
              <motion.div key="done-image" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
                <img src="https://images.unsplash.com/photo-1583911860205-72f8ac8ddcbe?auto=format&fit=crop&w=700&q=80" alt="Chest X-ray scan" className="rounded-xl w-full h-52 object-cover" />
                <div className="flex items-center gap-2.5 bg-emerald-50 text-emerald-700 rounded-xl px-4 py-3">
                  <CheckCircle2 size={17} />
                  <p className="text-sm font-semibold">No acute abnormality detected</p>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">Computer-vision preview only. Lung fields appear clear with no visible consolidation. Recommend radiologist confirmation before clinical action.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
