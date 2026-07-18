"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ChevronDown,
  Bookmark,
  BookmarkCheck,
  Play,
  Clock,
  X,
  FileCode2,
  Palette,
  Braces,
  GitBranch,
  LayoutGrid,
  Sparkles,
  Video,
} from "lucide-react";
import TopBar from "@/components/TopBar";

// videoId — YouTube videoning ID'si (link: youtube.com/watch?v=BU_QISM).
// Barchasi haqiqiy, ochiladigan YouTube videolariga tekshirib qo'yilgan.
const VIDEOS = [
  // ---- HTML ----
  {
    id: "v1",
    title: "HTML asoslari 1-dars — boshlang'ich tushunchalar",
    category: "HTML",
    level: "Boshlang'ich",
    duration: null,
    videoId: "tVOV484sCjA",
  },
  {
    id: "v2",
    title: "1-dars HTML — Khashimov Akhmadjon",
    category: "HTML",
    level: "Boshlang'ich",
    duration: null,
    videoId: "rbdIJkeBkDY",
  },
  {
    id: "v7",
    title: "HTML o'zbek tilida — Boshlovchilar uchun to'liq kurs (4+ soat)",
    category: "HTML",
    level: "O'rta",
    duration: null,
    videoId: "xwaA2R7vJm8",
  },
  // ---- CSS ----
  {
    id: "v3",
    title: "01 Kirish — CSS Uz",
    category: "CSS",
    level: "Boshlang'ich",
    duration: null,
    videoId: "Tw_cpIoIYFE",
  },
  {
    id: "v4",
    title: "Ixtiyoriy flex elementni joylashtirish — CSS Flexbox Darslari",
    category: "CSS",
    level: "O'rta",
    duration: null,
    videoId: "CD8z2gxpCh4",
  },
  {
    id: "v8",
    title: "CSS Grid asoslari — panjara tizimi (Learn CSS Grid)",
    category: "CSS",
    level: "O'rta",
    duration: "13:00",
    videoId: "EiNiSFIPIQE",
  },
  {
    id: "v9",
    title: "Responsive dizayn: viewport, @media, vw/vh — O'zbek tilida",
    category: "CSS",
    level: "O'rta",
    duration: null,
    videoId: "ue6gjdSuIJA",
  },
  // ---- JavaScript ----
  {
    id: "v5",
    title: "1-dars | Mukammal JavaScript darslari — Salohiddin Yoqubov",
    category: "JavaScript",
    level: "Boshlang'ich",
    duration: null,
    videoId: "tV1DbLojum8",
  },
  {
    id: "v10",
    title: "JavaScriptda Variables — o'zgaruvchilar va commentlar",
    category: "JavaScript",
    level: "Boshlang'ich",
    duration: null,
    videoId: "-Z1kqQp85n0",
  },
  {
    id: "v11",
    title: "Functions — JavaScript darslari (funksiyalar mavzusi)",
    category: "JavaScript",
    level: "O'rta",
    duration: null,
    videoId: "BLItSQ30JqI",
  },
  // ---- Git ----
  {
    id: "v6",
    title: "Git & GitHub Crash Course for Beginners (freeCodeCamp)",
    category: "Git",
    level: "Boshlang'ich",
    duration: "1:16:00",
    videoId: "mAFoROnOfHs",
  },
  {
    id: "v12",
    title: "Learn Git — Full Course for Beginners (branch, merge)",
    category: "Git",
    level: "O'rta",
    duration: null,
    videoId: "zTjRZNkhiEU",
  },
];

const LEVEL_OPTIONS = ["Barcha darajalar", "Boshlang'ich", "O'rta"];

const CATEGORY_META = {
  HTML: { color: "#F97316", colorDark: "#C2410C", icon: FileCode2 },
  CSS: { color: "#3B82F6", colorDark: "#1D4ED8", icon: Palette },
  JavaScript: { color: "#F7DF1E", colorDark: "#CBB800", icon: Braces },
  Git: { color: "#FB923C", colorDark: "#EA580C", icon: GitBranch },
};

const CATEGORIES = ["Barchasi", ...Object.keys(CATEGORY_META)];

function VideoModal({ video, onClose }) {
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.18 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl bg-[#12142A] rounded-2xl overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between px-4 py-3">
          <h3 className="text-sm font-bold text-white truncate pr-4">{video.title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white shrink-0">
            <X size={20} />
          </button>
        </div>
        <div className="aspect-video bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1`}
            title={video.title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

const cardVariants = {
  hidden: { opacity: 0, y: 14 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: Math.min(i * 0.04, 0.3), duration: 0.28, ease: "easeOut" },
  }),
};

function VideoCard({ video, index, bookmarked, onToggleBookmark, onPlay }) {
  const meta = CATEGORY_META[video.category] ?? CATEGORY_META.HTML;
  const Icon = meta.icon;
  const [thumbFailed, setThumbFailed] = useState(false);
  const thumbSrc = `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`;

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="show"
      custom={index}
      whileHover={{ y: -3 }}
      className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#171933] overflow-hidden hover:border-violet-300 dark:hover:border-violet-500/40 hover:shadow-lg transition-all"
    >
      <div className="w-full text-left cursor-pointer" onClick={() => onPlay(video)}>
        <div className="h-32 flex items-center justify-center relative group overflow-hidden">
          {!thumbFailed ? (
            <img
              src={thumbSrc}
              alt={video.title}
              onError={() => setThumbFailed(true)}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div
              className="absolute inset-0"
              style={{ background: `linear-gradient(135deg, ${meta.color}, ${meta.colorDark})` }}
            >
              <Icon size={30} className="text-white/30 absolute inset-0 m-auto" />
            </div>
          )}
          {/* pastda matn/belgilar o'qilishi uchun qorong'i qatlam */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/25" />

          <div className="relative w-12 h-12 rounded-full bg-white/25 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/35 group-hover:scale-105 transition-all">
            <Play size={18} className="text-white ml-0.5" fill="white" />
          </div>
          <span className="absolute top-3 left-3 text-[10px] font-extrabold text-white bg-black/40 px-2 py-0.5 rounded-full">
            {video.category}
          </span>
          {video.duration && (
            <span className="absolute bottom-3 right-3 flex items-center gap-1 text-[10px] font-bold text-white bg-black/55 px-2 py-0.5 rounded-full">
              <Clock size={10} />
              {video.duration}
            </span>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleBookmark(video.id);
            }}
            className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/40 flex items-center justify-center hover:bg-black/55"
          >
            {bookmarked ? (
              <BookmarkCheck size={13} className="text-amber-300" fill="#FCD34D" />
            ) : (
              <Bookmark size={13} className="text-white" />
            )}
          </button>
        </div>
        <div className="p-4">
          <h3 className="text-[14px] font-extrabold text-[#1E1B4B] dark:text-white mb-1.5 leading-snug line-clamp-2">
            {video.title}
          </h3>
          <p className="text-[11px] text-gray-400 font-semibold">{video.level}</p>
        </div>
      </div>
    </motion.div>
  );
}

const TABS = [
  { id: "catalog", label: "Katalog" },
  { id: "saved", label: "Saqlanganlar" },
];

export default function CoursesPage() {
  const [tab, setTab] = useState("catalog");
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("Barcha darajalar");
  const [category, setCategory] = useState("Barchasi");
  const [bookmarks, setBookmarks] = useState([]);
  const [activeVideo, setActiveVideo] = useState(null);

  function toggleBookmark(id) {
    setBookmarks((prev) => (prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]));
  }

  const baseList = tab === "saved" ? VIDEOS.filter((v) => bookmarks.includes(v.id)) : VIDEOS;

  const filtered = useMemo(
    () =>
      baseList.filter((v) => {
        const matchesQuery = v.title.toLowerCase().includes(query.toLowerCase());
        const matchesLevel = level === "Barcha darajalar" || v.level === level;
        const matchesCategory = category === "Barchasi" || v.category === category;
        return matchesQuery && matchesLevel && matchesCategory;
      }),
    [baseList, query, level, category]
  );

  const categoryCount = Object.keys(CATEGORY_META).length;

  return (
    <>
      <TopBar />
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8">
        {/* Hero */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-violet-500 bg-violet-50 dark:bg-violet-500/10 px-2.5 py-1 rounded-full mb-2.5">
              <Sparkles size={11} />
              Video darslar
            </div>
            <h1 className="text-3xl font-extrabold text-[#1E1B4B] dark:text-white mb-1">Kurslarim</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {VIDEOS.length} ta video &middot; {categoryCount} ta yo'nalish bo'yicha o'rganing
            </p>
          </div>
          <div className="flex gap-2">
            <div className="flex items-center gap-2 bg-white dark:bg-[#171933] border border-gray-200 dark:border-white/10 rounded-xl px-3.5 py-2.5">
              <Video size={14} className="text-violet-500" />
              <span className="text-xs font-bold text-[#1E1B4B] dark:text-white">{VIDEOS.length} video</span>
            </div>
            <div className="flex items-center gap-2 bg-white dark:bg-[#171933] border border-gray-200 dark:border-white/10 rounded-xl px-3.5 py-2.5">
              <BookmarkCheck size={14} className="text-amber-400" />
              <span className="text-xs font-bold text-[#1E1B4B] dark:text-white">{bookmarks.length} saqlangan</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-6 border-b border-gray-200 dark:border-white/10 mb-5">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`relative pb-3 text-sm font-bold transition-colors ${
                  active ? "text-orange-500" : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                }`}
              >
                {t.label}
                {active && (
                  <motion.div
                    layoutId="courses-tab-underline"
                    className="absolute -bottom-px left-0 right-0 h-0.5 bg-orange-500"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Category pills */}
        <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-1 [scrollbar-width:none]">
          {CATEGORIES.map((c) => {
            const active = category === c;
            const meta = CATEGORY_META[c];
            const Icon = meta?.icon ?? LayoutGrid;
            return (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`shrink-0 flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-full border transition-colors ${
                  active
                    ? "text-white border-transparent"
                    : "text-gray-500 dark:text-gray-400 border-gray-200 dark:border-white/10 hover:border-violet-300 dark:hover:border-violet-500/40"
                }`}
                style={active ? { background: meta ? meta.color : "#9B5DE0" } : undefined}
              >
                <Icon size={12} />
                {c}
              </button>
            );
          })}
        </div>

        {/* Search + level filter */}
        <div className="flex items-center gap-3 mb-6 flex-wrap">
          <div className="flex items-center gap-2.5 flex-1 min-w-[220px] bg-white dark:bg-[#171933] border border-gray-200 dark:border-white/10 rounded-xl px-3.5 py-2.5">
            <Search size={15} className="text-gray-400 shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Video nomi bo'yicha qidirish..."
              className="w-full text-sm outline-none bg-transparent text-[#1E1B4B] dark:text-white placeholder-gray-400"
            />
          </div>
          <div className="relative">
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="appearance-none text-sm font-semibold text-[#1E1B4B] dark:text-white bg-white dark:bg-[#171933] border border-gray-200 dark:border-white/10 rounded-xl pl-4 pr-9 py-2.5 outline-none"
            >
              {LEVEL_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <div className="w-14 h-14 rounded-full bg-gray-100 dark:bg-white/5 flex items-center justify-center mb-3">
              <Video size={22} className="text-gray-300 dark:text-gray-600" />
            </div>
            <p className="text-sm text-gray-400">
              {tab === "saved" ? "Hali hech narsa saqlamagansiz." : "Hech narsa topilmadi."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((video, i) => (
              <VideoCard
                key={video.id}
                video={video}
                index={i}
                bookmarked={bookmarks.includes(video.id)}
                onToggleBookmark={toggleBookmark}
                onPlay={setActiveVideo}
              />
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {activeVideo && <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />}
      </AnimatePresence>
    </>
  );
}