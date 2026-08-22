"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { ArrowsHorizontalIcon } from "@phosphor-icons/react";
import { transformations } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Before/after comparison the visitor drags. The reveal is the point of the
 * section, so the interaction carries the content instead of decorating it.
 *
 * The transparent range input on top provides pointer dragging, keyboard arrows
 * and a screen-reader value in one native control. The visible handle and the
 * clip are driven by a motion value, so dragging never re-renders React.
 */
export function Transformations() {
  const [activeIndex, setActiveIndex] = useState(0);
  const rangeRef = useRef<HTMLInputElement>(null);

  const position = useMotionValue(50);
  const clipPath = useTransform(position, (p) => `inset(0 ${100 - p}% 0 0)`);
  const handleLeft = useTransform(position, (p) => `${p}%`);

  const active = transformations[activeIndex];

  const selectPerson = (index: number) => {
    setActiveIndex(index);
    position.set(50);
    if (rangeRef.current) {
      rangeRef.current.value = "50";
    }
  };

  return (
    <section id="metamorfozy" className="section-spacing border-t border-hairline">
      <div className="container-shell">
        <h2 className="display-lg max-w-[13ch] text-fg">
          Przeciągnij i zobacz
        </h2>

        {/* Affordance hint sits with the control it describes, not beside the headline. */}
        <p className="meta mt-10 flex items-center gap-2">
          <ArrowsHorizontalIcon size={16} weight="light" aria-hidden="true" />
          Suwak porównuje przed i po
        </p>

        <div className="mt-4 grid gap-px bg-[color:var(--hairline)] lg:grid-cols-12">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="group relative aspect-[4/3] select-none overflow-hidden bg-ink-2 sm:aspect-[16/11] lg:col-span-9"
          >
            <Image
              src={active.afterImage}
              alt={`${active.name} po metamorfozie`}
              fill
              sizes="(max-width: 1024px) 100vw, 70vw"
              className="object-cover object-center"
            />

            <motion.div
              style={{ clipPath }}
              className="absolute inset-0 will-change-[clip-path]"
            >
              <Image
                src={active.beforeImage}
                alt={`${active.name} przed metamorfozą`}
                fill
                sizes="(max-width: 1024px) 100vw, 70vw"
                className="object-cover object-center"
              />
            </motion.div>

            <p className="absolute left-0 top-0 z-10 bg-black/75 px-3 py-2 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-white">
              Przed
            </p>
            <p className="absolute right-0 top-0 z-10 bg-accent px-3 py-2 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-accent-ink">
              Po
            </p>

            <motion.div
              aria-hidden="true"
              style={{ left: handleLeft }}
              className="absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-accent"
            >
              <span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-accent text-accent-ink outline-offset-2 group-has-[:focus-visible]:outline group-has-[:focus-visible]:outline-2 group-has-[:focus-visible]:outline-[#F4F4F1]">
                <ArrowsHorizontalIcon size={18} weight="bold" />
              </span>
            </motion.div>

            <input
              ref={rangeRef}
              type="range"
              min={0}
              max={100}
              step={0.1}
              defaultValue={50}
              onInput={(event) =>
                position.set(Number(event.currentTarget.value))
              }
              aria-label={`Porównanie przed i po: ${active.name}`}
              className="absolute inset-0 z-20 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0 focus-visible:outline-none"
            />
          </motion.div>

          <div className="flex flex-col bg-ink lg:col-span-3">
            {transformations.map((person, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={person.name}
                  type="button"
                  onClick={() => selectPerson(index)}
                  aria-pressed={isActive}
                  className={cn(
                    "flex-1 border-b border-hairline p-6 text-left transition-colors duration-300 last:border-b-0 motion-reduce:transition-none sm:p-8",
                    isActive
                      ? "bg-accent text-accent-ink"
                      : "text-fg hover:bg-ink-2",
                  )}
                >
                  <p className="display-md">{person.name}</p>
                  <p
                    className={cn(
                      "mt-3 text-sm leading-relaxed",
                      isActive ? "text-accent-ink/75" : "text-fg-muted",
                    )}
                  >
                    {person.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
