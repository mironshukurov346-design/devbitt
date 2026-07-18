"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Zap,
  Home,
  BookOpen,
  Route,
  BookMarked,
  User,
  LogIn,
  UserPlus,
  LogOut,
  Crown,
  Settings as SettingsIcon,
} from "lucide-react";
import { useApp } from "@/lib/store";

const NAV_ITEMS = [
  { href: "/", label: "O'rganish", icon: Home, from: "#58CC02", to: "#3F9302" },
  { href: "/courses", label: "Kurslarim", icon: BookOpen, from: "#F97316", to: "#C2410C" },
  { href: "/plan", label: "Roadmap", icon: Route, from: "#FF9600", to: "#E07A00" },
  {
    href: "/terms",
    label: "Atamalar",
    icon: BookMarked,
    from: "#1CB0F6",
    to: "#0B8FCB",
  },
  {
    href: "/profile",
    label: "Profil",
    icon: User,
    from: "#CE82FF",
    to: "#9B5DE0",
  },
  {
    href: "/settings",
    label: "Sozlamalar",
    icon: SettingsIcon,
    from: "#94A3B8",
    to: "#475569",
  },
];

function DesktopSidebar({ pathname, user, logout }) {
  return (
    <div className="hidden lg:flex w-64 shrink-0 border-r border-gray-200 dark:border-[#262A4D] bg-white dark:bg-[#12142A] min-h-screen px-4 py-6 flex-col sticky top-0 h-screen transition-colors">
      <Link href="/" className="flex items-center gap-2.5 px-2 mb-8 group">
        <div className="w-9 h-9 rounded-xl overflow-hidden shrink-0">
          <img
            src="/logo.png"
            alt="DevBit"
            className="w-full h-full object-cover"
          />
        </div>
        <span className="text-lg font-extrabold text-[#1E1B4B] dark:text-white tracking-tight">
          DevBit
        </span>
      </Link>
      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex items-center gap-3 px-2.5 py-2.5 rounded-xl text-[15px] font-semibold transition-colors ${
                active
                  ? "text-[#1E1B4B] dark:text-white"
                  : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5"
              }`}
            >
              {active && (
                <motion.div
                  layoutId="nav-active-pill-desktop"
                  className="absolute inset-0 bg-gray-50 dark:bg-white/10 rounded-xl"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <div
                className="relative w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform"
                style={{
                  background: active
                    ? `linear-gradient(135deg, ${item.from}, ${item.to})`
                    : "transparent",
                  boxShadow: active ? `0 4px 10px -3px ${item.to}66` : "none",
                }}
              >
                <Icon
                  size={16}
                  className={
                    active ? "text-white" : "text-gray-400 dark:text-gray-500"
                  }
                  strokeWidth={2.25}
                />
              </div>
              <span className="relative">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-4 flex flex-col gap-1 border-t border-gray-100 dark:border-white/5 pt-4">
        {user ? (
          <button
            onClick={logout}
            className="flex items-center gap-3 px-2.5 py-2.5 rounded-xl text-[15px] font-semibold text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
          >
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gray-100 dark:bg-white/10 shrink-0">
              <LogOut size={16} className="text-gray-400" />
            </div>
            Chiqish
          </button>
        ) : (
          <>
            <Link
              href="/login"
              className="flex items-center gap-3 px-2.5 py-2.5 rounded-xl text-[15px] font-semibold text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gray-100 dark:bg-white/10 shrink-0">
                <LogIn size={16} className="text-gray-400" />
              </div>
              Kirish
            </Link>
            <Link
              href="/register"
              className="flex items-center gap-3 px-2.5 py-2.5 rounded-xl text-[15px] font-semibold text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gray-100 dark:bg-white/10 shrink-0">
                <UserPlus size={16} className="text-gray-400" />
              </div>
              Ro'yxatdan o'tish
            </Link>
          </>
        )}
      </div>

      <div className="mt-auto px-2.5 pt-4">
        <div
          className="rounded-2xl p-4 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #E8F9E0, #E0F4FF)" }}
        >
          <div className="flex items-center gap-1.5 mb-1.5">
            <Crown size={15} className="text-[#B45309]" fill="#FBBF24" />
            <span className="text-xs font-extrabold text-[#1E1B4B]">
              Premium bo'ling
            </span>
          </div>
          <p className="text-[11px] text-gray-500 leading-snug">
            Cheksiz yuraklar, reklamasiz, maxsus darslar.
          </p>
        </div>
      </div>
    </div>
  );
}

function MobileBottomNav({ pathname }) {
  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-[#12142A]/95 backdrop-blur border-t border-gray-200 dark:border-[#262A4D] flex items-stretch justify-around"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {NAV_ITEMS.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className="relative flex-1 flex flex-col items-center justify-center gap-0.5 py-2"
          >
            {active && (
              <motion.div
                layoutId="nav-active-pill-mobile"
                className="absolute top-1 w-9 h-9 rounded-xl"
                style={{ background: `linear-gradient(135deg, ${item.from}, ${item.to})` }}
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <div className="relative w-9 h-9 flex items-center justify-center">
              <Icon
                size={18}
                className={active ? "text-white" : "text-gray-400 dark:text-gray-500"}
                strokeWidth={2.25}
              />
            </div>
            <span
              className={`text-[10px] font-bold leading-none ${
                active ? "text-[#1E1B4B] dark:text-white" : "text-gray-400 dark:text-gray-500"
              }`}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useApp();

  return (
    <>
      <DesktopSidebar pathname={pathname} user={user} logout={logout} />
      <MobileBottomNav pathname={pathname} />
    </>
  );
}