"use client";

import type { MouseEvent as ReactMouseEvent } from "react";
import { useCallback, useState } from "react";
import { navLinks } from "@/lib/content";
import { Button } from "@/components/Button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { scheduleScrollToHashHref } from "@/lib/hash-nav";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleHashLinkClick = useCallback(
    (event: ReactMouseEvent<HTMLAnchorElement>) => {
      const href = event.currentTarget.getAttribute("href");
      if (!href?.startsWith("#")) {
        return;
      }

      event.preventDefault();

      scheduleScrollToHashHref(href, {
        afterLayout: isMenuOpen ? () => setIsMenuOpen(false) : undefined,
      });
    },
    [isMenuOpen],
  );

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-[color:rgb(250_250_249_/0.88)] shadow-[0_1px_0_rgb(28_25_23_/0.04)] backdrop-blur-xl dark:border-stone-800/80 dark:bg-[rgb(12_10_9_/0.88)] dark:shadow-[0_1px_0_rgb(255_255_255_/0.04)]">
      <div className="container-shell flex h-[4.25rem] items-center justify-between gap-3 sm:gap-4">
        <a
          href="#home"
          onClick={handleHashLinkClick}
          className="font-display text-[1rem] font-medium tracking-tight text-stone-900 transition-colors hover:text-orange-900 sm:text-[1.15rem] dark:text-stone-100 dark:hover:text-orange-400"
        >
          CoachMate
        </a>

        <nav
          aria-label="Nawigacja główna"
          className="hidden items-center gap-1 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleHashLinkClick}
              className="group relative px-3 py-2 text-sm font-medium text-stone-600 transition-colors hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-50"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 -bottom-px h-px origin-left scale-x-0 bg-gradient-to-r from-orange-700/0 via-orange-700/80 to-orange-700/0 transition-transform duration-300 ease-out group-hover:scale-x-100 dark:from-orange-400/0 dark:via-orange-400/80 dark:to-orange-400/0"
              />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button
            href="#formularz-kontaktowy"
            variant="primary"
            onClick={handleHashLinkClick}
          >
            Umów konsultację
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={isMenuOpen ? "Zamknij menu" : "Otwórz menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-800 transition hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {isMenuOpen ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M5 7h14M5 12h14M5 17h14" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <nav
          aria-label="Nawigacja mobilna"
          className="border-t border-stone-200 bg-stone-50/95 px-0 py-3 backdrop-blur-md dark:border-stone-800 dark:bg-stone-950/95 lg:hidden"
        >
          <div className="container-shell flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleHashLinkClick}
                className="min-h-[2.75rem] rounded-lg px-3 py-2.5 text-sm font-medium text-stone-700 transition hover:bg-white hover:text-stone-950 dark:text-stone-300 dark:hover:bg-stone-900 dark:hover:text-white sm:min-h-0 sm:py-2.5"
              >
                {link.label}
              </a>
            ))}
            <Button
              href="#formularz-kontaktowy"
              className="mt-3 w-full"
              variant="primary"
              onClick={handleHashLinkClick}
            >
              Umów konsultację
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
