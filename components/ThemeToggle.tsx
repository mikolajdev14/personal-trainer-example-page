"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "@phosphor-icons/react";

const THEME_KEY = "coachmate-theme";

/** The root class is the source of truth; it is set pre-paint in layout.tsx. */
const subscribe = (onStoreChange: () => void) => {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
};

const getSnapshot = () => document.documentElement.classList.contains("dark");

export function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, () => false);

  const toggleTheme = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    } catch {
      // Storage can be blocked. The toggle still works for this session.
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Przełącz motyw jasny i ciemny"
      aria-pressed={isDark}
      className="inline-flex h-11 w-11 items-center justify-center border border-hairline text-fg-muted transition-colors duration-300 hover:border-hairline-strong hover:text-fg motion-reduce:transition-none"
    >
      {isDark ? (
        <SunIcon size={18} weight="light" aria-hidden="true" />
      ) : (
        <MoonIcon size={18} weight="light" aria-hidden="true" />
      )}
    </button>
  );
}
