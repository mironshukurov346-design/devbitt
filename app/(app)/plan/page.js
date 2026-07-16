"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bookmark,
  BookmarkCheck,
  Lock,
  Zap,
  Crown,
  ChevronDown,
  Sparkles,
  Plus,
  Menu,
  HelpCircle,
} from "lucide-react";
import TopBar from "@/components/TopBar";
import { useApp } from "@/lib/store";

const ROLE_ROADMAPS = [
  { title: "Frontend", available: true },
  { title: "Backend", available: false },
  { title: "Full Stack", available: false },
  { title: "DevOps", available: false },
  { title: "DevSecOps", available: false },
  { title: "Data Analyst", available: false },
  { title: "AI Engineer", available: false },
  { title: "AI and Data Scientist", available: false },
  { title: "Data Engineer", available: false },
  { title: "Android", available: false },
  { title: "Machine Learning", available: false },
  { title: "PostgreSQL", available: false },
  { title: "iOS", available: false },
  { title: "Blockchain", available: false },
  { title: "QA", available: false },
  { title: "Software Architect", available: false },
  { title: "Cyber Security", available: false },
  { title: "UX Design", available: false },
  { title: "Technical Writer", available: false },
  { title: "Game Developer", available: false },
  { title: "Server Side Game Developer", available: false },
  { title: "MLOps", available: false },
  { title: "Product Manager", available: false },
  { title: "Engineering Manager", available: false },
  { title: "Developer Relations", available: false },
  { title: "BI Analyst", available: false },
  { title: "Network Engineer", available: false },
];

const SKILL_ROADMAPS = [
  { title: "HTML", available: true },
  { title: "CSS", available: true },
  { title: "JavaScript", available: false, isNew: true },
  { title: "Claude Code", available: false },
  { title: "Vibe Coding", available: false },
  { title: "OpenClaw", available: false },
  { title: "LeetCode", available: false },
  { title: "Python", available: false },
  { title: "Python for Data Analysis", available: false, isNew: true },
  { title: "Computer Science", available: false },
  { title: "SQL", available: false },
  { title: "React", available: false },
  { title: "Vue", available: false },
  { title: "Angular", available: false },
  { title: "TypeScript", available: false },
  { title: "Node.js", available: false },
  { title: "System Design", available: false },
  { title: "Java", available: false },
  { title: "ASP.NET Core", available: false },
  { title: "API Design", available: false },
  { title: "Spring Boot", available: false },
  { title: "Flutter", available: false },
  { title: "C Programming", available: false, isNew: true },
  { title: "C++", available: false },
  { title: "Rust", available: false },
  { title: "Go", available: false },
  { title: "AI Product Builders", available: false },
  { title: "Software Design and Architecture", available: false },
  { title: "GraphQL", available: false },
  { title: "React Native", available: false },
  { title: "Design System", available: false },
  { title: "Prompt Engineering", available: false },
  { title: "MongoDB", available: false },
  { title: "Linux", available: false },
  { title: "Kubernetes", available: false },
  { title: "Docker", available: false },
  { title: "AWS", available: false },
  { title: "Terraform", available: false },
  { title: "Data Structures & Algorithms", available: false },
  { title: "Redis", available: false },
  { title: "Git and GitHub", available: false },
];

const PROJECT_IDEAS = [
  { title: "HTML", available: true },
  { title: "CSS", available: true },
  { title: "Frontend", available: false },
  { title: "Backend", available: false },
  { title: "DevOps", available: false },
  { title: "JavaScript", available: false },
  { title: "Node.js", available: false },
];

const BEST_PRACTICES = [
  { title: "AWS", available: false },
  { title: "API Security", available: false },
  { title: "Backend Performance", available: false },
  { title: "Frontend Performance", available: false },
  { title: "Code Review", available: false },
];

const FAQ_ITEMS = [
  {
    q: "Frontend nima?",
    a: "Frontend — foydalanuvchi brauzerda ko'radigan va bilan ishlaydigan qism: tugmalar, matnlar, ranglar, joylashuv. Uni HTML, CSS va JavaScript orqali quriladi.",
  },
  {
    q: "Backend nima?",
    a: "Backend — foydalanuvchi ko'rmaydigan, server tomonida ishlaydigan qism: ma'lumotlar bazasi, hisob-kitoblar, autentifikatsiya. U frontend'ga kerakli ma'lumotni yetkazib beradi.",
  },
  {
    q: "Ular menga nega kerak bo'ladi?",
    a: "Har qanday veb-sayt yoki ilova ikkalasini birlashtiradi: frontend ko'rinishni, backend esa mantiq va ma'lumotni boshqaradi. Ikkalasini tushunish sizga to'liq loyiha qurish imkonini beradi.",
  },
  {
    q: "Frontend va Backend'dan qaysi birini birinchi o'rganish kerak?",
    a: "Ko'pchilik Frontend'dan boshlaydi, chunki natijani darhol ko'rish mumkin (HTML/CSS bilan sahifa yasash). DevBit ham shu yo'ldan boshlashni tavsiya qiladi.",
  },
  {
    q: "HTML va CSS dasturlash tili hisoblanadimi?",
    a: "Yo'q. HTML — belgilash (markup) tili, CSS — uslublash tili. Ular mantiqiy amallarni (shart, sikl) bajarmaydi. Haqiqiy dasturlash tili — masalan, JavaScript.",
  },
  {
    q: "Dasturlashni o'rganish uchun matematika bilishim shartmi?",
    a: "Web dasturlash (ayniqsa frontend) uchun chuqur matematika shart emas. Mantiqiy fikrlash va sabr-toqat ko'proq kerak bo'ladi.",
  },
  {
    q: "Kuchli kompyuter kerakmi?",
    a: "Yo'q. Oddiy noutbuk yoki kompyuter yetarli — brauzer va kod muharriri (masalan VS Code) ishlashi kifoya.",
  },
  {
    q: "Ingliz tilini bilmasam ham o'rgansa bo'ladimi?",
    a: "Boshlash mumkin, lekin ko'plab hujjatlar va materiallar ingliz tilida. Vaqt o'tishi bilan asosiy texnik so'zlarni bilib olasiz, bu yetarli bo'ladi.",
  },
  {
    q: "Dasturlashni necha oyda o'rganish mumkin?",
    a: "Bu muntazamlikka bog'liq. Kuniga 2-3 soat barqaror shug'ullansangiz, HTML/CSS asoslarini 1-2 oyda, ishga yaroqli darajani esa bir necha oyda egallash mumkin.",
  },
  {
    q: "Freymvork (framework) nima?",
    a: "Freymvork — kodni tezroq va tartibli yozish uchun tayyor vositalar to'plami (masalan React, Vue). Avval oddiy HTML/CSS/JavaScript'ni, keyin freymvorklarni o'rganish tavsiya etiladi.",
  },
  {
    q: "Git va GitHub nima uchun kerak?",
    a: "Git — kodingizdagi o'zgarishlarni kuzatib boruvchi vosita, GitHub esa shu kodni onlayn saqlash va boshqalar bilan ishlash platformasi. Har qanday dasturchiga zarur ko'nikma.",
  },
  {
    q: "Dasturlashni bepul o'rganish mumkinmi?",
    a: "Ha. DevBit kabi platformalar, rasmiy hujjatlar (MDN) va YouTube darslari orqali to'liq bepul boshlash mumkin. Pullik kurslar shart emas.",
  },
  {
    q: "HTML va CSS'ni bitirib kim bo'la olaman?",
    a: "HTML/CSS'ni yaxshi bilsangiz, statik veb-sahifalar va shablonlar yasay oladigan darajaga yetasiz. Bu — Frontend dasturchilik sari birinchi qadam. JavaScript qo'shsangiz, to'liq Junior Frontend dasturchi bo'lish imkoniyati ochiladi.",
  },
  {
    q: "Shu darslarni tugatib ishga kira olamanmi?",
    a: "Faqat HTML/CSS bilan ishga kirish qiyinroq — ko'pchilik ish o'rinlari JavaScript va kamida bir nechta real loyiha (portfolio) so'raydi. Lekin bu — to'g'ri boshlanish nuqtasi: HTML/CSS'ni mustahkam bilib olib, keyin JavaScript va kichik loyihalar qo'shsangiz, Junior Frontend dasturchi sifatida ishga kirish real maqsadga aylanadi.",
  },
];

function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="flex flex-col gap-2.5">
      {FAQ_ITEMS.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            key={item.q}
            className="border border-gray-200 dark:border-white/10 rounded-xl bg-white dark:bg-[#171933] overflow-hidden"
          >
            <button
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left"
            >
              <span className="text-sm font-semibold text-[#1E1B4B] dark:text-gray-100">{item.q}</span>
              <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }} className="shrink-0 text-gray-400">
                <ChevronDown size={16} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="px-4 pb-4 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}


function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-4 my-8">
      <div className="flex-1 h-px bg-gray-200 dark:bg-white/10" />
      <span className="text-xs font-bold text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-white/10 rounded-full px-4 py-1.5 whitespace-nowrap">
        {children}
      </span>
      <div className="flex-1 h-px bg-gray-200 dark:bg-white/10" />
    </div>
  );
}

function RoadmapCard({ item, bookmarked, onToggleBookmark }) {
  const content = (
    <div
      className={`flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border transition-colors ${
        item.available
          ? "border-gray-200 dark:border-white/10 bg-white dark:bg-[#171933] hover:border-violet-300 dark:hover:border-violet-500/40 cursor-pointer"
          : "border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-white/[0.03] opacity-60 cursor-not-allowed"
      }`}
    >
      <span className={`text-sm font-semibold ${item.available ? "text-[#1E1B4B] dark:text-gray-100" : "text-gray-400"}`}>
        {item.title}
      </span>
      <div className="flex items-center gap-2 shrink-0">
        {item.isNew && (
          <span className="flex items-center gap-1 text-[10px] font-extrabold text-fuchsia-500">
            <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500" />
            YANGI
          </span>
        )}
        {item.available ? (
          <button
            onClick={(e) => {
              e.preventDefault();
              onToggleBookmark(item.title);
            }}
            className="text-gray-300 hover:text-amber-500 dark:text-gray-500 dark:hover:text-amber-400"
          >
            {bookmarked ? (
              <BookmarkCheck size={16} className="text-amber-500" fill="#F59E0B" />
            ) : (
              <Bookmark size={16} />
            )}
          </button>
        ) : (
          <span className="flex items-center gap-1 text-[9px] font-extrabold text-gray-400 dark:text-gray-500 border border-gray-200 dark:border-white/10 rounded-full px-2 py-0.5 whitespace-nowrap">
            <Lock size={9} />
            TEZ ORADA
          </span>
        )}
      </div>
    </div>
  );

  return item.available ? (
    <Link href="/" className="block">
      {content}
    </Link>
  ) : (
    <div>{content}</div>
  );
}

function RoadmapGrid({ items, bookmarks, onToggleBookmark }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {items.map((item) => (
        <RoadmapCard
          key={item.title}
          item={item}
          bookmarked={bookmarks.includes(item.title)}
          onToggleBookmark={onToggleBookmark}
        />
      ))}
    </div>
  );
}

export default function RoadmapPage() {
  const { xp } = useApp();
  const [bookmarks, setBookmarks] = useState([]);

  function toggleBookmark(title) {
    setBookmarks((prev) => (prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]));
  }

  const bookmarkedItems = [...ROLE_ROADMAPS, ...SKILL_ROADMAPS, ...PROJECT_IDEAS].filter((i) =>
    bookmarks.includes(i.title)
  );

  return (
    <>
      <TopBar />

      {/* roadmap.sh uslubidagi ikkinchi qatorli sarlavha paneli */}
      <div className="border-b border-gray-200 dark:border-[#262A4D] bg-white dark:bg-[#12142A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-4 sm:gap-6">
            <button className="lg:hidden text-gray-400">
              <Menu size={18} />
            </button>
            <div className="flex items-center gap-1.5 text-sm font-bold text-[#1E1B4B] dark:text-white">
              Yo'l xaritalari
              <ChevronDown size={14} className="text-gray-400" />
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-gray-500 dark:text-gray-400">
              AI Yordamchi
              <ChevronDown size={14} className="text-gray-400" />
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-sm font-bold text-amber-500">
              <Crown size={14} fill="#F59E0B" />
              Premium
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-xs font-bold text-violet-500 bg-violet-50 dark:bg-violet-500/10 px-2.5 py-1 rounded-full">
              <Zap size={12} fill="#8B5CF6" />
              {xp}
            </div>
            <button className="flex items-center gap-1.5 text-xs font-bold text-white bg-gradient-to-r from-violet-500 to-fuchsia-500 px-3.5 py-1.5 rounded-full">
              Hisob
              <ChevronDown size={13} />
            </button>
          </div>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-8 pb-3 flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#1E1B4B] dark:text-white bg-gray-100 dark:bg-white/10 px-3.5 py-1.5 rounded-full">
              Shaxsiy
            </span>
            <button className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-white/10 px-3.5 py-1.5 rounded-full hover:border-gray-300">
              <Sparkles size={12} />
              AI'dan so'rash
            </button>
          </div>
          <button className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 border border-dashed border-gray-300 dark:border-white/15 px-3.5 py-1.5 rounded-full hover:border-gray-400">
            <Plus size={13} />
            Yangi reja
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8">
        {bookmarkedItems.length > 0 && (
          <>
            <div className="flex items-center gap-1.5 mb-4">
              <BookmarkCheck size={15} className="text-amber-500" />
              <h2 className="text-sm font-bold text-[#1E1B4B] dark:text-white">Sizning bukmarklaringiz</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-2">
              {bookmarkedItems.map((item) => (
                <RoadmapCard key={item.title} item={item} bookmarked onToggleBookmark={toggleBookmark} />
              ))}
            </div>
          </>
        )}

        <SectionLabel>YO'NALISH BO'YICHA YO'L XARITALARI</SectionLabel>
        <RoadmapGrid items={ROLE_ROADMAPS} bookmarks={bookmarks} onToggleBookmark={toggleBookmark} />

        <SectionLabel>KO'NIKMA BO'YICHA YO'L XARITALARI</SectionLabel>
        <RoadmapGrid items={SKILL_ROADMAPS} bookmarks={bookmarks} onToggleBookmark={toggleBookmark} />

        <SectionLabel>LOYIHA G'OYALARI</SectionLabel>
        <RoadmapGrid items={PROJECT_IDEAS} bookmarks={bookmarks} onToggleBookmark={toggleBookmark} />

        <SectionLabel>ENG YAXSHI AMALIYOTLAR</SectionLabel>
        <RoadmapGrid items={BEST_PRACTICES} bookmarks={bookmarks} onToggleBookmark={toggleBookmark} />

        <SectionLabel>FAQ VA QO'LLANMA</SectionLabel>
        <div className="flex items-center gap-2 mb-5 -mt-2">
          <HelpCircle size={15} className="text-violet-500 shrink-0" />
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Dasturlashda yangi bo'lsangiz, ko'pincha shu savollar tug'iladi.
          </p>
        </div>
        <FAQAccordion />
      </div>
    </>
  );
}