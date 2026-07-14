"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import TopBar from "@/components/TopBar";
import RightPanel from "@/components/RightPanel";
import UnitBanner from "@/components/UnitBanner";
import PathNode from "@/components/PathNode";
import { useApp } from "@/lib/store";

function PathSkeleton() {
  return (
    <div className="w-full max-w-md flex flex-col items-center gap-6 animate-pulse">
      <div className="w-full h-20 rounded-2xl bg-gray-200 dark:bg-white/5" />
      {[0, 1, 2].map((i) => (
        <div key={i} className="w-16 h-16 rounded-full bg-gray-200 dark:bg-white/5" />
      ))}
    </div>
  );
}

export default function LearnPage() {
  const router = useRouter();
  const { completedSet, hydrated } = useApp();
  const [course, setCourse] = useState(null);
  const [openUnit, setOpenUnit] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/lessons")
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        setCourse(data.course);
      })
      .catch(() => {
        if (!cancelled) setCourse(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Once course + progress are ready, auto-open the unit containing the next active lesson.
  useEffect(() => {
    if (!course || !hydrated || openUnit !== null) return;
    const flat = course.units.flatMap((u) => u.lessons.map((l) => ({ ...l, unitId: u.id })));
    const firstIncomplete = flat.find((l) => !completedSet.has(l.id));
    setOpenUnit(firstIncomplete ? firstIncomplete.unitId : course.units[0]?.id);
  }, [course, hydrated, completedSet, openUnit]);

  if (!course) {
    return (
      <>
        <TopBar />
        <div className="flex justify-center px-6 py-10">
          <PathSkeleton />
        </div>
      </>
    );
  }

  const flatLessons = course.units.flatMap((u) => u.lessons.map((l) => ({ ...l, unitId: u.id })));
  const firstIncompleteIdx = flatLessons.findIndex((l) => !completedSet.has(l.id));

  function statusFor(globalIdx) {
    if (completedSet.has(flatLessons[globalIdx].id)) return "done";
    if (globalIdx === firstIncompleteIdx) return "active";
    if (firstIncompleteIdx === -1) return "done";
    return globalIdx < firstIncompleteIdx ? "done" : "locked";
  }

  let cum = 0;
  const unitStarts = course.units.map((u) => {
    const start = cum;
    cum += u.lessons.length;
    return start;
  });

  return (
    <>
      <TopBar />
      <div className="flex">
        <div className="flex-1 min-w-0 flex justify-center px-6 py-10">
          <div className="flex flex-col items-center w-full max-w-md">
            <div className="w-full mb-8">
              <h1 className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white">{course.title}</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{course.description}</p>
            </div>

            {course.units.map((unit, unitIdx) => {
              const unitStartIdx = unitStarts[unitIdx];
              const doneInUnit = unit.lessons.filter((l) => completedSet.has(l.id)).length;
              const isOpen = openUnit === unit.id;

              return (
                <div key={unit.id} className="w-full flex flex-col items-center mb-4">
                  <UnitBanner
                    unit={unit}
                    unitIndex={unitIdx}
                    done={doneInUnit}
                    total={unit.lessons.length}
                    isOpen={isOpen}
                    onToggle={() => setOpenUnit(isOpen ? null : unit.id)}
                  />

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="w-full overflow-hidden"
                      >
                        <div className="relative flex flex-col items-center gap-8 pt-10 pb-4">
                          <div className="absolute top-0 bottom-0 w-1 rounded-full bg-gray-100 dark:bg-white/5 -z-10" />
                          {unit.lessons.map((lesson, li) => {
                            const globalIdx = unitStartIdx + li;
                            const status = statusFor(globalIdx);
                            return (
                              <PathNode
                                key={lesson.id}
                                lesson={lesson}
                                index={globalIdx}
                                status={status}
                                color={unit.color}
                                colorDark={unit.colorDark}
                                onSelect={() => router.push(`/lesson/${lesson.id}`)}
                              />
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            <div className="mt-6 text-center text-sm text-gray-400 font-semibold">
              Ko'proq bo'limlar tez orada qo'shiladi 🚀
            </div>
          </div>
        </div>
        <RightPanel />
      </div>
    </>
  );
}
