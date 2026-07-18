"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Flame, Gem, Heart, Search, Moon, Sun, Bell } from "lucide-react";
import { useApp } from "@/lib/store";

// Har bir badge endi gradient fon + ichki yorug'lik (inset highlight) + tashqi
// rangdosh soya bilan chiziladi — shunda ikon "yassi" emas, biroz hajmli va
// yaltiroq ko'rinadi (Duolingo'dagi kabi).
function Stat({ icon: Icon, value, from, to, glow, pulse }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -1 }}
      className="flex items-center gap-1.5 sm:gap-2 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 pl-1 pr-2.5 sm:pl-1.5 sm:pr-3.5 py-1 sm:py-1.5 rounded-full shadow-sm"
    >
      <motion.div
        animate={pulse ? { scale: [1, 1.12, 1] } : {}}
        transition={{ repeat: Infinity, duration: 2 }}
        className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center shrink-0"
        style={{
          background: `linear-gradient(150deg, ${from}, ${to})`,
          boxShadow: `inset 0 1.5px 1.5px rgba(255,255,255,0.55), inset 0 -2px 3px rgba(0,0,0,0.18), 0 3px 8px -2px ${glow}`,
        }}
      >
        <Icon size={12} className="text-white drop-shadow-sm sm:hidden" strokeWidth={2.4} fill="currentColor" fillOpacity={0.001} />
        <Icon size={14} className="text-white drop-shadow-sm hidden sm:block" strokeWidth={2.4} fill="currentColor" fillOpacity={0.001} />
      </motion.div>
      <span className="font-extrabold text-gray-700 dark:text-gray-200 text-[12px] sm:text-[14px] tabular-nums">{value}</span>
    </motion.div>
  );
}

function SearchTrigger() {
  return (
    <button
      onClick={() => window.dispatchEvent(new CustomEvent("devbit:open-search"))}
      className="hidden md:flex items-center gap-2.5 w-48 lg:w-64 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-full pl-3.5 pr-2 py-2 text-left shrink-0"
    >
      <Search size={15} className="text-gray-400 shrink-0" />
      <span className="text-sm text-gray-400 flex-1">Qidirish...</span>
      <kbd className="text-[10px] font-bold text-gray-400 border border-gray-200 dark:border-white/10 rounded px-1.5 py-0.5 shrink-0">
        ⌘K
      </kbd>
    </button>
  );
}

function SearchIconButton() {
  return (
    <button
      onClick={() => window.dispatchEvent(new CustomEvent("devbit:open-search"))}
      className="md:hidden w-8 h-8 rounded-full flex items-center justify-center bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 shrink-0"
      aria-label="Qidirish"
    >
      <Search size={15} className="text-gray-400" />
    </button>
  );
}

function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("devbit-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark = saved ? saved === "dark" : prefersDark;
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  function toggle() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("devbit-theme", next ? "dark" : "light");
  }

  return (
    <button
      onClick={toggle}
      className="w-8 h-8 rounded-full flex items-center justify-center bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 shrink-0"
      aria-label="Rejimni almashtirish"
    >
      {isDark ? <Sun size={15} className="text-amber-400" /> : <Moon size={15} className="text-gray-400" />}
    </button>
  );
}

function NotificationsButton() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-8 h-8 rounded-full flex items-center justify-center bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 shrink-0"
        aria-label="Bildirishnomalar"
      >
        <Bell size={15} className="text-gray-400" />
      </button>
      {open && (
        <div
          onMouseLeave={() => setOpen(false)}
          className="absolute right-0 mt-2 w-56 bg-white dark:bg-[#171933] border border-gray-200 dark:border-white/10 rounded-xl shadow-lg p-4 z-20"
        >
          <p className="text-xs text-gray-400 text-center">Hozircha bildirishnomalar yo'q.</p>
        </div>
      )}
    </div>
  );
}

export default function TopBar() {
  const { streak, gems, hearts, user } = useApp();

  return (
    <div className="h-14 lg:h-16 border-b border-gray-200 dark:border-[#262A4D] bg-gray-50/80 dark:bg-[#0F1122]/80 backdrop-blur sticky top-0 z-10 flex items-center justify-between px-3 sm:px-6 lg:px-8 gap-2 sm:gap-3">
      <Link href="/" className="flex items-center gap-2 lg:hidden shrink-0">
        <div className="w-7 h-7 rounded-lg overflow-hidden shrink-0">
          <img src="/devbit-logo-1.png" alt="DevBit" className="w-full h-full object-cover" />
        </div>
        <span className="text-sm font-extrabold text-[#1E1B4B] dark:text-white tracking-tight">
          DevBit
        </span>
      </Link>

      <SearchTrigger />
      <SearchIconButton />

      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0 ml-auto">
        <Stat icon={Flame} value={streak} from="#FFB020" to="#F5620B" glow="#F5620B55" pulse={streak > 0} />
        <Stat icon={Gem} value={gems} from="#5ED2FF" to="#0B7CD9" glow="#0B7CD955" />
        <Stat icon={Heart} value={hearts} from="#FF7A93" to="#E22C4E" glow="#E22C4E55" />

        <div className="hidden sm:flex items-center gap-2">
          <ThemeToggle />
          <NotificationsButton />
        </div>

        <Link href="/profile" className="ml-0.5 sm:ml-1">
          <motion.div
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-white text-xs sm:text-sm font-extrabold ring-2 ring-white dark:ring-[#0F1122] shadow-sm overflow-hidden"
            style={{ background: user?.avatar ? undefined : user?.color || "linear-gradient(135deg, #CE82FF, #9B5DE0)" }}
          >
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name || "avatar"} className="w-full h-full object-cover" />
            ) : (
              user?.initial || "?"
            )}
          </motion.div>
        </Link>
      </div>
    </div>
  );
}