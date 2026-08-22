"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { trustMetrics } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Splits "380+" into 380 and "+" so the digits can count and the suffix stays put. */
function splitMetric(value: string) {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) {
    return { target: null as number | null, suffix: value };
  }
  return { target: Number(match[1]), suffix: match[2] };
}

function Metric({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const { target, suffix } = splitMetric(value);

  const count = useMotionValue(0);
  const display = useTransform(count, (latest) => Math.round(latest).toString());

  // The count draws the eye to the proof number as it enters. Reduced motion gets
  // the final value immediately.
  useEffect(() => {
    if (target === null || !inView) {
      return;
    }

    if (reduce) {
      count.set(target);
      return;
    }

    const controls = animate(count, target, {
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1],
    });
    return () => controls.stop();
  }, [count, inView, reduce, target]);

  return (
    <div ref={ref} className="py-8 sm:py-10">
      <p className="font-display text-5xl uppercase leading-none tracking-tight text-fg sm:text-6xl lg:text-7xl">
        {target === null ? (
          value
        ) : (
          <>
            <motion.span>{display}</motion.span>
            <span className="text-accent-text">{suffix}</span>
          </>
        )}
      </p>
      <p className="meta mt-4 max-w-[22ch]">{label}</p>
    </div>
  );
}

export function StatRail() {
  return (
    <section aria-label="Wskaźniki zaufania" className="border-b border-hairline">
      <div className="container-shell grid sm:grid-cols-3">
        {trustMetrics.map((metric, index) => (
          <div
            key={metric.label}
            className={cn(
              index > 0 && "border-t border-hairline sm:border-l sm:border-t-0 sm:pl-8 lg:pl-12",
              index < trustMetrics.length - 1 && "sm:pr-8 lg:pr-12",
            )}
          >
            <Metric value={metric.value} label={metric.label} />
          </div>
        ))}
      </div>
    </section>
  );
}
