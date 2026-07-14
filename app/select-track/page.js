"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Layout, Server, ChevronRight, HelpCircle } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

const AVATAR_COLORS = ["#58CC02", "#1CB0F6", "#FF9600", "#CE82FF", "#FF4B4B"];

export default function TrackSelectionPage() {
  const router = useRouter();

  function selectTrack(track) {
    localStorage.setItem("selected_track", track);
    // Darslar xaritasi sahifasiga yo'naltirish
    router.push("/"); 
  }

  // Hot Toast orqali chiroyli tushuntirish chiqarish funksiyasi
// ... tepadagi importlar va kodlar o'z joyida qoladi

  function showInfoToast() {
    toast.custom((t) => (
      // Oddiy div o'rniga motion.div ishlatamiz
      <motion.div
        initial={{ opacity: 0, x: 100, y: -20 }} // Boshlang'ich holati: o'ngroqda va teparoqda yashiringan
        animate={{ 
          opacity: t.visible ? 1 : 0, 
          x: t.visible ? 0 : 100,
          y: t.visible ? 0 : -20
        }} // Ekranga chiqish holati
        transition={{ duration: 0.6, type: "spring", bounce: 0.2 }} // Sekin va yumshoq kirib kelish
        className="max-w-sm w-full bg-white dark:bg-[#1E1B4B] shadow-2xl rounded-2xl pointer-events-auto flex flex-col p-4 border-2 border-blue-100 dark:border-white/10 m-4" // m-4 chetlaridan ozgina joy tashlash uchun
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-extrabold text-[#1E1B4B] dark:text-white flex items-center gap-1.5">
            <HelpCircle size={16} className="text-[#1CB0F6]" /> Yo'nalishlar haqida
          </span>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="text-xs font-bold text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
          >
            Yopish
          </button>
        </div>
        
        <div className="space-y-2.5 text-xs leading-relaxed">
          <p className="text-gray-600 dark:text-gray-300">
            <strong className="text-[#1CB0F6]">Frontend:</strong> Veb-saytning tashqi ko'rinishi — siz ko'radigan barcha tugmalar, ranglar, dizayn va animatsiyalar qismi.
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            <strong className="text-[#58CC02]">Backend:</strong> Veb-saytning "miyasi" — ma'lumotlar bazasi, foydalanuvchilar xavfsizligi va tizim logikasi ishlaydigan qism.
          </p>
        </div>
      </motion.div>
    ), {
      position: "top-right", // Ekranning yuqori o'ng burchagidan chiqishi uchun
      duration: 7000, // O'qishga ulgurish uchun vaqtni sal ko'paytirdik (7 soniya)
    });
  }

// ... pastdagi return qismi o'z joyida qoladi

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-10 bg-gradient-to-br from-white via-blue-50 to-white dark:from-[#0F1122] dark:via-[#0F1122] dark:to-[#0F1122]">
      {/* Toast bildirishnomalarini ko'rsatuvchi konteyner */}
      <Toaster />

      <div className="w-full max-w-sm relative z-10">
        <h1 className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white text-center mb-1">
          O'zingizga yoqqan yo'nalishni tanlang
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 text-center mb-8">
          Dasturlash sarguzashtingizni qaysi qismdan boshlamoqchisiz?
        </p>

        <div className="flex flex-col gap-4">
          {/* Frontend Card */}
          <motion.button
            whileHover={{ scale: 1.02, translateY: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => selectTrack("frontend")}
            className="flex items-center p-5 rounded-2xl border-2 border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 hover:border-[#1CB0F6] hover:bg-blue-50 dark:hover:bg-[#1CB0F6]/10 transition-all group text-left shadow-sm"
          >
            <div className="w-14 h-14 rounded-xl bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center shrink-0 mr-4">
              <Layout size={28} className="text-[#1CB0F6]" />
            </div>
            <div className="flex-1">
              <h2 className="text-[17px] font-extrabold text-[#1E1B4B] dark:text-white group-hover:text-[#1CB0F6] transition-colors">
                Frontend (Tashqi ko'rinish)
              </h2>
              <p className="text-[13px] text-gray-500 dark:text-gray-400 mt-1 font-medium">
                Veb-saytlarning foydalanuvchi ko'radigan qismini yaratish
              </p>
            </div>
            <ChevronRight className="text-gray-300 group-hover:text-[#1CB0F6] transition-colors shrink-0" />
          </motion.button>

          {/* Backend Card */}
          <motion.button
            whileHover={{ scale: 1.02, translateY: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => selectTrack("backend")}
            className="flex items-center p-5 rounded-2xl border-2 border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 hover:border-[#58CC02] hover:bg-green-50 dark:hover:bg-[#58CC02]/10 transition-all group text-left shadow-sm"
          >
            <div className="w-14 h-14 rounded-xl bg-green-100 dark:bg-green-500/20 flex items-center justify-center shrink-0 mr-4">
              <Server size={28} className="text-[#58CC02]" />
            </div>
            <div className="flex-1">
              <h2 className="text-[17px] font-extrabold text-[#1E1B4B] dark:text-white group-hover:text-[#58CC02] transition-colors">
                Backend (Server qismi)
              </h2>
              <p className="text-[13px] text-gray-500 dark:text-gray-400 mt-1 font-medium">
                Ma'lumotlar bazasi va tizim mantig'ini sozlash
              </p>
            </div>
            <ChevronRight className="text-gray-300 group-hover:text-[#58CC02] transition-colors shrink-0" />
          </motion.button>
        </div>

        {/* Pastdagi savol belgisi tugmasi */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={showInfoToast}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-xs font-bold text-gray-500 dark:text-gray-400 hover:text-[#1CB0F6] dark:hover:text-white hover:border-[#1CB0F6] transition-all shadow-sm"
          >
            <HelpCircle size={15} />
            Frontend va Backend nima?
          </button>
        </div>
      </div>
    </div>
  );
}