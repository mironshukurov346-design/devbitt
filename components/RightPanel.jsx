"use client";

import { motion } from "framer-motion";
import { Trophy, Target, Users, ChevronRight } from "lucide-react";
import { useApp } from "@/lib/store";

const LEAGUE_AVATARS = [
  { name: "Aziz", xp: 620, color: "#F97316" },
  { name: "Dilnoza", xp: 540, color: "#EC4899" },
  { name: "Siz", xp: 0, color: "#58CC02", isUser: true },
  { name: "Sardor", xp: 310, color: "#3B82F6" },
  { name: "Kamila", xp: 180, color: "#8B5CF6" },
];

const FRIENDS = [
  { name: "Aziz Rahimov", xp: 6373 },
  { name: "Dilnoza Karimova", xp: 4128 },
  { name: "Sardor Yusupov", xp: 2503 },
  { name: "Kamila Nazarova", xp: 1551 },
  { name: "Javlon Tosh", xp: 800 },
];

function Card({ children, className = "" }) {
  return (
    <div className={`bg-white dark:bg-[#171933] border border-gray-200 dark:border-white/10 rounded-2xl p-5 transition-colors ${className}`}>
      {children}
    </div>
  );
}

export default function RightPanel() {
  const { xp, league } = useApp();
  const dailyGoal = 30;
  const todayXp = Math.min(xp % dailyGoal || 0, dailyGoal);
  const pct = Math.round((todayXp / dailyGoal) * 100);

  const rows = LEAGUE_AVATARS.map((r) => (r.isUser ? { ...r, xp } : r)).sort((a, b) => b.xp - a.xp);

  return (
    <div className="w-[336px] shrink-0 hidden xl:flex flex-col gap-4 py-10 pr-10">
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1.5">
            <Trophy size={16} className="text-amber-500" fill="#FBBF24" />
            <h3 className="text-[15px] font-extrabold text-[#1E1B4B] dark:text-white">{league}</h3>
          </div>
          <span className="text-xs font-bold text-amber-600 dark:text-amber-400">5K 9S</span>
        </div>
        <div className="flex flex-col gap-2">
          {rows.map((r, i) => (
            <motion.div
              key={r.name}
              layout
              className={`flex items-center gap-3 px-2.5 py-2 rounded-xl ${
                r.isUser ? "bg-[#F0FCE8] dark:bg-[#1C3410]" : ""
              }`}
            >
              <span className="w-5 text-xs font-extrabold text-gray-400">{i + 1}</span>
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[11px] font-extrabold shrink-0" style={{ backgroundColor: r.color }}>
                {r.name[0]}
              </div>
              <span className={`text-[13px] font-semibold flex-1 truncate ${r.isUser ? "text-[#3F9302] dark:text-[#8EE05B]" : "text-[#1E1B4B] dark:text-gray-200"}`}>
                {r.name}
              </span>
              <span className="text-xs font-bold text-gray-400">{r.xp} XP</span>
            </motion.div>
          ))}
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[15px] font-extrabold text-[#1E1B4B] dark:text-white">Kunlik maqsad</h3>
          <Target size={16} className="text-gray-300" />
        </div>
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: "linear-gradient(135deg, #FCD34D, #D97706)" }}>
            <Trophy size={18} className="text-white" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1.5">Bugungi maqsad</p>
            <div className="h-2.5 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500"
              />
            </div>
          </div>
          <span className="text-xs font-bold text-gray-500 dark:text-gray-400 shrink-0">{todayXp}/{dailyGoal} XP</span>
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[15px] font-extrabold text-[#1E1B4B] dark:text-white">Keyingi yutuq</h3>
          <button className="text-xs font-bold text-blue-500">HAMMASI</button>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-rose-400 to-rose-600 flex items-center justify-center shrink-0">
            <Trophy size={18} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-semibold text-[#1E1B4B] dark:text-gray-200 leading-snug">
              Bitta kursda 10 ta darsni yakunlang
            </p>
            <div className="h-2 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden mt-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, (rows.find((r) => r.isUser)?.xp || 0) / 3)}%` }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="h-full rounded-full bg-rose-400"
              />
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1.5">
            <Users size={16} className="text-blue-500" />
            <h3 className="text-[15px] font-extrabold text-[#1E1B4B] dark:text-white">Do'stlar</h3>
          </div>
          <span className="text-[10px] font-extrabold text-gray-400">JAMI XP</span>
        </div>
        <div className="flex flex-col gap-1">
          {FRIENDS.map((f) => (
            <div key={f.name} className="flex items-center gap-3 px-1 py-1.5">
              <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center text-xs font-bold text-gray-500 dark:text-gray-300 shrink-0">
                {f.name[0]}
              </div>
              <span className="text-[13px] font-semibold text-[#1E1B4B] dark:text-gray-200 flex-1 truncate">{f.name}</span>
              <span className="text-xs font-bold text-gray-400">{f.xp}</span>
            </div>
          ))}
        </div>
        <button className="w-full mt-3 text-xs font-extrabold text-gray-400 border border-gray-200 dark:border-white/10 rounded-xl py-2.5 hover:bg-gray-50 dark:hover:bg-white/5 flex items-center justify-center gap-1 transition-colors">
          Do'stlarni qidirish <ChevronRight size={13} />
        </button>
      </Card>
    </div>
  );
}
