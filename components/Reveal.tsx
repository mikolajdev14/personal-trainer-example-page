"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({ children, className, delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const element = ref.current;
    if (!element) {
      return;
    }

    const timeoutIds = new Set<number>();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          return;
        }

        observer.disconnect();
        if (delayMs > 0) {
          const id = window.setTimeout(() => setVisible(true), delayMs);
          timeoutIds.add(id);
        } else {
          setVisible(true);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      timeoutIds.forEach((tid) => clearTimeout(tid));
    };
  }, [delayMs]);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-[850ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-150 motion-reduce:transition-none",
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
