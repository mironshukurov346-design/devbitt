"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { BookMarked, Search } from "lucide-react";
import TopBar from "@/components/TopBar";

const CATEGORY_STYLES = {
  html: { bg: "#E8F9E0", text: "#3F9302", darkBg: "#1C3410", darkText: "#8EE05B", label: "HTML" },
  css: { bg: "#E0F4FF", text: "#0B8FCB", darkBg: "#0E2A3A", darkText: "#6FCBFB", label: "CSS" },
};

function TermCard({ item, index }) {
  const style = CATEGORY_STYLES[item.category];
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.3) }}
      whileHover={{ y: -2 }}
      className="bg-white dark:bg-[#171933] border border-gray-200 dark:border-white/10 rounded-2xl p-5 hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="text-[16px] font-extrabold text-[#1E1B4B] dark:text-white">{item.term}</h3>
        <span
          className="text-[10px] font-extrabold px-2 py-1 rounded-full shrink-0"
          style={{ backgroundColor: style.bg, color: style.text }}
        >
          {style.label}
        </span>
      </div>
      <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">{item.short}</p>
      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-3">{item.explain}</p>
      {item.example && (
        <pre className="font-mono text-[12px] leading-relaxed bg-[#1E1B4B] dark:bg-black/40 rounded-lg px-3 py-2 overflow-x-auto text-gray-100">
          {item.example}
        </pre>
      )}
    </motion.div>
  );
}

export default function TermsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("/api/terms")
      .then((res) => res.json())
      .then(setData)
      .catch(() => setData({ terms: [], categories: [{ id: "all", label: "Barchasi" }] }));
  }, []);

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.terms.filter((t) => {
      const matchesCategory = category === "all" || t.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        t.term.toLowerCase().includes(q) ||
        t.short.toLowerCase().includes(q) ||
        t.explain.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [data, query, category]);

  return (
    <>
      <TopBar />
      <div className="max-w-4xl mx-auto px-10 py-10">
        <div className="flex items-center gap-2 mb-1">
          <BookMarked size={20} className="text-blue-500" />
          <h1 className="text-3xl font-extrabold text-[#1E1B4B] dark:text-white">Atamalar</h1>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
          HTML va CSS bo'yicha asosiy tushunchalar va ularning izohlari.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Atama qidirish..."
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 dark:bg-white/5 dark:text-white text-sm font-semibold text-[#1E1B4B] outline-none focus:border-gray-400 transition-colors"
            />
          </div>
          <div className="flex gap-2">
            {(data?.categories || [{ id: "all", label: "Barchasi" }]).map((c) => (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold border transition-colors ${
                  category === c.id
                    ? "bg-[#1E1B4B] border-[#1E1B4B] text-white"
                    : "border-gray-200 dark:border-white/10 text-gray-500 dark:text-gray-400 hover:border-gray-300"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {!data ? (
          <div className="grid sm:grid-cols-2 gap-4 animate-pulse">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-36 rounded-2xl bg-gray-100 dark:bg-white/5" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-16">Hech narsa topilmadi.</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {filtered.map((item, i) => (
              <TermCard key={item.term} item={item} index={i} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
