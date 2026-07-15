"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X, Check, ChevronRight, Gem, Sparkles, Loader2 } from "lucide-react";
import { findLessonById } from "@/data/lessons";
import { useApp } from "@/lib/store";
import CodeBlock from "@/components/CodeBlock";

const CONFETTI_COLORS = ["#58CC02", "#1CB0F6", "#FF9600", "#CE82FF", "#FF4B4B", "#FFC800"];

function Confetti() {
  const pieces = Array.from({ length: 24 });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((_, i) => {
        const x = Math.random() * 100;
        const delay = Math.random() * 0.3;
        const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
        return (
          <motion.span
            key={i}
            initial={{ top: "-5%", left: `${x}%`, opacity: 1, rotate: 0 }}
            animate={{ top: "105%", opacity: 0, rotate: 360 }}
            transition={{ duration: 1.6 + Math.random(), delay, ease: "easeIn" }}
            className="absolute w-2 h-2 rounded-sm"
            style={{ backgroundColor: color }}
          />
        );
      })}
    </div>
  );
}

export default function LessonPage({ params }) {
  const router = useRouter();
  const found = findLessonById(params.lessonId);
  const { hearts, loseHeart, resetHearts, completeLesson } = useApp();

  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);

  const [aiExplanation, setAiExplanation] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState(null);

  if (!found) {
    return (
      <div className="max-w-md mx-auto px-6 pt-24 text-center">
        <p className="text-gray-500 dark:text-gray-400">Dars topilmadi.</p>
        <button onClick={() => router.push("/")} className="mt-4 text-sm font-bold text-[#58CC02]">
          O'rganishga qaytish
        </button>
      </div>
    );
  }

  const { lesson, unit } = found;
  const question = lesson.questions[qIndex];
  const isLast = qIndex === lesson.questions.length - 1;
  const progressPct = Math.round((qIndex / lesson.questions.length) * 100);

  function submit() {
    if (selected === null) return;
    const isRight = selected === question.answer;
    setFeedback(isRight ? "correct" : "wrong");
    if (isRight) setCorrectCount((c) => c + 1);
    else loseHeart();
  }

  async function explainWithAI() {
    setAiLoading(true);
    setAiError(null);
    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: question.prompt,
          code: question.code,
          wrongAnswer: question.options[selected],
          correctAnswer: question.options[question.answer],
        }),
      });
      if (!res.ok) throw new Error("request_failed");
      const data = await res.json();
      if (!data.explanation) throw new Error("empty");
      setAiExplanation(data.explanation);
    } catch {
      setAiError("Tushuntirishni olib bo'lmadi, birozdan keyin qayta urinib ko'ring.");
    } finally {
      setAiLoading(false);
    }
  }

  function next() {
    setSelected(null);
    setFeedback(null);
    setAiExplanation(null);
    setAiError(null);
    if (isLast) {
      completeLesson({ lessonId: lesson.id, correctCount, total: lesson.questions.length });
      setDone(true);
    } else {
      setQIndex((i) => i + 1);
    }
  }

  function exit() {
    resetHearts();
    router.push("/");
  }

  if (hearts === 0 && !done) {
    return (
      <div className="max-w-md mx-auto px-6 pt-24 text-center">
        <Heart size={40} className="mx-auto mb-4 text-red-400" />
        <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white mb-2">Yuraklaringiz tugadi</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
          Bu dars uchun urinishlaringiz tugadi. Biroz dam oling va qaytadan urinib ko'ring.
        </p>
        <button
          onClick={exit}
          className="inline-flex items-center gap-2 text-sm font-semibold bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-[#1E1B4B] dark:text-white px-5 py-2.5 rounded-xl hover:border-gray-300 transition-colors"
        >
          Darslarga qaytish
        </button>
      </div>
    );
  }

  if (done) {
    const xpEarned = correctCount * 10;
    return (
      <div className="relative max-w-md mx-auto px-6 pt-20 text-center overflow-hidden">
        <Confetti />
        <motion.div
          initial={{ scale: 0.6, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 16 }}
          className="w-16 h-16 mx-auto mb-5 rounded-2xl flex items-center justify-center"
          style={{ backgroundColor: unit.color }}
        >
          <Check size={28} className="text-white" />
        </motion.div>
        <h2 className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white mb-6">Dars tugallandi!</h2>
        <div className="flex justify-center gap-10 mb-10">
          <div>
            <p className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white">
              {correctCount}/{lesson.questions.length}
            </p>
            <p className="text-xs text-gray-400 mt-1 font-semibold">TO'G'RI</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-blue-500 flex items-center gap-1 justify-center">
              <Gem size={18} fill="#3B82F6" />+{xpEarned}
            </p>
            <p className="text-xs text-gray-400 mt-1 font-semibold">GEM OLINDI</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => router.push("/")}
          className="w-full text-sm font-bold text-white py-3.5 rounded-xl"
          style={{ backgroundColor: unit.color }}
        >
          Davom etish
        </motion.button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-6 pt-8 pb-10">
      <div className="flex items-center gap-3 mb-8">
        <button onClick={exit} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 shrink-0">
          <X size={22} />
        </button>
        <div className="flex-1 h-3 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
          <motion.div
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.4 }}
            className="h-full rounded-full"
            style={{ backgroundColor: unit.color }}
          />
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <Heart size={16} className="text-red-500" fill="#EF4444" />
          <span className="text-sm font-bold text-gray-700 dark:text-gray-200">{hearts}</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={qIndex}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.2 }}
        >
          <p className="text-xs font-semibold text-gray-400 mb-2">
            {unit.title} / {lesson.title}
          </p>
          <h3 className="text-[19px] text-[#1E1B4B] dark:text-white font-bold mb-5 leading-snug">{question.prompt}</h3>

          <CodeBlock code={question.code} />

          <div className="flex flex-col gap-2.5 mb-6">
            {question.options.map((opt, i) => {
              const isChosen = selected === i;
              const isAnswer = i === question.answer;
              let stateClasses = "border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 hover:border-gray-300";
              if (feedback && isChosen && feedback === "correct") {
                stateClasses = "border-green-500 bg-green-50 dark:bg-green-500/10";
              } else if (feedback && isChosen && feedback === "wrong") {
                stateClasses = "border-red-400 bg-red-50 dark:bg-red-500/10";
              } else if (feedback && isAnswer) {
                stateClasses = "border-green-500 bg-green-50 dark:bg-green-500/10";
              } else if (isChosen && !feedback) {
                stateClasses = "border-[#58CC02] bg-[#F0FCE8] dark:bg-[#1C3410]";
              }
              return (
                <motion.button
                  key={i}
                  disabled={!!feedback}
                  onClick={() => setSelected(i)}
                  animate={feedback === "wrong" && isChosen ? { x: [0, -8, 8, -6, 6, 0] } : {}}
                  transition={{ duration: 0.4 }}
                  whileHover={!feedback ? { scale: 1.01 } : {}}
                  whileTap={!feedback ? { scale: 0.98 } : {}}
                  className={`text-left font-mono text-[13px] text-[#1E1B4B] dark:text-gray-100 px-4 py-3 rounded-xl border-2 transition-colors ${stateClasses}`}
                >
                  {opt}
                </motion.button>
              );
            })}
          </div>

          {feedback && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex flex-col gap-1 mb-3 px-4 py-3 rounded-xl text-sm font-semibold ${
                feedback === "correct" ? "bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400" : "bg-red-50 dark:bg-red-500/10 text-red-500"
              }`}
            >
              <div className="flex items-center gap-2">
                {feedback === "correct" ? <Check size={16} /> : <X size={16} />}
                {feedback === "correct" ? "To'g'ri!" : `Javob: ${question.options[question.answer]}`}
              </div>
              {question.explain && <p className="text-xs font-normal opacity-90 leading-snug">{question.explain}</p>}
            </motion.div>
          )}

          {feedback === "wrong" && !aiExplanation && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={explainWithAI}
              disabled={aiLoading}
              className="w-full flex items-center justify-center gap-1.5 text-xs font-bold text-violet-600 dark:text-violet-300 bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 py-2.5 rounded-xl mb-5 disabled:opacity-60"
            >
              {aiLoading ? (
                <>
                  <Loader2 size={13} className="animate-spin" />
                  Tushuntirilmoqda...
                </>
              ) : (
                <>
                  <Sparkles size={13} />
                  AI'dan tushuntirish so'rash
                </>
              )}
            </motion.button>
          )}

          {aiExplanation && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2.5 mb-5 px-4 py-3 rounded-xl bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20"
            >
              <Sparkles size={14} className="text-violet-500 shrink-0 mt-0.5" />
              <p className="text-xs text-violet-700 dark:text-violet-200 leading-snug">{aiExplanation}</p>
            </motion.div>
          )}

          {aiError && (
            <p className="text-xs text-red-500 mb-5 text-center">{aiError}</p>
          )}

          {!feedback ? (
            <motion.button
              whileHover={selected !== null ? { scale: 1.01 } : {}}
              whileTap={selected !== null ? { scale: 0.98 } : {}}
              onClick={submit}
              disabled={selected === null}
              className="w-full text-sm font-bold text-white py-3.5 rounded-xl transition-colors disabled:bg-gray-200 dark:disabled:bg-white/10 disabled:text-gray-400"
              style={{ backgroundColor: selected === null ? undefined : unit.color }}
            >
              Tekshirish
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={next}
              className="w-full flex items-center justify-center gap-1.5 text-sm font-bold text-white py-3.5 rounded-xl bg-[#1E1B4B]"
            >
              {isLast ? "Yakunlash" : "Davom etish"}
              <ChevronRight size={16} />
            </motion.button>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}