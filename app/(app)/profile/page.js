"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Flame,
  Gem,
  Check,
  Pencil,
  Calendar,
  Trophy,
  Award,
  Mail,
  LogOut,
  ShieldCheck,
  Settings as SettingsIcon,
  Lock,
  X,
  Crown,
  Sparkles,
  BarChart3,
  BookOpen,
  Camera,
  Trash2,
} from "lucide-react";
import TopBar from "@/components/TopBar";
import { COURSE } from "@/data/lessons";
import { useApp } from "@/lib/store";

const AVATAR_COLORS = [
  "linear-gradient(135deg, #CE82FF, #9B5DE0)",
  "linear-gradient(135deg, #58CC02, #3F9302)",
  "linear-gradient(135deg, #1CB0F6, #0B8FCB)",
  "linear-gradient(135deg, #FF9600, #E07A00)",
  "linear-gradient(135deg, #FF4B4B, #D93030)",
  "linear-gradient(135deg, #FFC800, #E0AC00)",
];

const STAT_GRADIENTS = {
  streak: ["#FB923C", "#EA580C"],
  gems: ["#38BDF8", "#2563EB"],
  xp: ["#FBBF24", "#D97706"],
  lessons: ["#4ADE80", "#16A34A"],
};

function ACHIEVEMENTS(completedCount, streak) {
  return [
    {
      title: "Birinchi qadam",
      desc: "1-darsni tugatdingiz",
      done: completedCount >= 1,
      icon: Check,
      from: "#4ADE80",
      to: "#16A34A",
      current: Math.min(completedCount, 1),
      target: 1,
    },
    {
      title: "Barqaror o'quvchi",
      desc: "5 ta darsni tugatdingiz",
      done: completedCount >= 5,
      icon: Trophy,
      from: "#38BDF8",
      to: "#2563EB",
      current: Math.min(completedCount, 5),
      target: 5,
    },
    {
      title: "HTML ustasi",
      desc: "HTML bo'limini to'liq tugatdingiz",
      done: completedCount >= 6,
      icon: Award,
      from: "#FB923C",
      to: "#EA580C",
      current: Math.min(completedCount, 6),
      target: 6,
    },
    {
      title: "3 kunlik olov",
      desc: "3 kun ketma-ket mashg'ulot",
      done: streak >= 3,
      icon: Flame,
      from: "#F87171",
      to: "#DC2626",
      current: Math.min(streak, 3),
      target: 3,
    },
  ];
}

function GradientBadge({ icon: Icon, from, to, size = 44, iconSize = 20, muted = false, className = "" }) {
  return (
    <div
      className={`rounded-2xl flex items-center justify-center shrink-0 ${className}`}
      style={{
        width: size,
        height: size,
        background: muted ? "#D1D5DB" : `linear-gradient(135deg, ${from}, ${to})`,
        boxShadow: muted ? "none" : `0 6px 14px -4px ${to}80`,
      }}
    >
      <Icon size={iconSize} className="text-white" />
    </div>
  );
}

function StatCard({ icon, gradientKey, value, label }) {
  const [from, to] = STAT_GRADIENTS[gradientKey];
  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="bg-white dark:bg-[#171933] border border-gray-200 dark:border-white/10 rounded-2xl p-5 flex flex-col items-center gap-2.5"
    >
      <GradientBadge icon={icon} from={from} to={to} />
      <p className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">{value}</p>
      <p className="text-xs text-gray-400 font-semibold">{label}</p>
    </motion.div>
  );
}

function CompletionRing({ pct, level }) {
  const r = 52;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - pct / 100);

  return (
    <div className="relative w-32 h-32 shrink-0">
      <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="currentColor" className="text-gray-100 dark:text-white/10" strokeWidth="10" />
        <motion.circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="url(#ringGradient)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        <defs>
          <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">{Math.round(pct)}%</span>
        <span className="text-[10px] font-bold text-gray-400 flex items-center gap-1">
          <Crown size={10} className="text-amber-500" /> LVL {level}
        </span>
      </div>
    </div>
  );
}

const TABS = [
  { id: "overview", label: "Umumiy", icon: BarChart3 },
  { id: "courses", label: "Kurs jarayoni", icon: BookOpen },
  { id: "achievements", label: "Yutuqlar", icon: Trophy },
];

export default function ProfilePage() {
  const { user, streak, gems, xp, completedSet, joined, updateUser, logout, login } = useApp();
  const [editing, setEditing] = useState(false);
  const [nameDraft, setNameDraft] = useState(user?.name || "");
  const [activeTab, setActiveTab] = useState("overview");
  const [avatarError, setAvatarError] = useState("");
  const fileInputRef = useRef(null);

  const totalLessons = COURSE.units.reduce((sum, u) => sum + u.lessons.length, 0);
  const completedCount = completedSet.size;
  const achievements = ACHIEVEMENTS(completedCount, streak);
  const donePct = totalLessons === 0 ? 0 : (completedCount / totalLessons) * 100;
  const level = Math.floor(xp / 100) + 1;

  function startGuest() {
    login({ name: "Mehmon", email: "", initial: "M", color: AVATAR_COLORS[0] });
  }

  function saveName() {
    updateUser({ name: nameDraft || "Mehmon", initial: (nameDraft || "M")[0].toUpperCase() });
    setEditing(false);
  }

  function cancelEdit() {
    setNameDraft(user?.name || "");
    setEditing(false);
  }

  function pickAvatar() {
    setAvatarError("");
    fileInputRef.current?.click();
  }

  function handleAvatarChange(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setAvatarError("Faqat rasm fayllari qabul qilinadi.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setAvatarError("Rasm 2MB dan kichik bo'lishi kerak.");
      return;
    }
    setAvatarError("");
    const reader = new FileReader();
    reader.onload = () => updateUser({ avatar: reader.result });
    reader.onerror = () => setAvatarError("Rasmni yuklab bo'lmadi, qayta urinib ko'ring.");
    reader.readAsDataURL(file);
  }

  function removeAvatar() {
    updateUser({ avatar: null });
  }

  return (
    <>
      <TopBar />
      <div className="max-w-3xl mx-auto px-10 py-10">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-extrabold text-[#1E1B4B] dark:text-white">Profil</h1>
          <Link
            href="/settings"
            className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            <SettingsIcon size={14} /> Sozlamalar
          </Link>
        </div>

        {!user ? (
          <div className="bg-white dark:bg-[#171933] border border-gray-200 dark:border-white/10 rounded-2xl p-8 text-center mb-10">
            <div
              className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-xl font-extrabold"
              style={{ background: AVATAR_COLORS[0] }}
            >
              ?
            </div>
            <h2 className="text-lg font-extrabold text-[#1E1B4B] dark:text-white mb-1">
              Jarayoningizni saqlang
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
              Hisob yaratib, gem, streak va yutuqlaringizni har qanday qurilmada saqlab qoling.
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <Link href="/register" className="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#58CC02] hover:bg-[#4CB000] transition-colors">
                Ro'yxatdan o'tish
              </Link>
              <Link href="/login" className="px-5 py-2.5 rounded-xl text-sm font-bold text-[#1E1B4B] dark:text-white border border-gray-200 dark:border-white/10 hover:border-gray-300 transition-colors">
                Kirish
              </Link>
              <button onClick={startGuest} className="px-5 py-2.5 rounded-xl text-sm font-bold text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                Mehmon sifatida
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Hero */}
            <div className="bg-white dark:bg-[#171933] border border-gray-200 dark:border-white/10 rounded-2xl p-6 mb-6 flex items-center gap-6 flex-wrap">
              <div className="relative shrink-0">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleAvatarChange}
                />
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-extrabold shadow-lg overflow-hidden"
                  style={{ background: user.avatar ? undefined : user.color }}
                >
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  ) : (
                    user.initial
                  )}
                </motion.div>
                <div
                  className="absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center border-2 border-white dark:border-[#171933]"
                  style={{ background: "linear-gradient(135deg, #FBBF24, #D97706)" }}
                  title={`Level ${level}`}
                >
                  <Crown size={11} className="text-white" />
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={pickAvatar}
                  className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center border-2 border-white dark:border-[#171933] bg-[#1E1B4B] shadow"
                  title="Rasm yuklash"
                >
                  <Camera size={12} className="text-white" />
                </motion.button>
              </div>

              <div className="flex-1 min-w-[180px]">
                {editing ? (
                  <div className="flex items-center gap-2 mb-2">
                    <input
                      value={nameDraft}
                      onChange={(e) => setNameDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") saveName();
                        if (e.key === "Escape") cancelEdit();
                      }}
                      className="text-lg font-extrabold text-[#1E1B4B] dark:text-white dark:bg-transparent border-b-2 border-gray-200 dark:border-white/20 outline-none focus:border-[#58CC02] px-1"
                      autoFocus
                    />
                    <button onClick={saveName} className="text-xs font-bold text-white bg-[#58CC02] px-3 py-1.5 rounded-lg">
                      Saqlash
                    </button>
                    <button onClick={cancelEdit} className="text-gray-300 hover:text-gray-500 dark:hover:text-gray-300">
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">{user.name}</p>
                    <button
                      onClick={() => {
                        setNameDraft(user.name);
                        setEditing(true);
                      }}
                      className="text-gray-300 hover:text-gray-500 dark:hover:text-gray-300"
                    >
                      <Pencil size={15} />
                    </button>
                  </div>
                )}
                {user.email && (
                  <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1.5 mb-1">
                    <Mail size={13} /> {user.email}
                  </p>
                )}
                <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                  <Calendar size={13} />
                  {joined
                    ? `${new Date(joined).toLocaleDateString("uz-UZ", { month: "long", year: "numeric" })} dan a'zo`
                    : "Yangi a'zo"}
                </p>

                {user.avatar && (
                  <button
                    onClick={removeAvatar}
                    className="flex items-center gap-1 text-[11px] font-bold text-red-400 hover:text-red-500 mt-3"
                  >
                    <Trash2 size={11} />
                    Rasmni olib tashlash
                  </button>
                )}
                {avatarError && (
                  <p className="text-xs font-semibold text-red-500 mt-2">{avatarError}</p>
                )}
              </div>

              <CompletionRing pct={donePct} level={level} />

              <button
                onClick={logout}
                className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 shrink-0 self-start"
              >
                <LogOut size={14} /> Chiqish
              </button>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1.5 bg-gray-100 dark:bg-white/5 rounded-xl p-1.5 mb-8 w-fit">
              {TABS.map((t) => {
                const Icon = t.icon;
                const active = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className="relative px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-1.5 transition-colors"
                  >
                    {active && (
                      <motion.div
                        layoutId="profileTabPill"
                        className="absolute inset-0 bg-white dark:bg-[#171933] rounded-lg shadow-sm"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                      />
                    )}
                    <span className={`relative z-10 flex items-center gap-1.5 ${active ? "text-[#1E1B4B] dark:text-white" : "text-gray-400"}`}>
                      <Icon size={14} />
                      {t.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {activeTab === "overview" && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4"
                >
                  <StatCard icon={Flame} gradientKey="streak" value={streak} label="KUNLIK OLOV" />
                  <StatCard icon={Gem} gradientKey="gems" value={gems} label="JAMI GEM" />
                  <StatCard icon={Sparkles} gradientKey="xp" value={xp} label="JAMI XP" />
                  <StatCard icon={Check} gradientKey="lessons" value={`${completedCount}/${totalLessons}`} label="DARSLAR" />
                </motion.div>
              )}

              {activeTab === "courses" && (
                <motion.div
                  key="courses"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-3 mb-4"
                >
                  {COURSE.units.map((unit) => {
                    const done = unit.lessons.filter((l) => completedSet.has(l.id)).length;
                    const pct = Math.round((done / unit.lessons.length) * 100);
                    return (
                      <motion.div
                        key={unit.id}
                        whileHover={{ y: -2 }}
                        className="bg-white dark:bg-[#171933] border border-gray-200 dark:border-white/10 rounded-2xl p-5 flex items-center gap-4"
                      >
                        <GradientBadge icon={() => <span className="font-extrabold">{unit.title[0]}</span>} from={unit.color} to={unit.color} size={44} />
                        <div className="flex-1">
                          <p className="text-sm font-extrabold text-[#1E1B4B] dark:text-white">{unit.title}</p>
                          <div className="flex items-center gap-3 mt-1.5">
                            <div className="flex-1 h-2 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${pct}%` }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                                className="h-full rounded-full"
                                style={{ backgroundColor: unit.color }}
                              />
                            </div>
                            <span className="text-xs font-bold text-gray-400 shrink-0">{done}/{unit.lessons.length}</span>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}

              {activeTab === "achievements" && (
                <motion.div
                  key="achievements"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="grid sm:grid-cols-2 gap-4 mb-4"
                >
                  {achievements.map((a) => (
                    <motion.div
                      key={a.title}
                      whileHover={{ y: -2 }}
                      className={`relative rounded-2xl p-5 border ${
                        a.done
                          ? "border-gray-200 dark:border-white/10 bg-white dark:bg-[#171933]"
                          : "border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-white/5"
                      }`}
                    >
                      <div className="flex items-center gap-4 mb-3">
                        <div className="relative">
                          <GradientBadge icon={a.done ? a.icon : Lock} from={a.from} to={a.to} muted={!a.done} size={44} iconSize={a.done ? 20 : 17} />
                          {a.done && (
                            <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-white dark:bg-[#171933] flex items-center justify-center shadow">
                              <Check size={11} className="text-green-500" strokeWidth={3} />
                            </div>
                          )}
                        </div>
                        <div>
                          <p className={`text-sm font-extrabold ${a.done ? "text-[#1E1B4B] dark:text-white" : "text-gray-400"}`}>
                            {a.title}
                          </p>
                          <p className="text-xs text-gray-400 mt-0.5">{a.desc}</p>
                        </div>
                      </div>
                      {!a.done && (
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${(a.current / a.target) * 100}%` }}
                              transition={{ duration: 0.6, ease: "easeOut" }}
                              className="h-full rounded-full"
                              style={{ background: `linear-gradient(90deg, ${a.from}, ${a.to})` }}
                            />
                          </div>
                          <span className="text-[10px] font-bold text-gray-400 shrink-0">
                            {a.current}/{a.target}
                          </span >
                        </div>
                      )}
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {user?.email && (
              <div className="bg-white dark:bg-[#171933] border border-gray-200 dark:border-white/10 rounded-2xl p-5 flex items-center gap-3 mt-6">
                <ShieldCheck size={18} className="text-gray-400" />
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Hisobingiz shu qurilmada saqlanadi. Bu — demo muhit, real backend ulanmagan.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}