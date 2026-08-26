import { Camera, Mail, Phone, Building2, Award, GraduationCap } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import { currentDoctor } from "../../lib/mockData";

const fields = [
  { label: "Full Name", value: currentDoctor.name, icon: GraduationCap },
  { label: "Email", value: "anjali.verma@hospital.com", icon: Mail },
  { label: "Phone", value: "+91 90000 12345", icon: Phone },
  { label: "Hospital / Clinic", value: currentDoctor.hospital, icon: Building2 },
  { label: "Medical License", value: currentDoctor.license, icon: Award },
];

export default function DoctorProfile() {
  return (
    <div>
      <SectionHeader eyebrow="Your account" title="Profile" description="Your public profile as seen by patients booking appointments." />

      <div className="grid lg:grid-cols-3 gap-5">
        <div className="card-shell p-6 flex flex-col items-center text-center">
          <div className="relative">
            <div className="h-24 w-24 rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white text-2xl font-display font-semibold">AV</div>
            <button className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 shadow"><Camera size={14} /></button>
          </div>
          <h3 className="font-display font-semibold text-lg mt-4">{currentDoctor.name}</h3>
          <p className="text-sm text-slate-400">{currentDoctor.specialization}</p>
          <div className="grid grid-cols-2 gap-3 w-full mt-6">
            <div className="bg-indigo-50 rounded-xl py-3">
              <p className="font-display font-semibold text-indigo-700">{currentDoctor.rating}★</p>
              <p className="text-[11px] text-indigo-600">Rating</p>
            </div>
            <div className="bg-slate-50 rounded-xl py-3">
              <p className="font-display font-semibold text-ink">{currentDoctor.patients}</p>
              <p className="text-[11px] text-slate-500">Patients</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 card-shell p-6">
          <h3 className="font-display font-semibold text-ink mb-5">Professional Details</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {fields.map(f => (
              <div key={f.label}>
                <label className="text-xs font-semibold text-slate-500">{f.label.toUpperCase()}</label>
                <div className="mt-1.5 flex items-center gap-2 border border-slate-200 rounded-xl px-3.5 py-3">
                  <f.icon size={15} className="text-slate-400" />
                  <input defaultValue={f.value} className="w-full outline-none text-sm bg-transparent" />
                </div>
              </div>
            ))}
          </div>
          <button className="mt-6 bg-gradient-to-r from-indigo-500 to-blue-700 text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-lg shadow-indigo-600/25">Save Changes</button>
        </div>
      </div>
    </div>
  );
}
