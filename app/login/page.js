"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Zap, Mail } from "lucide-react";
import { useApp } from "@/lib/store";
import PasswordInput from "@/components/PasswordInput";

const COLOR = "linear-gradient(135deg, #1CB0F6, #0B8FCB)";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!email || !password) {
      setError("Email va parolni kiriting.");
      return;
    }
    const name = email.split("@")[0];
    login({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      email,
      initial: name.charAt(0).toUpperCase(),
      color: COLOR,
    });
    router.push("/profile");
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-white via-sky-50 to-white dark:from-[#0F1122] dark:via-[#0F1122] dark:to-[#0F1122]">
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
          Xush kelibsiz!
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-8">
          Hisobingizga kiring va o'rganishda davom eting.
        </p>

        <form onSubmit={submit} className="flex flex-col gap-3">
          <div className="relative">
            <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email manzil"
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border-2 border-gray-200 dark:border-white/10 dark:bg-white/5 dark:text-white text-sm font-semibold outline-none focus:border-[#1CB0F6] transition-colors"
            />
          </div>
          <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Parol" focusColor="#1CB0F6" />
          {error && <p className="text-xs font-semibold text-red-500">{error}</p>}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="mt-2 w-full text-sm font-extrabold text-white py-3.5 rounded-xl shadow-lg shadow-sky-500/20"
            style={{ background: COLOR }}
          >
            KIRISH
          </motion.button>
        </form>

        <p className="text-xs text-gray-400 text-center mt-5 leading-relaxed">
          Bu demo muhit — ma'lumotlar faqat shu qurilmada, brauzeringizda saqlanadi.
        </p>

        <p className="text-sm text-gray-500 dark:text-gray-400 text-center mt-6">
          Hisobingiz yo'qmi?{" "}
          <Link href="/register" className="font-extrabold text-[#1CB0F6]">
            Ro'yxatdan o'ting
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
