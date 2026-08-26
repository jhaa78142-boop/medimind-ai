import { Bell, Moon, Globe, Lock, Smartphone, Trash2, Users } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import { Toggle, SettingsRow } from "../../components/Settings";
import { useTheme } from "../../lib/ThemeContext";

export default function PatientSettings() {
  const { dark, toggleDark } = useTheme();
  return (
    <div>
      <SectionHeader eyebrow="Preferences" title="Settings" description="Control notifications, privacy and account preferences." />

      <div className="grid lg:grid-cols-2 gap-5">
        <div className="card-shell p-6 divide-y divide-slate-100">
          <h3 className="font-display font-semibold text-ink pb-2">Notifications</h3>
          <SettingsRow icon={Bell} title="Push notifications" description="Reminders, report-ready alerts, appointment updates" right={<Toggle defaultOn />} />
          <SettingsRow icon={Smartphone} title="SMS alerts" description="Emergency SOS and appointment confirmations" right={<Toggle defaultOn />} />
          <SettingsRow icon={Bell} title="Monthly health summary email" description="Auto-generated summary sent on the 1st of each month" right={<Toggle defaultOn />} />
        </div>

        <div className="card-shell p-6 divide-y divide-slate-100">
          <h3 className="font-display font-semibold text-ink pb-2">Privacy & Data</h3>
          <SettingsRow icon={Lock} title="Share records with family" description="Let linked family members view your health timeline" right={<Toggle />} />
          <SettingsRow icon={Users} title="Allow AI to use anonymised data" description="Helps improve MediMind AI's medical accuracy" right={<Toggle defaultOn />} />
          <SettingsRow icon={Globe} title="Language" right={
            <select className="border border-slate-200 rounded-lg px-3 py-1.5 text-sm outline-none bg-white">
              <option>English</option><option>हिन्दी</option><option>मराठी</option>
            </select>
          } />
        </div>

        <div className="card-shell p-6 divide-y divide-slate-100">
          <h3 className="font-display font-semibold text-ink pb-2">Appearance</h3>
          <SettingsRow icon={Moon} title="Dark mode" description="Reduce glare in low-light environments" right={<Toggle on={dark} onChange={toggleDark} />} />
        </div>

        <div className="card-shell p-6">
          <h3 className="font-display font-semibold text-rose-600 mb-1">Danger Zone</h3>
          <p className="text-xs text-slate-400 mb-4">These actions are permanent and cannot be undone.</p>
          <button className="flex items-center gap-2 text-sm font-semibold text-rose-600 border border-rose-200 px-4 py-2.5 rounded-xl hover:bg-rose-50">
            <Trash2 size={15} /> Delete my account
          </button>
        </div>
      </div>
    </div>
  );
}
