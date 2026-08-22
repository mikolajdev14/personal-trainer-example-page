"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PlusIcon } from "@phosphor-icons/react";
import { faqItems } from "@/lib/content";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const baseId = useId();

  return (
    <section id="faq" className="section-spacing border-t border-hairline bg-ink-2">
      <div className="container-shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className="display-lg max-w-[10ch] text-fg">Pytania</h2>
            <p className="lede mt-6 text-[0.9375rem]">
              Jeśli nie znajdziesz tu odpowiedzi, napisz przez formularz na dole
              strony.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ul className="border-t border-hairline">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${baseId}-panel-${index}`;
              const buttonId = `${baseId}-button-${index}`;

              return (
                <li key={item.question} className="border-b border-hairline">
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                    >
                      <span className="max-w-[38ch] text-lg leading-snug text-fg sm:text-xl">
                        {item.question}
                      </span>
                      <PlusIcon
                        size={20}
                        weight="light"
                        aria-hidden="true"
                        className={`mt-1 shrink-0 text-accent-text transition-transform duration-300 ease-out motion-reduce:transition-none ${
                          isOpen ? "rotate-45" : "rotate-0"
                        }`}
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="panel"
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={
                          reduce
                            ? { opacity: 1 }
                            : { height: "auto", opacity: 1 }
                        }
                        exit={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[62ch] pb-7 pr-10 text-[0.9375rem] leading-relaxed text-fg-muted">
                          {item.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
