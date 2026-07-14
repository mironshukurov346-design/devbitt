"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { START_HEARTS } from "@/data/lessons";

const AppContext = createContext(null);

const STORAGE_KEY = "devbit_state_v1";

const DEFAULT_STATE = {
  user: null, // { name, email, initial, color }
  gems: 20,
  streak: 4,
  hearts: START_HEARTS,
  xp: 0,
  completed: [], // lesson id's
  league: "Oltin liga",
  joined: null,
  darkMode: false,
  notifications: true,
  soundEffects: true,
};

function loadState() {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

export function AppProvider({ children }) {
  const [state, setState] = useState(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(loadState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore write errors (e.g. private mode)
    }
  }, [state, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.classList.toggle("dark", state.darkMode);
  }, [state.darkMode, hydrated]);

  const api = useMemo(
    () => ({
      ...state,
      hydrated,
      completedSet: new Set(state.completed),

      login(user) {
        setState((s) => ({
          ...s,
          user,
          joined: s.joined || new Date().toISOString(),
        }));
      },
      logout() {
        setState((s) => ({ ...s, user: null }));
      },
      updateUser(patch) {
        setState((s) => ({ ...s, user: { ...s.user, ...patch } }));
      },
      completeLesson({ lessonId, correctCount, total }) {
        setState((s) => {
          const alreadyDone = s.completed.includes(lessonId);
          const earnedGems = correctCount * 10;
          const earnedXp = correctCount * 10;
          return {
            ...s,
            completed: alreadyDone ? s.completed : [...s.completed, lessonId],
            gems: s.gems + earnedGems,
            xp: s.xp + earnedXp,
            hearts: START_HEARTS,
          };
        });
      },
      loseHeart() {
        setState((s) => ({ ...s, hearts: Math.max(0, s.hearts - 1) }));
      },
      resetHearts() {
        setState((s) => ({ ...s, hearts: START_HEARTS }));
      },
      toggleDarkMode() {
        setState((s) => ({ ...s, darkMode: !s.darkMode }));
      },
      toggleNotifications() {
        setState((s) => ({ ...s, notifications: !s.notifications }));
      },
      toggleSoundEffects() {
        setState((s) => ({ ...s, soundEffects: !s.soundEffects }));
      },
      resetProgress() {
        setState((s) => ({
          ...s,
          gems: 20,
          streak: 0,
          hearts: START_HEARTS,
          xp: 0,
          completed: [],
        }));
      },
    }),
    [state, hydrated]
  );

  return <AppContext.Provider value={api}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
