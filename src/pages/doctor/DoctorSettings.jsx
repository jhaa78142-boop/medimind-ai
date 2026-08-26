import { Bell, Moon, Calendar, Lock, Video, Trash2 } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import { Toggle, SettingsRow } from "../../components/Settings";
import { useTheme } from "../../lib/ThemeContext";

export default function DoctorSettings() {
  const { dark, toggleDark } = useTheme();
  return (
    <div>
      <SectionHeader eyebrow="Preferences" title="Settings" description="Manage availability, notifications and consultation preferences." />

      <div className="grid lg:grid-cols-2 gap-5">
        <div className="card-shell p-6 divide-y divide-slate-100">
          <h3 className="font-display font-semibold text-ink pb-2">Availability</h3>
          <SettingsRow icon={Calendar} title="Accept new patients" description="Show your profile in patient search results" right={<Toggle defaultOn />} />
          <SettingsRow icon={Video} title="Video consultations" description="Enable Jitsi-based video appointments" right={<Toggle defaultOn />} />
        </div>

        <div className="card-shell p-6 divide-y divide-slate-100">
          <h3 className="font-display font-semibold text-ink pb-2">Notifications</h3>
          <SettingsRow icon={Bell} title="New appointment alerts" right={<Toggle defaultOn />} />
          <SettingsRow icon={Bell} title="AI summary ready alerts" right={<Toggle defaultOn />} />
        </div>

        <div className="card-shell p-6 divide-y divide-slate-100">
          <h3 className="font-display font-semibold text-ink pb-2">Privacy</h3>
          <SettingsRow icon={Lock} title="Two-factor authentication" description="Extra layer of security for prescription signing" right={<Toggle defaultOn />} />
        </div>

        <div className="card-shell p-6 divide-y divide-slate-100">
          <h3 className="font-display font-semibold text-ink pb-2">Appearance</h3>
          <SettingsRow icon={Moon} title="Dark mode" right={<Toggle on={dark} onChange={toggleDark} />} />
        </div>
      </div>
    </div>
  );
}
