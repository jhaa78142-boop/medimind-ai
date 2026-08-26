import { createContext, useCallback, useContext, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info, AlertTriangle, X } from "lucide-react";

const ToastContext = createContext(null);

const icons = {
  success: CheckCircle2,
  info: Info,
  warn: AlertTriangle,
};

const iconTone = {
  success: "text-emerald-500",
  info: "text-sky-500",
  warn: "text-amber-500",
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const toast = useCallback((message, opts = {}) => {
    const id = Date.now() + Math.random();
    const tone = opts.tone || "success";
    const duration = opts.duration ?? 3200;
    setToasts((t) => [...t, { id, message, tone }]);
    if (duration > 0) {
      setTimeout(() => dismiss(id), duration);
    }
    return id;
  }, [dismiss]);

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      <div className="fixed z-[100] bottom-5 right-5 flex flex-col gap-2.5 items-end pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => {
            const Icon = icons[t.tone] || icons.success;
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, x: 40, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 40, scale: 0.95, transition: { duration: 0.18 } }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="glass pointer-events-auto flex items-center gap-2.5 border border-slate-200/80 shadow-lg shadow-slate-900/10 rounded-2xl pl-4 pr-3 py-3 max-w-sm dark:border-slate-700/80"
              >
                <Icon size={17} className={`shrink-0 ${iconTone[t.tone] || iconTone.success}`} />
                <p className="text-sm font-medium text-ink flex-1">{t.message}</p>
                <button onClick={() => dismiss(t.id)} className="text-slate-400 hover:text-ink shrink-0">
                  <X size={14} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within a ToastProvider");
  return ctx;
}
