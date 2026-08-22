"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { processSteps } from "@/lib/content";
import { useMediaQuery } from "@/lib/use-media-query";
import { cn } from "@/lib/utils";

interface StepCardProps {
  index: number;
  total: number;
  title: string;
  description: string;
  stackable: boolean;
}

/**
 * One step of the sticky stack. The card pins at the top of the viewport and
 * recedes as the next one arrives, so the sequence reads as a sequence rather
 * than three cards in a row. Progress comes from the non-sticky runway wrapper.
 */
function StepCard({
  index,
  total,
  title,
  description,
  stackable,
}: StepCardProps) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const isLast = index === total - 1;

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.35]);
  const animate = stackable && !isLast;

  const isAccent = index === 1;

  return (
    <div
      ref={runwayRef}
      className={cn("md:h-[78vh]", isLast && "md:h-auto")}
    >
      <div
        className="md:sticky"
        style={{ top: `calc(7rem + ${index * 1.75}rem)` }}
      >
        <motion.article
          style={animate ? { scale, opacity } : undefined}
          className={cn(
            "flex min-h-[20rem] origin-top flex-col justify-between border border-hairline-strong p-8 sm:p-12 md:min-h-[26rem] lg:p-16",
            isAccent ? "bg-accent text-accent-ink" : "bg-ink-2 text-fg",
          )}
        >
          <p
            className={cn(
              "font-mono text-[0.6875rem] uppercase tracking-[0.16em]",
              isAccent ? "text-accent-ink/70" : "text-accent-text",
            )}
          >
            {String(index + 1).padStart(2, "0")}
          </p>

          <div className="mt-12">
            <h3 className="display-lg max-w-[14ch]">{title}</h3>
            <p
              className={cn(
                "mt-6 max-w-[52ch] text-base leading-relaxed sm:text-lg",
                isAccent ? "text-accent-ink/80" : "text-fg-muted",
              )}
            >
              {description}
            </p>
          </div>
        </motion.article>
      </div>
    </div>
  );
}

export function ProcessStack() {
  const reduce = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const stackable = isDesktop && !reduce;

  return (
    <section id="jak-to-dziala" className="section-spacing">
      <div className="container-shell">
        <h2 className="display-lg max-w-[16ch] text-fg">
          Trzy kroki, przewidywalny rezultat
        </h2>
        <p className="lede mt-6">
          Bez losowych treningów i przypadkowych diet. Działamy według
          sprawdzonego schematu.
        </p>

        <div className="mt-16 grid gap-6 md:mt-24 md:gap-0">
          {processSteps.map((step, index) => (
            <StepCard
              key={step.title}
              index={index}
              total={processSteps.length}
              title={step.title}
              description={step.description}
              stackable={stackable}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
