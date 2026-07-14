"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Flame, Gem, Heart } from "lucide-react";
import { useApp } from "@/lib/store";

// Har bir badge endi gradient fon + ichki yorug'lik (inset highlight) + tashqi
// rangdosh soya bilan chiziladi — shunda ikon "yassi" emas, biroz hajmli va
// yaltiroq ko'rinadi (Duolingo'dagi kabi).
function Stat({ icon: Icon, value, from, to, glow, pulse }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -1 }}
      className="flex items-center gap-2 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 pl-1.5 pr-3.5 py-1.5 rounded-full shadow-sm"
    >
      <motion.div
        animate={pulse ? { scale: [1, 1.12, 1] } : {}}
        transition={{ repeat: Infinity, duration: 2 }}
        className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
        style={{
          background: `linear-gradient(150deg, ${from}, ${to})`,
          boxShadow: `inset 0 1.5px 1.5px rgba(255,255,255,0.55), inset 0 -2px 3px rgba(0,0,0,0.18), 0 3px 8px -2px ${glow}`,
        }}
      >
        <Icon size={14} className="text-white drop-shadow-sm" strokeWidth={2.4} fill="currentColor" fillOpacity={0.001} />
      </motion.div>
      <span className="font-extrabold text-gray-700 dark:text-gray-200 text-[14px] tabular-nums">{value}</span>
    </motion.div>
  );
}

export default function TopBar() {
  const { streak, gems, hearts, user } = useApp();

  return (
    <div className="h-16 border-b border-gray-200 dark:border-[#262A4D] bg-gray-50/80 dark:bg-[#0F1122]/80 backdrop-blur sticky top-0 z-10 flex items-center justify-end px-8 gap-3">
      <Stat icon={Flame} value={streak} from="#FFB020" to="#F5620B" glow="#F5620B55" pulse={streak > 0} />
      <Stat icon={Gem} value={gems} from="#5ED2FF" to="#0B7CD9" glow="#0B7CD955" />
      <Stat icon={Heart} value={hearts} from="#FF7A93" to="#E22C4E" glow="#E22C4E55" />
      <Link href="/profile" className="ml-1">
        <motion.div
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-extrabold ring-2 ring-white dark:ring-[#0F1122] shadow-sm overflow-hidden"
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
  );
}