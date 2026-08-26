import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { LogOut, X } from "lucide-react";
import logo from "../assets/logo.png";
import { roleTheme } from "../lib/nav";

export default function Sidebar({ role, items, user, open, onClose }) {
  const theme = roleTheme[role];
  const navigate = useNavigate();
  const location = useLocation();

  const isItemActive = (item) =>
    item.end ? location.pathname === item.to : location.pathname.startsWith(item.to);

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={`fixed lg:static z-50 top-0 left-0 h-full w-72 shrink-0 bg-white dark:bg-[#0B1223] border-r border-slate-200/80 dark:border-slate-800/80 flex flex-col
        transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        <div className="flex items-center justify-between px-5 pt-5 pb-4">
          <div className="flex items-center gap-2.5">
            <img src={logo} alt="MediMind AI" className="h-9 w-9" />
            <div>
              <p className="font-display font-semibold text-[15px] leading-none text-ink">MediMind AI</p>
              <p className="text-[11px] text-slate-400 mt-1 capitalize">{role} console</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-slate-400">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1 scrollbar-none">
          {items.map((item) => {
            const active = isItemActive(item);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={`relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13.5px] font-medium transition-colors
                  ${active ? "text-white" : "text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-ink"}`}
              >
                {active && (
                  <motion.span
                    layoutId="sidebar-active-pill"
                    className={`absolute inset-0 rounded-xl ${theme.active} shadow-lg`}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <item.icon size={17} strokeWidth={2.1} className="relative" />
                <span className="truncate relative">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-100 dark:border-slate-800">
          <div className={`rounded-xl ${theme.bg} dark:bg-white/5 p-3 flex items-center gap-2.5 mb-2`}>
            <div className={`h-9 w-9 rounded-full bg-gradient-to-br ${theme.gradient} flex items-center justify-center text-white text-sm font-semibold`}>
              {user.name.split(" ").map(n => n[0]).slice(0,2).join("")}
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-ink truncate">{user.name}</p>
              <p className="text-[11px] text-slate-500 truncate">{user.sub}</p>
            </div>
          </div>
          <button
            onClick={() => navigate("/")}
            className="w-full flex items-center justify-center gap-2 text-[13px] font-medium text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl py-2 transition-colors"
          >
            <LogOut size={15} /> Sign out
          </button>
        </div>
      </aside>
    </>
  );
}
