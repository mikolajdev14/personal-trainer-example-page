"use client";

import type { MouseEvent as ReactMouseEvent } from "react";
import { useCallback, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import { CONTACT_CTA, navLinks } from "@/lib/content";
import { Button } from "@/components/Button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { scheduleScrollToHashHref } from "@/lib/hash-nav";

/** The wordmark already links home, so the desktop rail drops the Home item to stay on one line. */
const desktopLinks = navLinks.filter((link) => link.href !== "#home");

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();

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

  // Lock the page behind the overlay and allow Escape to dismiss it.
  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-ink/85 backdrop-blur-xl">
      <div className="container-shell flex h-[4.5rem] items-center justify-between gap-6">
        <a
          href="#home"
          onClick={handleHashLinkClick}
          className="font-display text-xl uppercase leading-none tracking-[-0.01em] text-fg transition-colors hover:text-accent-text sm:text-2xl"
        >
          Coach<span className="text-accent-text">mate</span>
        </a>

        <nav
          aria-label="Nawigacja główna"
          className="hidden items-center gap-7 lg:flex"
        >
          {desktopLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleHashLinkClick}
              className="group relative py-1 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-fg-muted transition-colors duration-300 hover:text-fg motion-reduce:transition-none"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button
            href="#kontakt"
            variant="primary"
            onClick={handleHashLinkClick}
            className="hidden lg:inline-flex"
          >
            {CONTACT_CTA}
          </Button>

          <button
            type="button"
            aria-label={isMenuOpen ? "Zamknij menu" : "Otwórz menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center border border-hairline text-fg transition-colors hover:border-hairline-strong motion-reduce:transition-none lg:hidden"
          >
            {isMenuOpen ? (
              <XIcon size={18} weight="light" aria-hidden="true" />
            ) : (
              <ListIcon size={18} weight="light" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Reading position. Feedback, not decoration. */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent"
      />

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.nav
            key="mobile-menu"
            aria-label="Nawigacja mobilna"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[4.5rem] bottom-0 z-40 overflow-y-auto border-t border-hairline bg-ink lg:hidden"
          >
            <div className="container-shell flex min-h-full flex-col justify-between py-10">
              <ul className="flex flex-col">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: reduce ? 0 : 0.06 + index * 0.045,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="border-b border-hairline"
                  >
                    <a
                      href={link.href}
                      onClick={handleHashLinkClick}
                      className="block py-5 font-display text-3xl uppercase leading-none text-fg transition-colors hover:text-accent-text motion-reduce:transition-none"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <Button
                href="#kontakt"
                variant="primary"
                onClick={handleHashLinkClick}
                className="mt-10 w-full"
              >
                {CONTACT_CTA}
              </Button>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
