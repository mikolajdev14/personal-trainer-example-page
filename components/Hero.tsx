"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowDownRightIcon } from "@phosphor-icons/react";
import { Button } from "@/components/Button";
import { CONTACT_CTA, hero } from "@/lib/content";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Slow drift on the photograph as the page scrolls. Depth cue, driven by a motion
  // value so nothing re-renders per frame.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate min-h-[calc(100dvh-4.5rem)] overflow-hidden"
    >
      <motion.div
        aria-hidden={false}
        style={reduce ? undefined : { y: imageY, scale: imageScale }}
        className="absolute inset-0 -z-20"
      >
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Scrim. The hero is a photographic surface in both appearances, so its
          label colours are fixed to bone rather than following the theme token. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/55 to-black/30"
      />

      <motion.div
        style={reduce ? undefined : { opacity: contentOpacity }}
        className="container-shell relative flex min-h-[calc(100dvh-4.5rem)] flex-col justify-end pb-14 pt-24 sm:pb-20 lg:pb-24"
      >
        <h1 className="display-xl max-w-[16ch] text-[#F4F4F1]">
          {hero.headline.map((line, index) => (
            /* Anton's accents sit above cap height, so the mask box is padded out
               top and bottom and pulled back by an equal margin. Without this,
               overflow-hidden clips the acute off "KTÓRA" and the comma tail. */
            <span
              key={line}
              className="-mt-[0.2em] -mb-[0.26em] block overflow-hidden pb-[0.26em] pt-[0.2em]"
            >
              <motion.span
                className="block"
                initial={reduce ? false : { y: "130%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 1,
                  delay: 0.15 + index * 0.11,
                  ease: EASE,
                }}
              >
                {index === hero.headline.length - 1 ? (
                  <>
                    {line}
                    <span className="text-accent">.</span>
                  </>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
          className="mt-8 max-w-[46ch] text-base leading-relaxed text-[#F4F4F1]/75 sm:text-lg"
        >
          {hero.lede}
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.62, ease: EASE }}
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
        >
          <Button href="#kontakt" variant="primary" className="w-full sm:w-auto">
            {CONTACT_CTA}
          </Button>
          <a
            href="#metamorfozy"
            className="group inline-flex min-h-[3rem] items-center justify-center gap-3 whitespace-nowrap border border-white/30 px-6 py-3 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[#F4F4F1] transition-colors duration-300 hover:border-white hover:bg-white hover:text-black motion-reduce:transition-none sm:text-xs"
          >
            Zobacz metamorfozy
            <ArrowDownRightIcon
              size={15}
              weight="light"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transition-none"
            />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
