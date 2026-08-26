import { Server, Mail, Bell, ShieldCheck, Database, Key, Moon } from "lucide-react";
import SectionHeader from "../../components/SectionHeader";
import { Toggle, SettingsRow } from "../../components/Settings";
import { useTheme } from "../../lib/ThemeContext";

export default function SystemSettings() {
  const { dark, toggleDark } = useTheme();
  return (
    <div>
      <SectionHeader eyebrow="Platform configuration" title="System Settings" description="Global toggles for authentication, notifications and integrations." />

      <div className="grid lg:grid-cols-2 gap-5">
        <div className="card-shell p-6 divide-y divide-slate-100">
          <h3 className="font-display font-semibold text-ink pb-2">Authentication</h3>
          <SettingsRow icon={ShieldCheck} title="Require doctor verification" description="New doctor accounts stay inactive until admin-approved" right={<Toggle defaultOn />} />
          <SettingsRow icon={Key} title="Enforce 2FA for admins" right={<Toggle defaultOn />} />
        </div>

        <div className="card-shell p-6 divide-y divide-slate-100">
          <h3 className="font-display font-semibold text-ink pb-2">Notifications</h3>
          <SettingsRow icon={Mail} title="SMTP email delivery" description="Gmail SMTP + Nodemailer" right={<Toggle defaultOn />} />
          <SettingsRow icon={Bell} title="Push notifications (FCM)" right={<Toggle defaultOn />} />
        </div>

        <div className="card-shell p-6 divide-y divide-slate-100">
          <h3 className="font-display font-semibold text-ink pb-2">AI & Data</h3>
          <SettingsRow icon={Database} title="Nightly knowledge base re-index" right={<Toggle defaultOn />} />
          <SettingsRow icon={Server} title="Fallback to secondary LLM provider" description="Auto-switch if primary API rate limit is hit" right={<Toggle defaultOn />} />
        </div>

        <div className="card-shell p-6 divide-y divide-slate-100">
          <h3 className="font-display font-semibold text-ink pb-2">Appearance</h3>
          <SettingsRow icon={Moon} title="Dark mode" description="Applies to the whole admin console" right={<Toggle on={dark} onChange={toggleDark} />} />
        </div>

        <div className="card-shell p-6">
          <h3 className="font-display font-semibold text-ink mb-3">API Keys</h3>
          <div className="space-y-2.5">
            {["Gemini API", "OpenFDA API", "Firebase Admin SDK"].map(k => (
              <div key={k} className="flex items-center justify-between bg-slate-50 rounded-lg px-3.5 py-2.5 text-sm">
                <span className="text-ink font-medium">{k}</span>
                <span className="font-mono text-xs text-slate-400">••••••••••42</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
