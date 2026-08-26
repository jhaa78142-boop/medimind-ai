import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Stethoscope, ArrowLeft, AlertTriangle } from "lucide-react";
import AuthShell from "./AuthShell";
import heroVideo from "../../assets/media/login-hero.mp4";
import { useToast } from "../../components/Toast";

export default function DoctorRegister() {
  const navigate = useNavigate();
  const { toast } = useToast();

  return (
    <AuthShell
      mediaType="video"
      mediaSrc={heroVideo}
      quote={"I registered, uploaded my reports, and had an AI-backed summary ready before my first appointment."}
      author={"Rahul Sharma, Patient"}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg"
      >
        <Link to="/signup" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-ink mb-5">
          <ArrowLeft size={15} /> Back
        </Link>

        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-full mb-4">
          <Stethoscope size={13} /> Doctor Registration
        </span>
        <h1 className="font-display text-3xl font-semibold text-ink">Register as Doctor</h1>
        <p className="text-slate-500 mt-1 mb-7">Submit your credentials for admin verification</p>

        <form onSubmit={(e) => { e.preventDefault(); toast("Submitted for admin verification — you'll be notified once approved", { tone: "info" }); navigate("/login"); }} className="card-shell p-7 space-y-4">
          <Field label="Full Name *" placeholder="Dr. Anjali Verma" required />
          <Field label="Hospital / Clinic" placeholder="City Medical Center" />
          <div>
            <label className="text-xs font-semibold tracking-wide text-slate-500">SPECIALIZATION *</label>
            <select required className="mt-1.5 w-full border border-slate-200 rounded-xl px-3.5 py-3 text-sm outline-none focus:border-indigo-500 bg-white">
              <option value="">Select Specialization *</option>
              <option>Cardiology</option>
              <option>Dermatology</option>
              <option>General Physician</option>
              <option>Orthopedics</option>
              <option>Pediatrics</option>
              <option>Neurology</option>
            </select>
          </div>
          <Field label="Medical License Number *" placeholder="MCI-2024-XXXXX" required />
          <Field label="Email Address *" placeholder="doctor@hospital.com" type="email" required />
          <div className="grid grid-cols-2 gap-4">
            <Field label="Password *" placeholder="Min 6 chars" type="password" required />
            <Field label="Confirm Password *" placeholder="Re-enter" type="password" required />
          </div>

          <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-100 text-amber-700 text-[12.5px] rounded-xl px-3.5 py-3">
            <AlertTriangle size={15} className="shrink-0 mt-0.5" />
            Your account requires admin verification before access is granted.
          </div>

          <button type="submit" className="w-full bg-gradient-to-r from-indigo-500 to-blue-700 text-white font-semibold text-sm py-3.5 rounded-xl shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/35 transition-shadow">
            Submit for Verification
          </button>
        </form>
      </motion.div>
    </AuthShell>
  );
}

function Field({ label, placeholder, type = "text", required }) {
  return (
    <div>
      <label className="text-xs font-semibold tracking-wide text-slate-500">{label}</label>
      <input
        required={required}
        type={type}
        placeholder={placeholder}
        className="mt-1.5 w-full border border-slate-200 rounded-xl px-3.5 py-3 text-sm outline-none focus:border-indigo-500 transition-colors"
      />
    </div>
  );
}
