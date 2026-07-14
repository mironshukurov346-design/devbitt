"use client";

import { motion } from "framer-motion";
import { Check, Lock, Star } from "lucide-react";
import LessonIcon from "./LessonIcon";

const OFFSET_PATTERN = [0, 56, 84, 56, 0, -56, -84, -56];

export default function PathNode({ lesson, index, status, color, colorDark, onSelect }) {
  const isLocked = status === "locked";
  const isDone = status === "done";
  const isActive = status === "active";
  const offset = OFFSET_PATTERN[index % OFFSET_PATTERN.length];

  return (
    <div className="flex flex-col items-center" style={{ transform: `translateX(${offset}px)` }}>
      <motion.button
        disabled={isLocked}
        onClick={() => onSelect(lesson)}
        whileHover={!isLocked ? { y: -3 } : {}}
        whileTap={!isLocked ? { scale: 0.94 } : {}}
        className={`relative w-[68px] h-[68px] rounded-full flex items-center justify-center ${
          isLocked ? "cursor-not-allowed" : ""
        }`}
        style={{
          background: isLocked ? "#E5E7EB" : isDone ? colorDark : color,
          boxShadow: isLocked ? "0 6px 0 #D1D5DB" : `0 6px 0 ${isDone ? "#00000022" : colorDark}`,
        }}
      >
        {isActive && (
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -top-8 bg-white dark:bg-[#171933] border border-gray-200 dark:border-white/10 text-[11px] font-extrabold text-gray-500 dark:text-gray-300 px-3 py-1 rounded-full shadow-sm whitespace-nowrap"
          >
            BOSHLASH
          </motion.span>
        )}
        {isLocked ? (
          <Lock size={24} className="text-gray-400" />
        ) : isDone ? (
          <Check size={28} className="text-white" strokeWidth={3} />
        ) : (
          <LessonIcon icon={lesson.icon} size={26} className="text-white" />
        )}
        {isDone && (
          <Star size={16} className="absolute -bottom-1 -right-1 text-amber-400 bg-white rounded-full p-0.5" fill="#FBBF24" />
        )}
      </motion.button>
      <span
        className={`mt-2 text-[13px] font-bold text-center max-w-[90px] leading-tight ${
          isLocked ? "text-gray-300 dark:text-gray-600" : "text-[#1E1B4B] dark:text-white"
        }`}
      >
        {lesson.title}
      </span>
    </div>
  );
}
