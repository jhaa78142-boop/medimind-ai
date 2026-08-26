import { useState } from "react";
import { motion } from "framer-motion";
import { Mic, Volume2, Waves } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";

export default function VoiceAssistant() {
  const [listening, setListening] = useState(false);

  return (
    <div>
      <SectionHeader eyebrow="Speech-to-Text · Text-to-Speech" title="Voice Assistant" description="Talk to MediMind AI hands-free — great for quick check-ins on the go." />

      <div className="card-shell p-10 flex flex-col items-center text-center">
        <div className="relative mb-8">
          {listening && [0, 1, 2].map(i => (
            <motion.span
              key={i}
              className="absolute inset-0 rounded-full border-2 border-teal-400"
              initial={{ scale: 1, opacity: 0.6 }}
              animate={{ scale: 1.9, opacity: 0 }}
              transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.5 }}
            />
          ))}
          <button
            onClick={() => setListening(l => !l)}
            className={`relative h-28 w-28 rounded-full flex items-center justify-center text-white shadow-xl transition-colors
              ${listening ? "bg-gradient-to-br from-rose-500 to-orange-500" : "bg-gradient-to-br from-teal-500 to-cyan-600"}`}
          >
            <Mic size={34} />
          </button>
        </div>
        <p className="font-display font-semibold text-lg text-ink">{listening ? "Listening…" : "Tap to speak"}</p>
        <p className="text-sm text-slate-500 mt-1.5 max-w-sm">
          {listening ? "Describe your symptoms or ask a health question." : "MediMind AI will transcribe your voice and respond with natural speech."}
        </p>

        <div className="flex items-center gap-1.5 mt-8 h-10">
          {Array.from({ length: 24 }).map((_, i) => (
            <motion.span
              key={i}
              className="w-1 rounded-full bg-teal-500"
              animate={listening ? { height: [6, 26, 10, 30, 6] } : { height: 6 }}
              transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.04 }}
            />
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mt-10 w-full max-w-md">
          <div className="bg-slate-50 rounded-xl p-4 text-left">
            <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-1.5"><Waves size={13}/> You said</p>
            <p className="text-sm text-ink">"I've had a mild sore throat since last night."</p>
          </div>
          <div className="bg-teal-50 rounded-xl p-4 text-left">
            <p className="text-xs font-semibold text-teal-700 flex items-center gap-1.5 mb-1.5"><Volume2 size={13}/> AI response</p>
            <p className="text-sm text-teal-800">"Try warm salt-water gargles and monitor for fever over the next 24 hours."</p>
          </div>
        </div>
      </div>
    </div>
  );
}
