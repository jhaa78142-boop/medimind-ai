import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mail, Lock, Eye, EyeOff, ArrowRight, ArrowLeft, Sparkles, Shield, User,
  CheckCircle2, Fingerprint, Activity, Zap, Heart, Phone,
  Brain, Users, Stethoscope, AlertCircle, Globe, Apple, Calendar,
  GitFork, Loader2, Star, TrendingUp, Award, ShieldCheck, Building2,
  MapPin, Briefcase, GraduationCap, Check, X, Info, HeartPulse,
  ScanLine, Cpu, Scan
} from "lucide-react";
import logo from "../../assets/logo.png";

/* ═══════════════════════════════════════════════════════════════════════════════
   🧬 ULTRA-PREMIUM AI SIGNUP — MULTI-STEP WIZARD
   ═══════════════════════════════════════════════════════════════════════════════
   
   A 3-step registration experience that feels like onboarding into
   the most advanced AI healthcare platform on the planet.
   
   Step 1: Choose Your Role (3D premium cards)
   Step 2: Personal Information (dynamic fields per role)
   Step 3: Create Credentials (password + social + terms)
   
   Visual Architecture matches Login page:
   - Dark AI canvas with mesh gradients
   - Neural network background
   - Floating particles
   - Rotating holographic card border
   - Mouse-tracking spotlight
   - 3D perspective tilt
   - AI scanning line
   - Premium step indicator
   
   ═══════════════════════════════════════════════════════════════════════════════ */

const ease = [0.16, 1, 0.3, 1];

/* ═══════════════════════════════════════════════════════════════════════════════
   AMBIENT PARTICLES
   ═══════════════════════════════════════════════════════════════════════════════ */
function FloatingParticles({ count = 30 }) {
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
          transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   NEURAL NETWORK BACKGROUND
   ═══════════════════════════════════════════════════════════════════════════════ */
function NeuralNetworkBg() {
  const nodes = Array.from({ length: 16 }, (_, i) => ({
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
      if (Math.sqrt(dx * dx + dy * dy) < 30) {
        connections.push({ id: `${i}-${j}`, x1: nodes[i].cx, y1: nodes[i].cy, x2: nodes[j].cx, y2: nodes[j].cy, delay: Math.random() * 3 });
      }
    }
  }

  return (
    <svg className="absolute inset-0 w-full h-full opacity-[0.05] pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
      {connections.map((c) => (
        <motion.line key={c.id} x1={`${c.x1}%`} y1={`${c.y1}%`} x2={`${c.x2}%`} y2={`${c.y2}%`}
          stroke="#22d3ee" strokeWidth="0.15"
          animate={{ opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 3, repeat: Infinity, delay: c.delay }}
        />
      ))}
      {nodes.map((n) => (
        <motion.circle key={n.id} cx={`${n.cx}%`} cy={`${n.cy}%`} r={n.r} fill="#06b6d4"
          animate={{ opacity: [0.3, 1, 0.3], r: [n.r, n.r * 1.4, n.r] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: n.delay }}
        />
      ))}
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   AI VITALS OVERLAY
   ═══════════════════════════════════════════════════════════════════════════════ */
function AIVitalsOverlay() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <svg className="absolute w-full h-full opacity-[0.04]" viewBox="0 0 1400 900">
        <motion.path
          d="M0,450 L250,450 L280,350 L310,550 L340,450 L700,450 L730,400 L760,500 L790,450 L1400,450"
          stroke="url(#ecgGrad2)" strokeWidth="2" fill="none"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ pathLength: { duration: 3, ease: "easeInOut", repeat: Infinity } }}
        />
        <defs>
          <linearGradient id="ecgGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute top-8 left-8 space-y-2.5">
        {[
          { icon: HeartPulse, label: "SYSTEM · READY", color: "text-cyan-400/60", d: 2 },
          { icon: Brain, label: "AI ENGINE · ONLINE", color: "text-violet-400/60", d: 2.2 },
          { icon: Cpu, label: "ENCRYPTION · AES-256", color: "text-emerald-400/60", d: 1.6 },
        ].map((v, i) => (
          <motion.div key={i}
            animate={{ opacity: [0.25, 0.7, 0.25] }}
            transition={{ duration: v.d, repeat: Infinity, delay: i * 0.3 }}
            className={`flex items-center gap-2 ${v.color} text-[9px] font-mono tracking-[0.18em]`}
          >
            <v.icon size={10} /><span>{v.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   PASSWORD STRENGTH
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
            />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1">
        {checks.map((c, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
            className={`flex items-center gap-1.5 text-[9.5px] font-medium transition-colors duration-300 ${c.test(password) ? "text-emerald-500" : "text-gray-400"}`}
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
   3D TILT HOOK
   ═══════════════════════════════════════════════════════════════════════════════ */
function useTilt(ref, intensity = 4) {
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
   PREMIUM INPUT COMPONENT
   ═══════════════════════════════════════════════════════════════════════════════ */
function PremiumInput({ icon: Icon, label, error, type = "text", placeholder, value, onChange, focusedField, fieldName, onFocus, onBlur, activeColor }) {
  return (
    <div>
      <label className="flex items-center gap-2 text-[11px] font-semibold text-gray-600 mb-2 tracking-wider uppercase">
        <Icon size={12} className={focusedField === fieldName ? "text-cyan-500" : "text-gray-400"} />
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        onFocus={() => onFocus(fieldName)}
        onBlur={() => onBlur(null)}
        placeholder={placeholder}
        style={
          error ? { borderColor: "rgba(239,68,68,0.6)" }
          : focusedField === fieldName ? { borderColor: activeColor, boxShadow: `0 0 0 1px ${activeColor}40, 0 0 24px ${activeColor}35` }
          : {}
        }
        className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 text-sm placeholder-gray-400 focus:outline-none hover:border-gray-300 transition-all duration-500"
      />
      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity: 0, y: -4, height: 0 }} animate={{ opacity: 1, y: 0, height: "auto" }} exit={{ opacity: 0, y: -4, height: 0 }}
            className="flex items-center gap-1.5 text-red-400 text-[10px] mt-1.5 font-medium"
          >
            <AlertCircle size={10} />{error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   STEP INDICATOR
   ═══════════════════════════════════════════════════════════════════════════════ */
function StepIndicator({ currentStep, totalSteps, labels, activeColor }) {
  return (
    <div className="flex items-center gap-2 mb-8">
      {Array.from({ length: totalSteps }, (_, i) => {
        const stepNum = i + 1;
        const isActive = stepNum === currentStep;
        const isCompleted = stepNum < currentStep;
        return (
          <div key={i} className="flex items-center gap-2 flex-1">
            <div className="flex items-center gap-2.5 flex-1">
              <motion.div
                animate={{
                  scale: isActive ? 1 : 0.9,
                  borderColor: isCompleted ? "#10b981" : isActive ? activeColor : "rgba(0,0,0,0.08)",
                  backgroundColor: isCompleted ? "rgba(16,185,129,0.15)" : isActive ? `${activeColor}15` : "transparent",
                }}
                className="h-8 w-8 rounded-lg border-2 flex items-center justify-center shrink-0 transition-all"
              >
                {isCompleted ? (
                  <Check size={14} className="text-emerald-400" strokeWidth={3} />
                ) : (
                  <span className={`text-[11px] font-bold font-mono ${isActive ? "text-gray-900" : "text-gray-400"}`}>
                    {stepNum}
                  </span>
                )}
              </motion.div>
              <span className={`text-[10px] font-semibold tracking-wider uppercase hidden sm:block ${
                isActive ? "text-gray-900" : isCompleted ? "text-emerald-500/70" : "text-gray-400"
              }`}>
                {labels[i]}
              </span>
            </div>
            {i < totalSteps - 1 && (
              <div className="h-[1.5px] flex-1 rounded-full overflow-hidden bg-gray-200 mx-1">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: isCompleted ? "#10b981" : activeColor }}
                  animate={{ width: isCompleted ? "100%" : "0%" }}
                  transition={{ duration: 0.5, ease }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   ROLE DATA
   ═══════════════════════════════════════════════════════════════════════════════ */
const roleData = [
  {
    id: "patient",
    icon: HeartPulse,
    label: "Patient",
    tagline: "Your Health, Intelligently Managed",
    gradient: "from-teal-500 to-cyan-500",
    borderColor: "#14b8a6",
    glow: "rgba(6,182,212,0.35)",
    features: [
      "AI symptom triage & diagnostics",
      "Intelligent health timeline",
      "Report & scan analysis",
      "Medication reminders",
      "Verified physician network",
    ],
    metric: "50K+",
    metricLabel: "patients trust us",
  },
  {
    id: "doctor",
    icon: Stethoscope,
    label: "Doctor",
    tagline: "Augment Your Clinical Intelligence",
    gradient: "from-blue-500 to-indigo-500",
    borderColor: "#3b82f6",
    glow: "rgba(59,91,255,0.35)",
    features: [
      "AI clinical summaries",
      "Drug interaction screening",
      "E-prescribing tools",
      "Patient management",
      "Advanced analytics",
    ],
    metric: "2,048",
    metricLabel: "physicians onboard",
  },
  {
    id: "admin",
    icon: Shield,
    label: "Admin",
    tagline: "Enterprise Healthcare Command",
    gradient: "from-violet-500 to-purple-500",
    borderColor: "#8b5cf6",
    glow: "rgba(124,58,237,0.35)",
    features: [
      "Organization dashboard",
      "Doctor credentialing",
      "Audit trail & compliance",
      "System-wide analytics",
      "Knowledge base management",
    ],
    metric: "100%",
    metricLabel: "HIPAA compliant",
  },
];

/* ═══════════════════════════════════════════════════════════════════════════════
   🚀 MAIN SIGNUP COMPONENT
   ═══════════════════════════════════════════════════════════════════════════════ */
export default function Signup() {
  const navigate = useNavigate();
  const cardRef = useRef(null);

  const [step, setStep] = useState(1);
  const [role, setRole] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [license, setLicense] = useState("");
  const [organization, setOrganization] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [direction, setDirection] = useState(1); // 1=forward, -1=back

  const { rotateX, rotateY } = useTilt(cardRef, 3);
  const activeRole = roleData.find((r) => r.id === role) || roleData[0];

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    setMousePos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  }, []);

  /* ─── Validation ─── */
  const validateStep2 = () => {
    const errs = {};
    if (!firstName.trim()) errs.firstName = "Required";
    if (!lastName.trim()) errs.lastName = "Required";
    if (!email) errs.email = "Required";
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = "Invalid email";
    if (role === "doctor") {
      if (!specialization.trim()) errs.specialization = "Required";
      if (!license.trim()) errs.license = "Required";
    }
    if (role === "admin" && !organization.trim()) errs.organization = "Required";
    return errs;
  };

  const validateStep3 = () => {
    const errs = {};
    if (!password) errs.password = "Required";
    else if (password.length < 8) errs.password = "Min 8 characters";
    if (!confirmPassword) errs.confirmPassword = "Required";
    else if (password !== confirmPassword) errs.confirmPassword = "Passwords don't match";
    if (!acceptTerms) errs.terms = "You must accept the terms";
    return errs;
  };

  const nextStep = () => {
    if (step === 1 && !role) return;
    if (step === 2) {
      const errs = validateStep2();
      if (Object.keys(errs).length) { setErrors(errs); return; }
    }
    setErrors({});
    setDirection(1);
    setStep((s) => Math.min(s + 1, 3));
  };

  const prevStep = () => {
    setErrors({});
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 1));
  };

  const handleSubmit = () => {
    const errs = validateStep3();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/login");
    }, 2500);
  };

  /* ─── Step transition variants ─── */
  const stepVariants = {
    enter: (dir) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden flex items-center justify-center p-4 lg:p-8">

      {/* ═══════════════════ BACKGROUND LAYERS ═══════════════════ */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div className="absolute -top-[25%] -left-[15%] w-[700px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)", filter: "blur(90px)" }}
          animate={{ x: [0, 70, 0], y: [0, -50, 0], scale: [1, 1.25, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div className="absolute -bottom-[25%] -right-[15%] w-[700px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(124,58,237,0.10) 0%, transparent 70%)", filter: "blur(90px)" }}
          animate={{ x: [0, -60, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(59,91,255,0.08) 0%, transparent 70%)", filter: "blur(70px)" }}
          animate={{ scale: [1, 1.35, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <NeuralNetworkBg />

      <div className="absolute inset-0 z-0 opacity-30"
        style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.025) 1px, transparent 0)", backgroundSize: "28px 28px" }}
      />

      <FloatingParticles count={35} />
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
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute -inset-3 bg-gradient-to-br from-teal-500/30 to-cyan-500/30 rounded-2xl blur-xl" />
              <img src={logo} alt="MediMind AI" className="relative h-14 w-14" />
            </div>
            <div>
              <h1 className="text-2xl font-display-modern font-black text-gray-900 tracking-tight">MediMind AI</h1>
              <div className="flex items-center gap-2">
                <motion.div className="h-1.5 w-1.5 rounded-full bg-emerald-400" animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }} transition={{ duration: 2, repeat: Infinity }} />
                <p className="text-[9px] font-mono text-cyan-400/70 tracking-[0.25em] uppercase">Registration Gateway · Secure</p>
              </div>
            </div>
          </div>

          {/* Headline */}
          <div className="space-y-5">
            <h2 className="text-5xl xl:text-[3.4rem] font-display font-black text-gray-900 leading-[1.05] tracking-tight">
              Join the future of{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-300 to-blue-400">
                AI healthcare
              </span>
            </h2>
            <p className="text-base text-gray-600 leading-relaxed max-w-md">
              Create your account in 60 seconds. Start your AI-powered health journey with the most advanced clinical intelligence platform.
            </p>
          </div>

          {/* Dynamic role preview */}
          <AnimatePresence mode="wait">
            <motion.div
              key={role || "default"}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease }}
              className="space-y-4"
            >
              {role ? (
                <>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${activeRole.gradient} flex items-center justify-center`}>
                      <activeRole.icon size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="text-gray-900 font-bold text-sm">{activeRole.label} Account</p>
                      <p className="text-[10px] font-mono text-slate-500 tracking-wider">{activeRole.tagline}</p>
                    </div>
                  </div>
                  {activeRole.features.map((f, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06, duration: 0.4, ease }}
                      className="flex items-center gap-3 text-sm"
                    >
                      <div className="h-5 w-5 rounded-md bg-emerald-500/15 flex items-center justify-center shrink-0">
                        <Check size={11} className="text-emerald-400" strokeWidth={3} />
                      </div>
                      <span className="text-gray-700">{f}</span>
                    </motion.div>
                  ))}
                  <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-200">
                    <span className="text-2xl font-display-modern font-black text-gray-900">{activeRole.metric}</span>
                    <span className="text-xs text-slate-500">{activeRole.metricLabel}</span>
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  {[
                    { icon: Fingerprint, text: "Biometric-grade security", gradient: "from-teal-500 to-cyan-500" },
                    { icon: Zap, text: "Setup in under 60 seconds", gradient: "from-blue-500 to-indigo-500" },
                    { icon: ShieldCheck, text: "HIPAA & SOC 2 certified", gradient: "from-violet-500 to-purple-500" },
                  ].map((f, i) => (
                    <div key={i} className="flex items-center gap-3.5 p-3 rounded-xl bg-gray-50 border border-gray-200">
                      <div className={`h-9 w-9 rounded-lg bg-gradient-to-br ${f.gradient} flex items-center justify-center shrink-0`}>
                        <f.icon size={16} className="text-white" strokeWidth={2.5} />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{f.text}</span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Trust */}
          <div className="flex items-center gap-6 pt-5 border-t border-gray-200">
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
          </div>
        </motion.div>

        {/* ═══════ RIGHT PANEL — FORM CARD ═══════ */}
        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.3 }}
          onMouseMove={handleMouseMove}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative w-full max-w-[520px] mx-auto lg:mx-0"
        >
          {/* Ambient glow */}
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
              <div className="pointer-events-none absolute inset-0 z-0 rounded-[calc(2rem-1.5px)] transition-opacity duration-700"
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
                  <Sparkles size={12} strokeWidth={3} />
                  CREATE YOUR ACCOUNT
                </div>
              </motion.div>

              {/* Header */}
              <div className="relative text-center mb-6 pt-5">
                <div className="lg:hidden flex justify-center mb-4">
                  <div className="relative">
                    <div className="absolute -inset-2 bg-gradient-to-br from-teal-500/25 to-cyan-500/25 rounded-2xl blur-lg" />
                    <img src={logo} alt="MediMind AI" className="relative h-11 w-11" />
                  </div>
                </div>
                <h2 className="text-2xl lg:text-3xl font-display-modern font-black text-gray-900 tracking-tight">
                  {step === 1 ? "Choose Your Role" : step === 2 ? "Your Information" : "Secure Your Account"}
                </h2>
                <p className="text-slate-500 text-sm mt-1">
                  {step === 1 ? "Select how you'll use MediMind AI" : step === 2 ? "Tell us a bit about yourself" : "Create your secure credentials"}
                </p>
              </div>

              {/* Step Indicator */}
              <StepIndicator
                currentStep={step}
                totalSteps={3}
                labels={["Role", "Details", "Security"]}
                activeColor={activeRole.borderColor}
              />

              {/* ═══ STEP CONTENT ═══ */}
              <div className="relative z-10 overflow-hidden">
                <AnimatePresence mode="wait" custom={direction}>

                  {/* ─── STEP 1: Role Selection ─── */}
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      custom={direction}
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.4, ease }}
                      className="space-y-3"
                    >
                      {roleData.map((r, i) => {
                        const isSelected = role === r.id;
                        return (
                          <motion.button
                            key={r.id}
                            type="button"
                            onClick={() => setRole(r.id)}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08, duration: 0.5, ease }}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            className={`w-full text-left p-4 rounded-2xl border transition-all duration-500 group relative overflow-hidden ${
                              isSelected
                                ? "border-gray-300 bg-gray-50"
                                : "border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300"
                            }`}
                            style={isSelected ? { boxShadow: `0 0 30px ${r.glow}` } : {}}
                          >
                            {/* Selected indicator glow */}
                            {isSelected && (
                              <motion.div
                                layoutId="roleGlow"
                                className="absolute inset-0 rounded-2xl pointer-events-none"
                                style={{ background: `linear-gradient(135deg, ${r.borderColor}10, transparent 60%)` }}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                              />
                            )}

                            <div className="relative flex items-center gap-4">
                              <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${r.gradient} flex items-center justify-center shrink-0 ${
                                isSelected ? "shadow-lg" : "opacity-70 group-hover:opacity-100"
                              } transition-all duration-500`}
                                style={isSelected ? { boxShadow: `0 4px 20px ${r.glow}` } : {}}
                              >
                                <r.icon size={22} className="text-white" strokeWidth={2.5} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <p className={`font-bold text-sm ${isSelected ? "text-gray-900" : "text-gray-500 group-hover:text-gray-700"} transition-colors`}>
                                    {r.label}
                                  </p>
                                  {isSelected && (
                                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="h-4 w-4 rounded-full bg-emerald-500 flex items-center justify-center">
                                      <Check size={10} className="text-white" strokeWidth={3.5} />
                                    </motion.div>
                                  )}
                                </div>
                                <p className={`text-[11px] ${isSelected ? "text-gray-500" : "text-gray-500"} transition-colors mt-0.5`}>
                                  {r.tagline}
                                </p>
                              </div>
                              <div className={`text-right ${isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-60"} transition-opacity`}>
                                <p className="text-lg font-display-modern font-black text-gray-900">{r.metric}</p>
                                <p className="text-[8px] font-mono text-slate-500 tracking-wider">{r.metricLabel}</p>
                              </div>
                            </div>
                          </motion.button>
                        );
                      })}

                      {/* Continue button */}
                      <motion.button
                        type="button"
                        onClick={nextStep}
                        disabled={!role}
                        whileHover={{ scale: role ? 1.01 : 1 }}
                        whileTap={{ scale: role ? 0.98 : 1 }}
                        className="w-full mt-4 py-3.5 rounded-xl text-white font-bold text-sm overflow-hidden disabled:opacity-30 disabled:cursor-not-allowed relative group"
                        style={{
                          background: role ? `linear-gradient(135deg, ${activeRole.borderColor}, ${activeRole.borderColor}cc)` : "rgba(255,255,255,0.05)",
                          boxShadow: role ? `0 8px 32px -8px ${activeRole.glow}` : "none",
                        }}
                      >
                        {role && (
                          <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                            animate={{ x: ["-100%", "200%"] }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                          />
                        )}
                        <span className="relative flex items-center justify-center gap-2">
                          Continue
                          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </span>
                      </motion.button>
                    </motion.div>
                  )}

                  {/* ─── STEP 2: Personal Information ─── */}
                  {step === 2 && (
                    <motion.div
                      key="step2"
                      custom={direction}
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.4, ease }}
                      className="space-y-4"
                    >
                      {/* Name row */}
                      <div className="grid grid-cols-2 gap-3">
                        <PremiumInput icon={User} label="First Name" error={errors.firstName} placeholder="John"
                          value={firstName} onChange={(e) => { setFirstName(e.target.value); setErrors((p) => ({ ...p, firstName: null })); }}
                          focusedField={focusedField} fieldName="firstName" onFocus={setFocusedField} onBlur={setFocusedField}
                          activeColor={activeRole.borderColor}
                        />
                        <PremiumInput icon={User} label="Last Name" error={errors.lastName} placeholder="Doe"
                          value={lastName} onChange={(e) => { setLastName(e.target.value); setErrors((p) => ({ ...p, lastName: null })); }}
                          focusedField={focusedField} fieldName="lastName" onFocus={setFocusedField} onBlur={setFocusedField}
                          activeColor={activeRole.borderColor}
                        />
                      </div>

                      <PremiumInput icon={Mail} label="Email Address" error={errors.email} type="email" placeholder="name@example.com"
                        value={email} onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: null })); }}
                        focusedField={focusedField} fieldName="email" onFocus={setFocusedField} onBlur={setFocusedField}
                        activeColor={activeRole.borderColor}
                      />

                      <PremiumInput icon={Phone} label="Phone (Optional)" placeholder="+1 (555) 000-0000"
                        value={phone} onChange={(e) => setPhone(e.target.value)}
                        focusedField={focusedField} fieldName="phone" onFocus={setFocusedField} onBlur={setFocusedField}
                        activeColor={activeRole.borderColor}
                      />

                      {/* Doctor-specific fields */}
                      {role === "doctor" && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="space-y-4">
                          <PremiumInput icon={GraduationCap} label="Specialization" error={errors.specialization} placeholder="e.g., Cardiology"
                            value={specialization} onChange={(e) => { setSpecialization(e.target.value); setErrors((p) => ({ ...p, specialization: null })); }}
                            focusedField={focusedField} fieldName="specialization" onFocus={setFocusedField} onBlur={setFocusedField}
                            activeColor={activeRole.borderColor}
                          />
                          <PremiumInput icon={Briefcase} label="Medical License #" error={errors.license} placeholder="License number"
                            value={license} onChange={(e) => { setLicense(e.target.value); setErrors((p) => ({ ...p, license: null })); }}
                            focusedField={focusedField} fieldName="license" onFocus={setFocusedField} onBlur={setFocusedField}
                            activeColor={activeRole.borderColor}
                          />
                        </motion.div>
                      )}

                      {/* Admin-specific fields */}
                      {role === "admin" && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
                          <PremiumInput icon={Building2} label="Organization" error={errors.organization} placeholder="Hospital / Clinic name"
                            value={organization} onChange={(e) => { setOrganization(e.target.value); setErrors((p) => ({ ...p, organization: null })); }}
                            focusedField={focusedField} fieldName="organization" onFocus={setFocusedField} onBlur={setFocusedField}
                            activeColor={activeRole.borderColor}
                          />
                        </motion.div>
                      )}

                      {/* Navigation */}
                      <div className="flex gap-3 pt-2">
                        <button type="button" onClick={prevStep}
                          className="px-5 py-3.5 rounded-xl border border-gray-200 text-gray-500 text-sm font-semibold hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center gap-2"
                        >
                          <ArrowLeft size={15} />Back
                        </button>
                        <motion.button type="button" onClick={nextStep}
                          whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                          className="flex-1 py-3.5 rounded-xl text-white font-bold text-sm overflow-hidden relative group"
                          style={{
                            background: `linear-gradient(135deg, ${activeRole.borderColor}, ${activeRole.borderColor}cc)`,
                            boxShadow: `0 8px 32px -8px ${activeRole.glow}`,
                          }}
                        >
                          <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                            animate={{ x: ["-100%", "200%"] }} transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                          />
                          <span className="relative flex items-center justify-center gap-2">
                            Continue <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                          </span>
                        </motion.button>
                      </div>
                    </motion.div>
                  )}

                  {/* ─── STEP 3: Credentials ─── */}
                  {step === 3 && (
                    <motion.div
                      key="step3"
                      custom={direction}
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.4, ease }}
                      className="space-y-4"
                    >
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
                            placeholder="Create a strong password"
                            style={
                              errors.password ? { borderColor: "rgba(239,68,68,0.6)" }
                              : focusedField === "password" ? { borderColor: activeRole.borderColor, boxShadow: `0 0 0 1px ${activeRole.borderColor}40, 0 0 24px ${activeRole.glow}` }
                              : {}
                            }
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
                            ><AlertCircle size={10} />{errors.password}</motion.p>
                          )}
                        </AnimatePresence>
                        {password && !errors.password && <PasswordStrength password={password} />}
                      </div>

                      {/* Confirm Password */}
                      <div>
                        <label className="flex items-center gap-2 text-[11px] font-semibold text-gray-600 mb-2 tracking-wider uppercase">
                          <Lock size={12} className={focusedField === "confirmPassword" ? "text-cyan-500" : "text-gray-400"} />
                          Confirm Password
                        </label>
                        <div className="relative">
                          <input
                            type={showConfirm ? "text" : "password"}
                            value={confirmPassword}
                            onChange={(e) => { setConfirmPassword(e.target.value); setErrors((p) => ({ ...p, confirmPassword: null })); }}
                            onFocus={() => setFocusedField("confirmPassword")}
                            onBlur={() => setFocusedField(null)}
                            placeholder="Confirm your password"
                            style={
                              errors.confirmPassword ? { borderColor: "rgba(239,68,68,0.6)" }
                              : focusedField === "confirmPassword" ? { borderColor: activeRole.borderColor, boxShadow: `0 0 0 1px ${activeRole.borderColor}40, 0 0 24px ${activeRole.glow}` }
                              : {}
                            }
                            className="w-full px-4 py-3.5 pr-12 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 text-sm placeholder-gray-400 focus:outline-none hover:border-gray-300 transition-all duration-500"
                          />
                          <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-0.5"
                          >
                            {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                          </button>
                          {confirmPassword && password === confirmPassword && (
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute right-10 top-1/2 -translate-y-1/2">
                              <CheckCircle2 size={15} className="text-emerald-400" />
                            </motion.div>
                          )}
                        </div>
                        <AnimatePresence>
                          {errors.confirmPassword && (
                            <motion.p initial={{ opacity: 0, y: -4, height: 0 }} animate={{ opacity: 1, y: 0, height: "auto" }} exit={{ opacity: 0, y: -4, height: 0 }}
                              className="flex items-center gap-1.5 text-red-400 text-[10px] mt-1.5 font-medium"
                            ><AlertCircle size={10} />{errors.confirmPassword}</motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Terms */}
                      <div className="pt-1">
                        <label className="flex items-start gap-3 cursor-pointer group select-none">
                          <div
                            onClick={() => { setAcceptTerms(!acceptTerms); setErrors((p) => ({ ...p, terms: null })); }}
                            className={`h-4 w-4 rounded mt-0.5 flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                              acceptTerms ? "bg-teal-500 border-teal-500" : "border-2 border-gray-300 hover:border-gray-400"
                            }`}
                          >
                            {acceptTerms && <Check size={9} className="text-white" strokeWidth={3.5} />}
                          </div>
                          <span className="text-[11px] text-gray-500 leading-relaxed group-hover:text-gray-700 transition-colors">
                            I agree to the{" "}
                            <button type="button" className="text-teal-600 hover:text-teal-500 font-semibold">Terms of Service</button>
                            {" "}and{" "}
                            <button type="button" className="text-teal-600 hover:text-teal-500 font-semibold">Privacy Policy</button>.
                            MediMind AI processes health data in compliance with HIPAA regulations.
                          </span>
                        </label>
                        {errors.terms && (
                          <p className="flex items-center gap-1.5 text-red-400 text-[10px] mt-1.5 font-medium ml-7">
                            <AlertCircle size={10} />{errors.terms}
                          </p>
                        )}
                      </div>

                      {/* Divider */}
                      <div className="relative py-2">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
                        <div className="relative flex justify-center">
                          <span className="bg-white px-4 text-[9px] text-gray-400 font-mono tracking-[0.25em] uppercase">Or sign up with</span>
                        </div>
                      </div>

                      {/* Social */}
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { icon: Globe, label: "Google", hc: "rgba(239,68,68,0.12)" },
                          { icon: Apple, label: "Apple", hc: "rgba(148,163,184,0.12)" },
                          { icon: GitFork, label: "GitHub", hc: "rgba(139,92,246,0.12)" },
                        ].map((s, i) => (
                          <motion.button key={i} type="button"
                            whileHover={{ scale: 1.04, boxShadow: `0 0 18px ${s.hc}` }}
                            whileTap={{ scale: 0.96 }}
                            className="p-3 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100 hover:border-gray-300 transition-all duration-500 group"
                          >
                            <s.icon size={17} className="mx-auto text-gray-400 group-hover:text-gray-700 transition-colors duration-300" />
                          </motion.button>
                        ))}
                      </div>

                      {/* Navigation */}
                      <div className="flex gap-3 pt-1">
                        <button type="button" onClick={prevStep}
                          className="px-5 py-3.5 rounded-xl border border-gray-200 text-gray-500 text-sm font-semibold hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center gap-2"
                        >
                          <ArrowLeft size={15} />Back
                        </button>
                        <motion.button type="button" onClick={handleSubmit} disabled={loading}
                          whileHover={{ scale: loading ? 1 : 1.01 }} whileTap={{ scale: loading ? 1 : 0.98 }}
                          className="flex-1 py-3.5 rounded-xl text-white font-bold text-sm overflow-hidden relative group disabled:opacity-50 disabled:cursor-not-allowed"
                          style={{
                            background: `linear-gradient(135deg, ${activeRole.borderColor}, ${activeRole.borderColor}cc)`,
                            boxShadow: `0 8px 32px -8px ${activeRole.glow}`,
                          }}
                        >
                          <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                            animate={{ x: ["-100%", "200%"] }} transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                          />
                          <span className="relative flex items-center justify-center gap-2.5">
                            {loading ? (
                              <>
                                <Loader2 size={16} className="animate-spin" />
                                <span className="font-mono text-[11px] tracking-[0.2em]">CREATING ACCOUNT</span>
                                <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.8, repeat: Infinity }}>...</motion.span>
                              </>
                            ) : (
                              <>Create Account <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></>
                            )}
                          </span>
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Sign In link */}
              <p className="text-center mt-7 text-sm text-gray-500">
                Already have an account?{" "}
                <button onClick={() => navigate("/login")} className="font-bold text-teal-600 hover:text-teal-500 transition-colors">
                  Sign in
                </button>
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ═══════════════════ FIXED DECORATIVE ═══════════════════ */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2, duration: 0.8, ease }}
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

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 1 }}
        className="fixed bottom-5 right-5 hidden xl:flex items-center gap-2.5 px-4 py-2 bg-white backdrop-blur-2xl border border-gray-200 rounded-full shadow-lg"
      >
        <motion.div className="h-1.5 w-1.5 rounded-full bg-emerald-400" animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2, repeat: Infinity }} />
        <span className="text-[9px] font-mono text-slate-500 tracking-[0.15em]">AI ACTIVE · ENCRYPTED</span>
      </motion.div>
    </div>
  );
}
