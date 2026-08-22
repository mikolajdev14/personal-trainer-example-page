"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { testimonials } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduce = useReducedMotion();
  const active = testimonials[activeIndex];

  return (
    <section
      id="opinie"
      className="section-spacing border-t border-hairline bg-ink-2"
    >
      <div className="container-shell">
        <h2 className="display-lg max-w-[14ch] text-fg">
          Co mówią podopieczni
        </h2>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <ul className="border-t border-hairline">
              {testimonials.map((testimonial, index) => {
                const isActive = index === activeIndex;

                return (
                  <li key={testimonial.name} className="border-b border-hairline">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-pressed={isActive}
                      className="group flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span
                        className={cn(
                          "font-mono text-[0.6875rem] uppercase tracking-[0.16em] transition-colors duration-300 motion-reduce:transition-none",
                          isActive
                            ? "text-fg"
                            : "text-fg-muted group-hover:text-fg",
                        )}
                      >
                        {testimonial.name}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-px w-8 shrink-0 origin-right transition-transform duration-500 ease-out motion-reduce:transition-none",
                          isActive
                            ? "scale-x-100 bg-accent"
                            : "scale-x-50 bg-[color:var(--hairline-strong)] group-hover:scale-x-100",
                        )}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.figure
                key={active.name}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="font-display text-3xl uppercase leading-[1.28] tracking-tight text-accent-text sm:text-5xl">
                  {active.result}
                </p>

                <blockquote className="mt-8 max-w-[30ch] text-2xl leading-snug text-fg sm:text-3xl">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>

                <figcaption className="meta mt-8">{active.name}</figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
