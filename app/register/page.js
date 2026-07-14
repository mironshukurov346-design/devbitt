"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Zap, Mail, User } from "lucide-react";
import { useApp } from "@/lib/store";
import PasswordInput from "@/components/PasswordInput";

const AVATAR_COLORS = [
  "linear-gradient(135deg, #CE82FF, #9B5DE0)",
  "linear-gradient(135deg, #58CC02, #3F9302)",
  "linear-gradient(135deg, #1CB0F6, #0B8FCB)",
  "linear-gradient(135deg, #FF9600, #E07A00)",
  "linear-gradient(135deg, #FF4B4B, #D93030)",
];

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [color, setColor] = useState(AVATAR_COLORS[0]);
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!name || !email || !password) {
      setError("Barcha maydonlarni to'ldiring.");
      return;
    }
    login({ name, email, initial: name.charAt(0).toUpperCase(), color });
    router.push("/profile");
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-10 bg-gradient-to-br from-white via-green-50 to-white dark:from-[#0F1122] dark:via-[#0F1122] dark:to-[#0F1122]">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-sm"
      >
        <Link href="/" className="flex items-center gap-2.5 justify-center mb-8 group">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center transition-transform group-hover:rotate-12"
            style={{ background: "linear-gradient(135deg, #58CC02, #3F9302)" }}
          >
            <Zap size={20} className="text-white" fill="white" />
          </div>
          <span className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">DevBit</span>
        </Link>

        <h1 className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white text-center mb-1">
          Hisob yarating
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-8">
          Bir necha soniyada boshlang, jarayoningiz avtomatik saqlanadi.
        </p>

        <div className="flex items-center justify-center gap-3 mb-6">
          <motion.div
            key={color}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-extrabold shadow-lg"
            style={{ background: color }}
          >
            {name ? name.charAt(0).toUpperCase() : <User size={24} />}
          </motion.div>
        </div>
        <div className="flex items-center justify-center gap-2 mb-6">
          {AVATAR_COLORS.map((c) => (
            <motion.button
              key={c}
              type="button"
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setColor(c)}
              className={`w-7 h-7 rounded-full border-2 ${color === c ? "border-[#1E1B4B] dark:border-white" : "border-transparent"}`}
              style={{ background: c }}
            />
          ))}
        </div>

        <form onSubmit={submit} className="flex flex-col gap-3">
          <div className="relative">
            <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ismingiz"
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border-2 border-gray-200 dark:border-white/10 dark:bg-white/5 dark:text-white text-sm font-semibold outline-none focus:border-[#58CC02] transition-colors"
            />
          </div>
          <div className="relative">
            <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email manzil"
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border-2 border-gray-200 dark:border-white/10 dark:bg-white/5 dark:text-white text-sm font-semibold outline-none focus:border-[#58CC02] transition-colors"
            />
          </div>
          <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Parol yarating" focusColor="#58CC02" />
          {error && <p className="text-xs font-semibold text-red-500">{error}</p>}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="mt-2 w-full text-sm font-extrabold text-white py-3.5 rounded-xl bg-[#58CC02] hover:bg-[#4CB000] shadow-lg shadow-green-500/20"
          >
            RO'YXATDAN O'TISH
          </motion.button>
        </form>

        <p className="text-xs text-gray-400 text-center mt-5 leading-relaxed">
          Bu demo muhit — ma'lumotlar faqat shu qurilmada, brauzeringizda saqlanadi.
        </p>

        <p className="text-sm text-gray-500 dark:text-gray-400 text-center mt-6">
          Hisobingiz bormi?{" "}
          <Link href="/login" className="font-extrabold text-[#58CC02]">
            Kirish
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
