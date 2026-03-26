"use client";

import { useState } from "react";
import { navLinks } from "@/lib/content";
import { Button } from "@/components/Button";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <a
          href="#home"
          className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white"
        >
          CoachMate
        </a>

        <nav
          aria-label="Nawigacja główna"
          className="hidden items-center gap-6 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button href="#formularz-kontaktowy" variant="primary">
            Umów konsultację
          </Button>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={isMenuOpen ? "Zamknij menu" : "Otwórz menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <span aria-hidden="true">{isMenuOpen ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <nav
          aria-label="Nawigacja mobilna"
          className="border-t border-slate-200 px-4 py-4 dark:border-slate-800 lg:hidden"
        >
          <div className="container-shell flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-2 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {link.label}
              </a>
            ))}
            <Button
              href="#formularz-kontaktowy"
              className="mt-2"
              variant="primary"
            >
              Umów konsultację
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
