import { useEffect, useRef, useState } from "react";
import { Menu, Bell, Search, Sun, Moon } from "lucide-react";
import { roleTheme } from "../lib/nav";
import { useTheme } from "../lib/ThemeContext";
import CommandPalette from "./CommandPalette";
import NotificationDropdown from "./NotificationDropdown";

export default function Topbar({ role, items = [], onMenu, title }) {
  const theme = roleTheme[role];
  const { dark, toggleDark } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const bellRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      const isK = e.key === "k" || e.key === "K";
      if ((e.metaKey || e.ctrlKey) && isK) {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-30 glass border-b border-slate-200/70 dark:border-slate-800/70 px-4 lg:px-8 py-3.5 flex items-center gap-4">
      <button onClick={onMenu} className="lg:hidden text-slate-500">
        <Menu size={22} />
      </button>
      <button
        onClick={() => setPaletteOpen(true)}
        className="hidden lg:flex items-center gap-2 text-slate-400 flex-1 max-w-sm bg-slate-100/80 dark:bg-white/5 rounded-full px-3.5 py-2 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors text-left"
      >
        <Search size={15} />
        <span className="text-[13px] flex-1">Search patients, reports, appointments…</span>
        <kbd className="text-[10px] font-mono text-slate-400 border border-slate-300/70 dark:border-slate-600 rounded px-1.5 py-0.5">⌘K</kbd>
      </button>
      <div className="flex-1 lg:hidden font-display font-semibold text-ink">{title}</div>
      <div className="flex items-center gap-2.5 ml-auto">
        <button
          onClick={toggleDark}
          aria-label="Toggle dark mode"
          className="h-9 w-9 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-slate-300 hover:text-ink dark:hover:text-white transition-colors"
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <div className="relative">
          <button
            ref={bellRef}
            onClick={() => setNotifOpen((o) => !o)}
            className="relative h-9 w-9 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-slate-300 hover:text-ink dark:hover:text-white transition-colors"
          >
            <Bell size={17} />
            <span className={`absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-gradient-to-br ${theme.gradient}`} />
          </button>
          <NotificationDropdown open={notifOpen} onClose={() => setNotifOpen(false)} role={role} anchorRef={bellRef} />
        </div>
        <span className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${theme.bg} ${theme.text}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" /> AI systems online
        </span>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} role={role} items={items} />
    </header>
  );
}
