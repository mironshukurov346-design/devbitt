"use client";

import { motion } from "framer-motion";
import { ChevronDown, BookOpen, Clock } from "lucide-react";

export default function UnitBanner({ unit, unitIndex, done, total, isOpen, onToggle }) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  const circumference = 2 * Math.PI * 16;
  const dash = (pct / 100) * circumference;
  const isComingSoon = !!unit.comingSoon;

  return (
    <button
      onClick={onToggle}
      className={`w-full max-w-md rounded-2xl px-6 py-4 flex items-center justify-between text-white transition-shadow text-left ${
        isComingSoon ? "cursor-pointer" : "hover:shadow-lg"
      }`}
      style={{
        background: `linear-gradient(120deg, ${unit.color}, ${unit.colorDark})`,
        opacity: isComingSoon ? 0.85 : 1,
      }}
    >
      <div className="flex items-center gap-4 min-w-0">
        <div className="relative w-11 h-11 shrink-0 flex items-center justify-center">
          {isComingSoon ? (
            <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center">
              <Clock size={18} className="text-white" />
            </div>
          ) : (
            <>
              <svg width="44" height="44" className="-rotate-90">
                <circle cx="22" cy="22" r="16" stroke="rgba(255,255,255,0.25)" strokeWidth="4" fill="none" />
                <circle
                  cx="22"
                  cy="22"
                  r="16"
                  stroke="white"
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray={`${dash} ${circumference}`}
                  strokeLinecap="round"
                  style={{ transition: "stroke-dasharray 0.5s ease" }}
                />
              </svg>
              <BookOpen size={16} className="absolute text-white" />
            </>
          )}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold opacity-80 mb-0.5">
            {isComingSoon ? `${unitIndex + 1}-BO'LIM` : `${unitIndex + 1}-BO'LIM · ${done}/${total} DARS`}
          </p>
          <h2 className="text-lg font-extrabold truncate">{unit.title}</h2>
          <p className="text-xs opacity-90 mt-0.5 truncate">
            {isComingSoon ? "Tez orada bu bo'lim ochiladi" : unit.subtitle}
          </p>
        </div>
      </div>
      {isComingSoon ? (
        <span className="text-[11px] font-extrabold bg-white/15 px-3 py-1.5 rounded-full shrink-0 ml-3 whitespace-nowrap">
          TEZ ORADA
        </span>
      ) : (
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0 ml-3"
        >
          <ChevronDown size={20} className="text-white" />
        </motion.div>
      )}
    </button>
  );
}