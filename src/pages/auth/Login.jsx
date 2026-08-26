import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles, Shield,
  CheckCircle2, Fingerprint, Activity, Zap, Heart,
  Brain, Users, Stethoscope, AlertCircle, Globe, Apple,
  GitFork, Loader2, Star, TrendingUp, Award, ShieldCheck,
  HeartPulse, ScanLine, Check, Cpu, Scan
} from "lucide-react";
import logo from "../../assets/logo.png";
import loginHero from "../../assets/media/login-hero.mp4";

/* ═══════════════════════════════════════════════════════════════════════════════
   🧠 ULTRA-PREMIUM AI LOGIN — BEYOND IMAGINATION
   ═══════════════════════════════════════════════════════════════════════════════
   
   This is not a login page. This is a portal into the future of healthcare AI.
   
   Visual Architecture:
   ╔══════════════════════════════════════════════════════════════════════╗
   ║  LAYER 0: Video background + gradient overlay                      ║
   ║  LAYER 1: Animated mesh gradient orbs                              ║
   ║  LAYER 2: Neural dot grid pattern                                  ║
   ║  LAYER 3: Floating ambient particles                               ║
   ║  LAYER 4: AI medical vitals overlay                                ║
   ║  LAYER 5: Main content (split branding + form)                     ║
   ║  LAYER 6: Fixed decorative badges                                  ║
   ╚══════════════════════════════════════════════════════════════════════╝
   
   Key Premium Effects:
   - Rotating conic-gradient border (holographic card edge)
   - Mouse-tracking radial spotlight on card surface
   - 3D perspective tilt following cursor position
   - AI scanning line sweeping across form
   - Dynamic role-based color theming
   - Biometric-grade security visualization
   - Neural network background pattern
   - Cinematic video with blend-mode overlay
   - Premium password strength with granular checks
   - Glass morphism with 95% dark opacity
   
   ═══════════════════════════════════════════════════════════════════════════════ */

const ease = [0.16, 1, 0.3, 1];

/* ═══════════════════════════════════════════════════════════════════════════════
   AMBIENT PARTICLES — Floating orbs creating depth
   ═══════════════════════════════════════════════════════════════════════════════ */
function FloatingParticles({ count = 35 }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    dur: Math.random() * 20 + 12,
    delay: Math.random() * 8,
    color:
      i % 4 === 0 ? "rgba(6,182,212,0.12)"
      : i % 4 === 1 ? "rgba(59,91,255,0.10)"
      : i % 4 === 2 ? "rgba(124,58,237,0.08)"
      : "rgba(16,185,129,0.08)",
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            filter: "blur(0.5px)",
          }}
          animate={{
            y: [-20, -70, -20],
            x: [0, Math.random() * 40 - 20, 0],
            opacity: [0.15, 0.6, 0.15],
            scale: [1, 1.8, 1],
          }}
          transition={{
            duration: p.dur,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   AI VITALS OVERLAY — Medical readouts creating authenticity
   ═══════════════════════════════════════════════════════════════════════════════ */
function AIVitalsOverlay() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* ECG trace */}
      <svg className="absolute w-full h-full opacity-[0.04]" viewBox="0 0 1400 900">
        <motion.path
          d="M0,450 L250,450 L280,350 L310,550 L340,450 L700,450 L730,400 L760,500 L790,450 L1400,450"
          stroke="url(#ecgGradient)"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 3, ease: "easeInOut", repeat: Infinity },
            opacity: { duration: 0.5 },
          }}
        />
        <defs>
          <linearGradient id="ecgGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
      </svg>

      {/* Live readouts — top-left */}
      <div className="absolute top-8 left-8 space-y-2.5">
        {[
          { icon: HeartPulse, label: "72 BPM · SINUS", color: "text-cyan-400/60", d: 2 },
          { icon: Activity, label: "SpO₂ 98% · NORMAL", color: "text-blue-400/60", d: 1.8 },
          { icon: Brain, label: "AI ENGINE · ONLINE", color: "text-violet-400/60", d: 2.2 },
          { icon: Cpu, label: "ENCRYPTION · AES-256", color: "text-emerald-400/60", d: 1.6 },
        ].map((v, i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0.25, 0.7, 0.25] }}
            transition={{ duration: v.d, repeat: Infinity, delay: i * 0.3 }}
            className={`flex items-center gap-2 ${v.color} text-[9px] font-mono tracking-[0.18em]`}
          >
            <v.icon size={10} />
            <span>{v.label}</span>
          </motion.div>
        ))}
      </div>

      {/* Bottom-right timestamp */}
      <motion.div
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute bottom-8 right-8 text-[9px] font-mono text-slate-600 tracking-[0.15em]"
      >
        SYS.AUTH.GATEWAY · TLS 1.3
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   NEURAL NETWORK BACKGROUND — Animated SVG node network
   ═══════════════════════════════════════════════════════════════════════════════ */
function NeuralNetworkBg() {
  const nodes = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    cx: 5 + Math.random() * 90,
    cy: 5 + Math.random() * 90,
    r: Math.random() * 2 + 1,
    delay: Math.random() * 4,
  }));

  const connections = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].cx - nodes[j].cx;
      const dy = nodes[i].cy - nodes[j].cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 30) {
        connections.push({ id: `${i}-${j}`, x1: nodes[i].cx, y1: nodes[i].cy, x2: nodes[j].cx, y2: nodes[j].cy, delay: Math.random() * 3 });
      }
    }
  }

  return (
    <svg className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
      {connections.map((c) => (
        <motion.line
          key={c.id}
          x1={`${c.x1}%`} y1={`${c.y1}%`} x2={`${c.x2}%`} y2={`${c.y2}%`}
          stroke="#22d3ee"
          strokeWidth="0.15"
          animate={{ opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 3, repeat: Infinity, delay: c.delay }}
        />
      ))}
      {nodes.map((n) => (
        <motion.circle
          key={n.id}
          cx={`${n.cx}%`} cy={`${n.cy}%`} r={n.r}
          fill="#06b6d4"
          animate={{ opacity: [0.3, 1, 0.3], r: [n.r, n.r * 1.5, n.r] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: n.delay }}
        />
      ))}
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   PASSWORD STRENGTH — Granular visual feedback with checks
   ═══════════════════════════════════════════════════════════════════════════════ */
function PasswordStrength({ password }) {
  const checks = [
    { test: (p) => p.length >= 8, label: "8+ characters" },
    { test: (p) => /[A-Z]/.test(p), label: "Uppercase" },
    { test: (p) => /[0-9]/.test(p), label: "Number" },
    { test: (p) => /[^A-Za-z0-9]/.test(p), label: "Symbol" },
  ];

  const passed = checks.filter((c) => c.test(password)).length;
  const colors = ["from-red-500 to-orange-500", "from-orange-500 to-amber-500", "from-amber-400 to-yellow-400", "from-emerald-400 to-teal-400"];
  const labels = ["Weak", "Fair", "Good", "Excellent"];
  const idx = Math.max(0, passed - 1);

  return (
    <div className="space-y-3 mt-3">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-mono text-slate-600 tracking-[0.2em] uppercase">Strength</span>
        {password && (
          <motion.span initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="text-[10px] font-bold text-gray-700 tracking-wider">
            {labels[idx]}
          </motion.span>
        )}
      </div>
      <div className="flex gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-1 flex-1 rounded-full bg-gray-200 overflow-hidden">
            <motion.div
              className={`h-full rounded-full bg-gradient-to-r ${passed > i ? colors[idx] : ""}`}
              initial={{ width: 0 }}
              animate={{ width: passed > i ? "100%" : "0%" }}
              transition={{ duration: 0.35, ease, delay: i * 0.04 }}
            >
              {passed > i && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 1 }}
                />
              )}
            </motion.div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1">
        {checks.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className={`flex items-center gap-1.5 text-[9.5px] font-medium transition-colors duration-300 ${
              c.test(password) ? "text-emerald-500" : "text-gray-400"
            }`}
          >
            {c.test(password) ? <CheckCircle2 size={9} /> : <div className="h-2 w-2 rounded-full border border-gray-300" />}
            {c.label}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   3D TILT HOOK — Perspective tracking
   ═══════════════════════════════════════════════════════════════════════════════ */
function useTilt(ref, intensity = 6) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [intensity, -intensity]), { stiffness: 200, damping: 25 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-intensity, intensity]), { stiffness: 200, damping: 25 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      x.set((e.clientX - r.left) / r.width - 0.5);
      y.set((e.clientY - r.top) / r.height - 0.5);
    };
    const onLeave = () => { x.set(0); y.set(0); };
    window.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => { window.removeEventListener("mousemove", onMove); el.removeEventListener("mouseleave", onLeave); };
  }, [ref, x, y]);

  return { rotateX, rotateY };
}

/* ═══════════════════════════════════════════════════════════════════════════════
   🚀 MAIN LOGIN COMPONENT
   ═══════════════════════════════════════════════════════════════════════════════ */
export default function Login() {
  const navigate = useNavigate();
  const cardRef = useRef(null);

  const [role, setRole] = useState("patient");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const { rotateX, rotateY } = useTilt(cardRef, 4);

  const roles = [
    { id: "patient", icon: Users, label: "Patient", gradient: "from-teal-500 to-cyan-500", glow: "rgba(6,182,212,0.35)", borderColor: "#14b8a6" },
    { id: "doctor", icon: Stethoscope, label: "Doctor", gradient: "from-blue-500 to-indigo-500", glow: "rgba(59,91,255,0.35)", borderColor: "#3b82f6" },
    { id: "admin", icon: Shield, label: "Admin", gradient: "from-violet-500 to-purple-500", glow: "rgba(124,58,237,0.35)", borderColor: "#8b5cf6" },
  ];
  const activeRole = roles.find((r) => r.id === role);

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    setMousePos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  }, []);

  const validate = () => {
    const errs = {};
    if (!email) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = "Enter a valid email";
    if (!password) errs.password = "Password is required";
    else if (password.length < 6) errs.password = "Minimum 6 characters";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    setTimeout(() => { setLoading(false); navigate(`/${role}`); }, 2500);
  };

  /* ─── Role-based focus style (inline) ─── */
  const focusStyle = (field) => {
    if (errors[field]) return { borderColor: "rgba(239,68,68,0.6)" };
    if (focusedField === field) return { borderColor: activeRole.borderColor, boxShadow: `0 0 0 1px ${activeRole.borderColor}40, 0 0 24px ${activeRole.glow}` };
    return {};
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden flex items-center justify-center p-4 lg:p-8">

      {/* ═══════════════════ BACKGROUND LAYERS ═══════════════════ */}

      {/* L0 — Video */}
      <div className="absolute inset-0 z-0">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-[0.10]">
          <source src={loginHero} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-white via-white/95 to-white" />
      </div>

      {/* L1 — Mesh gradient orbs */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          className="absolute -top-[25%] -left-[15%] w-[700px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)", filter: "blur(90px)" }}
          animate={{ x: [0, 70, 0], y: [0, -50, 0], scale: [1, 1.25, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-[25%] -right-[15%] w-[700px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(124,58,237,0.10) 0%, transparent 70%)", filter: "blur(90px)" }}
          animate={{ x: [0, -60, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(59,91,255,0.08) 0%, transparent 70%)", filter: "blur(70px)" }}
          animate={{ scale: [1, 1.35, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* L2 — Neural network */}
      <NeuralNetworkBg />

      {/* L3 — Grid dots */}
      <div
        className="absolute inset-0 z-0 opacity-30"
        style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.025) 1px, transparent 0)", backgroundSize: "28px 28px" }}
      />

      {/* L4 — Particles */}
      <FloatingParticles count={40} />

      {/* L5 — AI Vitals */}
      <AIVitalsOverlay />

      {/* ═══════════════════ MAIN CONTENT ═══════════════════ */}
      <div className="relative z-10 w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">

        {/* ═══════ LEFT PANEL — BRANDING ═══════ */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease }}
          className="hidden lg:flex flex-col gap-8"
        >
          {/* Logo */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8, ease }} className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute -inset-3 bg-gradient-to-br from-teal-500/30 to-cyan-500/30 rounded-2xl blur-xl" />
              <img src={logo} alt="MediMind AI" className="relative h-14 w-14" />
            </div>
            <div>
              <h1 className="text-2xl font-display-modern font-black text-gray-900 tracking-tight">MediMind AI</h1>
              <div className="flex items-center gap-2">
                <motion.div className="h-1.5 w-1.5 rounded-full bg-emerald-400" animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }} transition={{ duration: 2, repeat: Infinity }} />
                <p className="text-[9px] font-mono text-cyan-400/70 tracking-[0.25em] uppercase">Clinical Intelligence v4.2 · Online</p>
              </div>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8, ease }} className="space-y-5">
            <h2 className="text-5xl xl:text-[3.4rem] font-display font-black text-gray-900 leading-[1.05] tracking-tight">
              Welcome back to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-300 to-blue-400">
                intelligent healthcare
              </span>
            </h2>
            <p className="text-base text-gray-600 leading-relaxed max-w-md">
              Access your personalized AI-powered health dashboard. Your medical journey, intelligently understood and secured.
            </p>
          </motion.div>

          {/* Video Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease }}
            className="relative rounded-2xl overflow-hidden border border-gray-200 shadow-md group"
          >
            <video autoPlay loop muted playsInline className="w-full h-44 object-cover brightness-75 group-hover:brightness-90 transition-all duration-700">
              <source src={loginHero} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-gray-900/20 to-transparent" />
            {/* AI overlay badge */}
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-xl border border-white/10 flex items-center gap-1.5">
              <motion.div className="h-1.5 w-1.5 rounded-full bg-red-500" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1, repeat: Infinity }} />
              <span className="text-[8px] font-mono text-white/80 tracking-[0.15em]">LIVE</span>
            </div>
            <div className="absolute bottom-4 left-4 flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-teal-500/20">
                <Scan size={16} className="text-white" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-white">AI-Powered Clinical Analysis</p>
                <p className="text-[8px] text-cyan-400/70 font-mono tracking-[0.15em]">REAL-TIME DIAGNOSTIC ENGINE</p>
              </div>
            </div>
          </motion.div>

          {/* Feature List */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8, ease }} className="space-y-2.5">
            {[
              { icon: Fingerprint, text: "Biometric-grade security", sub: "AES-256 · Zero-trust", gradient: "from-teal-500 to-cyan-500" },
              { icon: Zap, text: "320ms AI response time", sub: "Real-time diagnostics", gradient: "from-blue-500 to-indigo-500" },
              { icon: ShieldCheck, text: "HIPAA & SOC 2 certified", sub: "Enterprise compliance", gradient: "from-violet-500 to-purple-500" },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + i * 0.12, duration: 0.6, ease }}
                className="flex items-center gap-3.5 p-3 rounded-xl bg-gray-50 border border-gray-200 hover:bg-gray-100 hover:border-gray-300 transition-all duration-500 group"
              >
                <div className={`h-9 w-9 rounded-lg bg-gradient-to-br ${f.gradient} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500`}>
                  <f.icon size={16} className="text-white" strokeWidth={2.5} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">{f.text}</p>
                  <p className="text-[9px] font-mono text-slate-500 tracking-[0.12em]">{f.sub}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Trust Metrics */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.8 }} className="flex items-center gap-6 pt-5 border-t border-gray-200">
            {[
              { icon: Star, val: "4.97", lbl: "Rating", color: "text-amber-400" },
              { icon: Users, val: "50K+", lbl: "Patients", color: "text-teal-400" },
              { icon: TrendingUp, val: "98.6%", lbl: "Accuracy", color: "text-emerald-400" },
            ].map((m, i) => (
              <div key={i} className="flex items-center gap-2">
                <m.icon size={13} className={m.color} />
                <span className="text-gray-900 font-bold text-sm">{m.val}</span>
                <span className="text-slate-600 text-xs">{m.lbl}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ═══════ RIGHT PANEL — FORM CARD ═══════ */}
        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.3 }}
          onMouseMove={handleMouseMove}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative w-full max-w-[480px] mx-auto lg:mx-0"
        >
          {/* Animated ambient glow */}
          <motion.div
            className="absolute -inset-6 rounded-[3rem] blur-3xl pointer-events-none"
            style={{ background: `radial-gradient(ellipse at ${mousePos.x}% ${mousePos.y}%, ${activeRole.glow}, transparent 55%)` }}
            animate={{ opacity: [0.25, 0.45, 0.25] }}
            transition={{ duration: 5, repeat: Infinity }}
          />

          {/* Rotating holographic border */}
          <div className="relative rounded-[2rem] p-[1.5px] overflow-hidden">
            <motion.div
              className="absolute w-[300%] h-[300%] -left-full -top-full pointer-events-none"
              style={{
                background: `conic-gradient(from 0deg at 50% 50%, transparent 0%, ${activeRole.borderColor}90 8%, transparent 16%, transparent 84%, ${activeRole.borderColor}60 92%, transparent 100%)`,
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
            />

            {/* Glass card body */}
            <div className="relative bg-white backdrop-blur-2xl rounded-[calc(2rem-1.5px)] p-7 lg:p-9 shadow-[0_25px_80px_-20px_rgba(0,0,0,0.12)] border border-gray-200">

              {/* Mouse spotlight */}
              <div
                className="pointer-events-none absolute inset-0 z-0 rounded-[calc(2rem-1.5px)] transition-opacity duration-700"
                style={{ background: `radial-gradient(450px circle at ${mousePos.x}% ${mousePos.y}%, rgba(6,182,212,0.035), transparent 50%)` }}
              />

              {/* Scanning line */}
              <motion.div
                className="absolute left-5 right-5 h-[1px] z-20 pointer-events-none"
                style={{ background: `linear-gradient(90deg, transparent, ${activeRole.borderColor}30, transparent)` }}
                animate={{ top: ["4%", "96%", "4%"] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Security badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.7, ease }}
                className="absolute -top-4.5 left-1/2 -translate-x-1/2 z-30"
              >
                <div className="px-5 py-1.5 rounded-full bg-gradient-to-r from-emerald-500/90 to-teal-500/90 backdrop-blur-xl text-white text-[9px] font-bold tracking-[0.2em] uppercase flex items-center gap-2 shadow-[0_4px_24px_rgba(16,185,129,0.25)]">
                  <ShieldCheck size={12} strokeWidth={3} />
                  AI-SECURED ACCESS
                </div>
              </motion.div>

              {/* Header */}
              <div className="relative text-center mb-7 pt-5">
                {/* Mobile logo */}
                <div className="lg:hidden flex justify-center mb-4">
                  <div className="relative">
                    <div className="absolute -inset-2 bg-gradient-to-br from-teal-500/25 to-cyan-500/25 rounded-2xl blur-lg" />
                    <img src={logo} alt="MediMind AI" className="relative h-11 w-11" />
                  </div>
                </div>
                <motion.h2 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.6 }}
                  className="text-2xl lg:text-3xl font-display-modern font-black text-gray-900 tracking-tight"
                >
                  Sign In
                </motion.h2>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.6 }}
                  className="text-slate-500 text-sm mt-1"
                >
                  Select your role to continue
                </motion.p>
              </div>

              {/* Role Selector */}
              <div className="relative grid grid-cols-3 gap-1.5 mb-7 p-1.5 bg-gray-50 rounded-2xl border border-gray-200">
                <motion.div
                  className="absolute inset-y-1.5 rounded-xl pointer-events-none"
                  layout
                  style={{
                    left: `calc(${roles.findIndex((r) => r.id === role)} * 33.333% + 6px)`,
                    width: "calc(33.333% - 8px)",
                    background: `linear-gradient(135deg, ${activeRole.borderColor}18, ${activeRole.borderColor}08)`,
                    border: `1px solid ${activeRole.borderColor}25`,
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
                {roles.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setRole(r.id)}
                    className={`relative z-10 flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all duration-300 ${
                      role === r.id ? "text-gray-900" : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    <r.icon size={18} strokeWidth={role === r.id ? 2.5 : 2} />
                    <span className="text-[10px] font-bold tracking-wider uppercase">{r.label}</span>
                  </button>
                ))}
              </div>

              {/* ═══ FORM ═══ */}
              <form onSubmit={handleSubmit} className="relative z-10 space-y-5">

                {/* Email */}
                <div>
                  <label className="flex items-center gap-2 text-[11px] font-semibold text-gray-600 mb-2 tracking-wider uppercase">
                    <Mail size={12} className={focusedField === "email" ? "text-cyan-500" : "text-gray-400"} />
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: null })); }}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="name@example.com"
                      style={focusStyle("email")}
                      className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 text-sm placeholder-gray-400 focus:outline-none hover:border-gray-300 transition-all duration-500"
                    />
                    {email && /\S+@\S+\.\S+/.test(email) && !errors.email && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute right-3.5 top-1/2 -translate-y-1/2">
                        <CheckCircle2 size={15} className="text-emerald-400" />
                      </motion.div>
                    )}
                  </div>
                  <AnimatePresence>
                    {errors.email && (
                      <motion.p initial={{ opacity: 0, y: -4, height: 0 }} animate={{ opacity: 1, y: 0, height: "auto" }} exit={{ opacity: 0, y: -4, height: 0 }}
                        className="flex items-center gap-1.5 text-red-400 text-[10px] mt-1.5 font-medium"
                      >
                        <AlertCircle size={10} />{errors.email}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Password */}
                <div>
                  <label className="flex items-center gap-2 text-[11px] font-semibold text-gray-600 mb-2 tracking-wider uppercase">
                    <Lock size={12} className={focusedField === "password" ? "text-cyan-500" : "text-gray-400"} />
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: null })); }}
                      onFocus={() => setFocusedField("password")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="••••••••"
                      style={focusStyle("password")}
                      className="w-full px-4 py-3.5 pr-12 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 text-sm placeholder-gray-400 focus:outline-none hover:border-gray-300 transition-all duration-500"
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-0.5"
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  <AnimatePresence>
                    {errors.password && (
                      <motion.p initial={{ opacity: 0, y: -4, height: 0 }} animate={{ opacity: 1, y: 0, height: "auto" }} exit={{ opacity: 0, y: -4, height: 0 }}
                        className="flex items-center gap-1.5 text-red-400 text-[10px] mt-1.5 font-medium"
                      >
                        <AlertCircle size={10} />{errors.password}
                      </motion.p>
                    )}
                  </AnimatePresence>
                  {password && !errors.password && <PasswordStrength password={password} />}
                </div>

                {/* Remember & Forgot */}
                <div className="flex items-center justify-between pt-0.5">
                  <label className="flex items-center gap-2.5 cursor-pointer group select-none">
                    <div
                      onClick={() => setRememberMe(!rememberMe)}
                      className={`h-4 w-4 rounded flex items-center justify-center transition-all cursor-pointer ${
                        rememberMe ? "bg-teal-500 border-teal-500" : "border-2 border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      {rememberMe && <Check size={9} className="text-white" strokeWidth={3.5} />}
                    </div>
                    <span className="text-[11px] text-gray-500 group-hover:text-gray-700 transition-colors">Remember me</span>
                  </label>
                  <button type="button" className="text-[11px] text-teal-600 hover:text-teal-500 font-semibold transition-colors">
                    Forgot password?
                  </button>
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.01 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                  className="relative w-full group py-3.5 rounded-xl text-white font-bold text-sm overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    background: `linear-gradient(135deg, ${activeRole.borderColor}, ${activeRole.borderColor}cc)`,
                    boxShadow: `0 8px 32px -8px ${activeRole.glow}`,
                  }}
                >
                  {/* Shimmer */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                  />
                  <span className="relative flex items-center justify-center gap-2.5">
                    {loading ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span className="font-mono text-[11px] tracking-[0.2em]">AUTHENTICATING</span>
                        <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.8, repeat: Infinity }}>...</motion.span>
                      </>
                    ) : (
                      <>
                        Sign In
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </span>
                </motion.button>

                {/* Divider */}
                <div className="relative py-2">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
                  <div className="relative flex justify-center">
                    <span className="bg-white px-4 text-[9px] text-gray-400 font-mono tracking-[0.25em] uppercase">Or continue with</span>
                  </div>
                </div>

                {/* Social Login */}
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { icon: Globe, label: "Google", hc: "rgba(239,68,68,0.12)", hb: "rgba(239,68,68,0.3)" },
                    { icon: Apple, label: "Apple", hc: "rgba(148,163,184,0.12)", hb: "rgba(148,163,184,0.3)" },
                    { icon: GitFork, label: "GitHub", hc: "rgba(139,92,246,0.12)", hb: "rgba(139,92,246,0.3)" },
                  ].map((s, i) => (
                    <motion.button
                      key={i}
                      type="button"
                      whileHover={{ scale: 1.04, boxShadow: `0 0 18px ${s.hc}` }}
                      whileTap={{ scale: 0.96 }}
                      className="p-3 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100 hover:border-gray-300 transition-all duration-500 group"
                    >
                      <s.icon size={17} className="mx-auto text-gray-400 group-hover:text-gray-700 transition-colors duration-300" />
                    </motion.button>
                  ))}
                </div>
              </form>

              {/* Sign Up link */}
              <p className="text-center mt-7 text-sm text-gray-500">
                Don't have an account?{" "}
                <button onClick={() => navigate("/signup")} className="font-bold text-teal-600 hover:text-teal-500 transition-colors">
                  Create account
                </button>
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ═══════════════════ FIXED DECORATIVE ═══════════════════ */}

      {/* HIPAA Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8, ease }}
        className="fixed bottom-5 left-5 hidden xl:block"
      >
        <div className="p-3 bg-white backdrop-blur-2xl border border-gray-200 rounded-2xl shadow-lg">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/15">
              <Award size={16} className="text-white" />
            </div>
            <div>
              <p className="text-gray-900 font-bold text-[11px]">HIPAA Certified</p>
              <p className="text-slate-600 text-[9px] font-mono tracking-wider">SOC 2 TYPE II</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* AI Status */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="fixed bottom-5 right-5 hidden xl:flex items-center gap-2.5 px-4 py-2 bg-white backdrop-blur-2xl border border-gray-200 rounded-full shadow-lg"
      >
        <motion.div className="h-1.5 w-1.5 rounded-full bg-emerald-400" animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2, repeat: Infinity }} />
        <span className="text-[9px] font-mono text-slate-500 tracking-[0.15em]">AI ACTIVE · ENCRYPTED</span>
      </motion.div>
    </div>
  );
}
