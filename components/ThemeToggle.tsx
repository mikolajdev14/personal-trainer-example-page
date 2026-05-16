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
      className="group relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200/90 bg-white/80 text-stone-700 backdrop-blur-sm transition-colors duration-300 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900/70 dark:text-stone-100 dark:hover:bg-stone-800"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-[1.125rem] w-[1.125rem] rotate-0 scale-100 transition-[transform,opacity] duration-300 dark:-rotate-90 dark:scale-0 dark:opacity-0"
        aria-hidden="true"
        fill="none"
        strokeWidth="1.75"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          d="M12 3.5v1.65M12 18.85v1.65M20.25 12h-1.65M5.4 12H3.75M17.92 6.09l-1.17 1.17M7.26 17.74l-1.17 1.17M17.92 17.92l-1.17-1.17M7.26 7.26 6.09 6.09"
        />
        <circle cx="12" cy="12" r="3.95" strokeLinecap="round" />
      </svg>

      <svg
        viewBox="0 0 24 24"
        className="absolute h-[1.125rem] w-[1.125rem] rotate-90 scale-0 opacity-0 transition-[transform,opacity] duration-300 dark:rotate-0 dark:scale-100 dark:opacity-100"
        aria-hidden="true"
        fill="none"
        strokeWidth="1.75"
        stroke="currentColor"
      >
        <path
          strokeLinejoin="round"
          strokeLinecap="round"
          d="M20.53 13.73a8.55 8.55 0 0 1-10.93 9.62 8.61 8.61 0 0 1-6.5-10.07 8.55 8.55 0 0 1 7.14-7.14 1.5 1.5 0 0 1 1.95 1.43c-.05 3.71 2.35 7.06 6.06 8.54a1.5 1.5 0 0 1 .28 1.62z"
        />
      </svg>
    </button>
  );
}
