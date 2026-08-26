import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, Mic, Paperclip } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import AIPulse from "../../components/AIPulse";
import { chatSeed } from "../../lib/mockData";

const suggestions = [
  "I have a mild fever and body ache",
  "Explain my last lab report",
  "Is it safe to take paracetamol with my BP medicine?",
  "Suggest a diet for high cholesterol",
];

const aiReplies = [
  "Based on what you've described, this sounds mild, but let's check a few things. Have you measured your temperature, and how long has this been going on?",
  "Thanks for the detail. I'd rate this as low urgency — stay hydrated, rest, and monitor for 24 hours. I'll flag this in your timeline for Dr. Verma to see at your next visit.",
  "I'm not able to give a definitive diagnosis, but this pattern is commonly linked to seasonal viral symptoms. Would you like me to check for interactions with your current medicines?",
];

export default function AIChat() {
  const [messages, setMessages] = useState(chatSeed);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);

  const send = (text) => {
    if (!text.trim()) return;
    setMessages(m => [...m, { role: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(m => [...m, { role: "ai", text: aiReplies[Math.floor(Math.random() * aiReplies.length)] }]);
    }, 1100);
  };

  return (
    <div>
      <SectionHeader
        eyebrow="AI Health Assistant"
        title="AI Chat"
        description="Conversational triage grounded in your health history. Not a substitute for professional medical advice."
      />

      <div className="card-shell flex flex-col h-[68vh] overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-100 bg-gradient-to-r from-teal-500 to-cyan-600">
          <div className="h-9 w-9 rounded-full bg-white/20 flex items-center justify-center text-white">
            <AIPulse size={26} tone="teal" state={typing ? "thinking" : "idle"} />
          </div>
          <div>
            <p className="text-white font-semibold text-sm">MediMind Assistant</p>
            <p className="text-teal-50 text-[11px] flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-pulse" /> Online · RAG grounded</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
          {messages.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed
                ${m.role === "user"
                  ? "bg-ink text-white rounded-br-sm"
                  : "bg-slate-100 text-ink rounded-bl-sm"}`}>
                {m.text}
              </div>
            </motion.div>
          ))}
          <AnimatePresence>
            {typing && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex justify-start items-center gap-2">
                <AIPulse size={22} tone="teal" state="thinking" />
                <div className="bg-slate-100 px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1">
                  {[0, 1, 2].map(i => (
                    <motion.span key={i} className="h-1.5 w-1.5 rounded-full bg-slate-400" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={endRef} />
        </div>

        <div className="px-5 pb-3 flex gap-2 overflow-x-auto scrollbar-none">
          {suggestions.map(s => (
            <button key={s} onClick={() => send(s)} className="shrink-0 text-xs font-medium text-teal-700 bg-teal-50 border border-teal-100 px-3.5 py-2 rounded-full hover:bg-teal-100 transition-colors flex items-center gap-1.5">
              <Sparkles size={11} /> {s}
            </button>
          ))}
        </div>

        <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex items-center gap-2 px-5 py-4 border-t border-slate-100">
          <button type="button" className="text-slate-400 hover:text-teal-600"><Paperclip size={19} /></button>
          <button type="button" className="text-slate-400 hover:text-teal-600"><Mic size={19} /></button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe how you're feeling…"
            className="flex-1 bg-slate-50 rounded-full px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-500/40"
          />
          <button type="submit" className="h-10 w-10 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 text-white flex items-center justify-center shadow-lg shadow-teal-600/30">
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
