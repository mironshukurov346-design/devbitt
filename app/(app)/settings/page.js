"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Moon,
  Bell,
  Volume2,
  Globe,
  Mail,
  User,
  Trash2,
  LogOut,
  ChevronRight,
  Info,
} from "lucide-react";
import TopBar from "@/components/TopBar";
import Toggle from "@/components/Toggle";
import { useApp } from "@/lib/store";

function Section({ title, children }) {
  return (
    <div className="mb-8">
      <h2 className="text-xs font-extrabold text-gray-400 uppercase tracking-wide mb-3 px-1">
        {title}
      </h2>
      <div className="bg-white dark:bg-[#171933] border border-gray-200 dark:border-white/10 rounded-2xl divide-y divide-gray-100 dark:divide-white/5 overflow-hidden">
        {children}
      </div>
    </div>
  );
}

function Row({ icon: Icon, label, desc, right, onClick }) {
  const Comp = onClick ? "button" : "div";
  return (
    <Comp
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-5 py-4 text-left ${
        onClick ? "hover:bg-gray-50 dark:hover:bg-white/5 transition-colors" : ""
      }`}
    >
      <div className="w-9 h-9 rounded-xl bg-gray-100 dark:bg-white/10 flex items-center justify-center shrink-0">
        <Icon size={16} className="text-gray-500 dark:text-gray-300" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-[#1E1B4B] dark:text-white">{label}</p>
        {desc && <p className="text-xs text-gray-400 mt-0.5">{desc}</p>}
      </div>
      {right}
    </Comp>
  );
}

export default function SettingsPage() {
  const router = useRouter();
  const {
    user,
    darkMode,
    notifications,
    soundEffects,
    toggleDarkMode,
    toggleNotifications,
    toggleSoundEffects,
    resetProgress,
    logout,
  } = useApp();
  const [confirmReset, setConfirmReset] = useState(false);

  function handleReset() {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 3500);
      return;
    }
    resetProgress();
    setConfirmReset(false);
  }

  return (
    <>
      <TopBar />
      <div className="max-w-2xl mx-auto px-10 py-10">
        <h1 className="text-3xl font-extrabold text-[#1E1B4B] dark:text-white mb-8">Sozlamalar</h1>

        <Section title="Hisob">
          <Row
            icon={User}
            label={user?.name || "Mehmon"}
            desc={user?.email || "Hisobga kirilmagan"}
            right={<ChevronRight size={16} className="text-gray-300" />}
            onClick={() => router.push("/profile")}
          />
          {user && (
            <Row
              icon={LogOut}
              label="Chiqish"
              desc="Joriy qurilmadan hisobdan chiqish"
              onClick={logout}
            />
          )}
        </Section>

        <Section title="Ko'rinish">
          <Row
            icon={Moon}
            label="Tungi rejim"
            desc="Sahifani qorong'i mavzuga o'tkazish"
            right={<Toggle checked={darkMode} onChange={toggleDarkMode} activeColor="#475569" />}
          />
          <Row
            icon={Globe}
            label="Til"
            desc="Interfeys tili"
            right={
              <span className="text-xs font-bold text-gray-400 flex items-center gap-1">
                O'zbekcha <ChevronRight size={14} />
              </span>
            }
          />
        </Section>

        <Section title="Bildirishnomalar">
          <Row
            icon={Bell}
            label="Push bildirishnomalar"
            desc="Kunlik eslatma va yutuqlar haqida xabar"
            right={<Toggle checked={notifications} onChange={toggleNotifications} />}
          />
          <Row
            icon={Volume2}
            label="Ovoz effektlari"
            desc="To'g'ri/noto'g'ri javob ovozlari"
            right={<Toggle checked={soundEffects} onChange={toggleSoundEffects} />}
          />
        </Section>

        <Section title="Xavfli zona">
          <Row
            icon={Trash2}
            label={confirmReset ? "Ishonchingiz komilmi? Yana bosing" : "Jarayonni tiklash"}
            desc="Barcha gem, streak va tugallangan darslar o'chiriladi"
            right={
              <motion.span
                animate={confirmReset ? { scale: [1, 1.08, 1] } : {}}
                transition={{ repeat: confirmReset ? Infinity : 0, duration: 0.8 }}
                className={`text-xs font-extrabold px-3 py-1.5 rounded-lg ${
                  confirmReset ? "bg-red-500 text-white" : "bg-red-50 text-red-500"
                }`}
              >
                {confirmReset ? "TASDIQLASH" : "TIKLASH"}
              </motion.span>
            }
            onClick={handleReset}
          />
        </Section>

        <div className="flex items-start gap-2.5 text-xs text-gray-400 px-1">
          <Info size={14} className="shrink-0 mt-0.5" />
          <p>
            Bu — demo muhit. Sozlamalar va hisob ma'lumotlari faqat shu brauzerda
            (localStorage) saqlanadi, real serverga yuborilmaydi.
          </p>
        </div>
      </div>
    </>
  );
}
