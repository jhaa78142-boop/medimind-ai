import { Camera, Mail, Phone, Droplet, Cake, Users } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import { currentPatient } from "../../lib/mockData";

const fields = [
  { label: "Full Name", value: currentPatient.name, icon: Users },
  { label: "Email", value: "rahul.sharma@example.com", icon: Mail },
  { label: "Phone", value: "+91 98765 43210", icon: Phone },
  { label: "Age", value: `${currentPatient.age} years`, icon: Cake },
  { label: "Blood Group", value: currentPatient.bloodGroup, icon: Droplet },
];

export default function PatientProfile() {
  return (
    <div>
      <SectionHeader eyebrow="Your account" title="Profile" description="Keep your details current so doctors and AI recommendations stay accurate." />

      <div className="grid lg:grid-cols-3 gap-5">
        <div className="card-shell p-6 flex flex-col items-center text-center">
          <div className="relative">
            <div className="h-24 w-24 rounded-full bg-gradient-to-br from-teal-400 to-cyan-600 flex items-center justify-center text-white text-2xl font-display font-semibold">
              RS
            </div>
            <button className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 shadow">
              <Camera size={14} />
            </button>
          </div>
          <h3 className="font-display font-semibold text-lg mt-4">{currentPatient.name}</h3>
          <p className="text-sm text-slate-400">Patient ID · MM-PT-48213</p>
          <div className="grid grid-cols-2 gap-3 w-full mt-6">
            <div className="bg-teal-50 rounded-xl py-3">
              <p className="font-display font-semibold text-teal-700">{currentPatient.healthScore}</p>
              <p className="text-[11px] text-teal-600">Health Score</p>
            </div>
            <div className="bg-slate-50 rounded-xl py-3">
              <p className="font-display font-semibold text-ink">14</p>
              <p className="text-[11px] text-slate-500">Reports stored</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 card-shell p-6">
          <h3 className="font-display font-semibold text-ink mb-5">Personal Details</h3>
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
          <button className="mt-6 bg-gradient-to-r from-teal-500 to-cyan-600 text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-lg shadow-teal-600/25">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
