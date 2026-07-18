"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Home,
  Route,
  BookMarked,
  User,
  Settings as SettingsIcon,
  Sparkles,
  CalendarCheck,
  CornerDownLeft,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

const NAV_RESULTS = [
  { group: "SAHIFALAR", label: "O'rganish", icon: Home, href: "/" },
  { group: "SAHIFALAR", label: "Roadmap", icon: Route, href: "/plan" },
  { group: "SAHIFALAR", label: "Atamalar", icon: BookMarked, href: "/terms" },
  { group: "SAHIFALAR", label: "Profil", icon: User, href: "/profile" },
  { group: "SAHIFALAR", label: "Sozlamalar", icon: SettingsIcon, href: "/settings" },
];

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const AI_ACTIONS = useMemo(
    () => [
      {
        group: "AI VOSITALAR",
        label: "AI Yordamchi bilan gaplashish",
        icon: Sparkles,
        action: () => window.dispatchEvent(new CustomEvent("devbit:open-chat")),
      },
    ],
    []
  );

  const QUICK_ACTIONS = useMemo(
    () => [
      {
        group: "AMALLAR",
        label: "Bugungi rejani ko'rish",
        icon: CalendarCheck,
        href: "/plan",
      },
    ],
    []
  );

  const allItems = useMemo(() => [...NAV_RESULTS, ...AI_ACTIONS, ...QUICK_ACTIONS], [AI_ACTIONS, QUICK_ACTIONS]);

  const filtered = useMemo(() => {
    if (!query.trim()) return allItems;
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => item.label.toLowerCase().includes(q));
  }, [query, allItems]);

  const grouped = useMemo(() => {
    const groups = {};
    filtered.forEach((item) => {
      if (!groups[item.group]) groups[item.group] = [];
      groups[item.group].push(item);
    });
    return groups;
  }, [filtered]);

  useEffect(() => {
    function handleKeyDown(e) {
      const isCmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
      if (isCmdK) {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    function handleOpenRequest() {
      setOpen(true);
    }
    window.addEventListener("devbit:open-search", handleOpenRequest);
    return () => window.removeEventListener("devbit:open-search", handleOpenRequest);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  function runItem(item) {
    if (!item) return;
    if (item.href) router.push(item.href);
    if (item.action) item.action();
    setOpen(false);
  }

  function handleKeyDown(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runItem(filtered[activeIndex]);
    }
  }

  let flatIndex = -1;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white dark:bg-[#171933] border border-gray-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-gray-100 dark:border-white/5">
              <Search size={17} className="text-gray-400 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Qidirish..."
                className="flex-1 text-sm outline-none bg-transparent text-[#1E1B4B] dark:text-white placeholder-gray-400"
              />
              <kbd className="hidden sm:block text-[10px] font-bold text-gray-400 border border-gray-200 dark:border-white/10 rounded px-1.5 py-0.5">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto py-2">
              {Object.entries(grouped).map(([groupName, items]) => (
                <div key={groupName} className="mb-1">
                  <p className="px-4 pt-2 pb-1 text-[10px] font-extrabold text-gray-400 tracking-wide">{groupName}</p>
                  {items.map((item) => {
                    flatIndex += 1;
                    const isActive = flatIndex === activeIndex;
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        onMouseEnter={() => setActiveIndex(flatIndex)}
                        onClick={() => runItem(item)}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                          isActive ? "bg-violet-50 dark:bg-violet-500/10" : ""
                        }`}
                      >
                        <div className="w-7 h-7 rounded-lg bg-gray-100 dark:bg-white/10 flex items-center justify-center shrink-0">
                          <Icon size={14} className="text-gray-500 dark:text-gray-300" />
                        </div>
                        <span className="text-sm font-semibold text-[#1E1B4B] dark:text-gray-100 flex-1">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
              {filtered.length === 0 && (
                <p className="text-sm text-gray-400 text-center py-8">Hech narsa topilmadi.</p>
              )}
            </div>

            <div className="hidden sm:flex items-center gap-4 px-4 py-2.5 border-t border-gray-100 dark:border-white/5 text-[11px] text-gray-400">
              <span className="flex items-center gap-1">
                <ArrowUp size={11} />
                <ArrowDown size={11} />
                navigatsiya
              </span>
              <span className="flex items-center gap-1">
                <CornerDownLeft size={11} />
                ochish
              </span>
              <span className="ml-auto font-bold">DevBit · ⌘K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}