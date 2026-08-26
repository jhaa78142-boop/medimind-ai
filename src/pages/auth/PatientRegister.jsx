import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, ArrowLeft, ShieldCheck } from "lucide-react";
import { useToast } from "../../components/Toast";

export default function PatientRegister() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const { toast } = useToast();

  return (
    <div className="min-h-screen bg-paper flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg"
      >
        <Link to="/signup" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-ink mb-5">
          <ArrowLeft size={15} /> Back
        </Link>

        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 bg-teal-50 border border-teal-100 px-3 py-1.5 rounded-full mb-4">
          <User size={13} /> Patient Registration
        </span>
        <h1 className="font-display text-3xl font-semibold text-ink">Create Your Account</h1>
        <p className="text-slate-500 mt-1 mb-7">Fill in your details to get started</p>

        <form onSubmit={(e) => { e.preventDefault(); toast("Account created — welcome to MediMind AI", { tone: "success" }); navigate("/patient"); }} className="card-shell p-7 space-y-4">
          <Field label="Full Name *" placeholder="Rahul Sharma" required />
          <div className="grid grid-cols-2 gap-4">
            <Field label="Age" placeholder="25" type="number" />
            <div>
              <label className="text-xs font-semibold tracking-wide text-slate-500">GENDER</label>
              <select className="mt-1.5 w-full border border-slate-200 rounded-xl px-3.5 py-3 text-sm outline-none focus:border-teal-500 bg-white">
                <option>Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <Field label="Phone Number" placeholder="+91 98765 43210" />
          <Field label="Email Address *" placeholder="you@example.com" type="email" required />
          <div className="grid grid-cols-2 gap-4">
            <Field label="Password *" placeholder="Min 6 chars" type={show ? "text" : "password"} required toggle onToggle={() => setShow(s => !s)} shown={show} />
            <Field label="Confirm Password *" placeholder="Re-enter" type={show ? "text" : "password"} required />
          </div>

          <button type="submit" className="w-full bg-gradient-to-r from-teal-500 to-blue-600 text-white font-semibold text-sm py-3.5 rounded-xl shadow-lg shadow-teal-600/25 hover:shadow-teal-600/35 transition-shadow">
            Create Patient Account
          </button>
          <p className="flex items-center justify-center gap-1.5 text-[12px] text-slate-400">
            <ShieldCheck size={13} /> Firebase will send a verification email after signup
          </p>
        </form>
      </motion.div>
    </div>
  );
}

function Field({ label, placeholder, type = "text", required, toggle, onToggle, shown }) {
  return (
    <div>
      <label className="text-xs font-semibold tracking-wide text-slate-500">{label}</label>
      <div className="mt-1.5 relative">
        <input
          required={required}
          type={type}
          placeholder={placeholder}
          className="w-full border border-slate-200 rounded-xl px-3.5 py-3 text-sm outline-none focus:border-teal-500 transition-colors"
        />
        {toggle && (
          <button type="button" onClick={onToggle} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400">
            {shown ? "Hide" : "Show"}
          </button>
        )}
      </div>
    </div>
  );
}
