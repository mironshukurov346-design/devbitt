"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send, Loader2 } from "lucide-react";

const GREETING = {
  role: "assistant",
  text: "Salom! Men DevBit yordamchisiman.  darslar haqida savolingiz bo'lsa, bemalol so'rang.",
};

export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    function handleOpenRequest(e) {
      setOpen(true);
      const prefill = e?.detail?.prefill;
      if (prefill) setInput(prefill);
    }
    window.addEventListener("devbit:open-chat", handleOpenRequest);
    return () => window.removeEventListener("devbit:open-chat", handleOpenRequest);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  async function send() {
    const text = input.trim();
    if (!text || loading) return;

    const nextMessages = [...messages, { role: "user", text }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      if (!res.ok) throw new Error("request_failed");
      const data = await res.json();
      if (!data.reply) throw new Error("empty");
      setMessages((prev) => [...prev, { role: "assistant", text: data.reply }]);
    } catch {
      setError("Javob kelmadi, birozdan keyin qayta urinib ko'ring.");
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-40 w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
        style={{ background: "linear-gradient(135deg, #CE82FF, #9B5DE0)" }}
        aria-label="AI yordamchi"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="x" initial={{ rotate: -45, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 45, opacity: 0 }}>
              <X size={22} className="text-white" />
            </motion.span>
          ) : (
            <motion.span key="s" initial={{ rotate: 45, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -45, opacity: 0 }}>
              <Sparkles size={22} className="text-white" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-0 right-0 lg:bottom-24 lg:right-6 z-40 w-full h-[100dvh] lg:h-[520px] lg:w-[360px] lg:rounded-2xl bg-white dark:bg-[#171933] border border-gray-200 dark:border-white/10 shadow-2xl flex flex-col overflow-hidden"
          >
            <div
              className="flex items-center gap-2.5 px-4 py-3.5 shrink-0"
              style={{ background: "linear-gradient(135deg, #CE82FF, #9B5DE0)" }}
            >
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <Sparkles size={16} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-extrabold text-white leading-tight">DevBit AI</p>
                <p className="text-[11px] text-white/80 leading-tight">HTML/CSS bo'yicha yordamchi</p>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white lg:hidden">
                <X size={20} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] text-[13px] leading-snug px-3.5 py-2.5 rounded-2xl ${
                      m.role === "user"
                        ? "bg-[#1E1B4B] text-white rounded-br-sm"
                        : "bg-gray-100 dark:bg-white/10 text-[#1E1B4B] dark:text-gray-100 rounded-bl-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 dark:bg-white/10 px-3.5 py-2.5 rounded-2xl rounded-bl-sm flex items-center gap-1.5">
                    <Loader2 size={14} className="animate-spin text-gray-400" />
                    <span className="text-[12px] text-gray-400">yozmoqda...</span>
                  </div>
                </div>
              )}
              {error && <p className="text-[11px] text-red-500 text-center">{error}</p>}
            </div>

            <div className="p-3 border-t border-gray-100 dark:border-white/5 shrink-0 flex items-end gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Savolingizni yozing..."
                rows={1}
                className="flex-1 resize-none text-[13px] px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 dark:bg-white/5 dark:text-white outline-none focus:border-[#9B5DE0] max-h-24"
              />
              <button
                onClick={send}
                disabled={loading || !input.trim()}
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 disabled:opacity-40"
                style={{ background: "linear-gradient(135deg, #CE82FF, #9B5DE0)" }}
              >
                <Send size={16} className="text-white" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}