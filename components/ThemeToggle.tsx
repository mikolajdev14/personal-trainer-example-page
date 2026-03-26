"use client";

import { useEffect } from "react";

const THEME_KEY = "coachmate-theme";

type ThemeMode = "light" | "dark";

export function ThemeToggle() {
  useEffect(() => {
    const storedTheme = localStorage.getItem(THEME_KEY) as ThemeMode | null;
    const preferredDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const nextTheme = storedTheme ?? (preferredDark ? "dark" : "light");

    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    localStorage.setItem(THEME_KEY, nextTheme);
  }, []);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    const nextTheme: ThemeMode = isDark ? "light" : "dark";
    localStorage.setItem(THEME_KEY, nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Przełącz motyw jasny i ciemny"
      className="rounded-lg border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
    >
      🌓
    </button>
  );
}
