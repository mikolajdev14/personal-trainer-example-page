"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { blogPosts } from "@/lib/content";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * Index of writing. The cursor-tracked preview gives each row its image without
 * turning the section into another card grid. Pointer coordinates live in motion
 * values, so tracking never re-renders; only entering and leaving a row sets state.
 */
export function Journal() {
  const listRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const canPreview = useMediaQuery("(min-width: 1024px) and (pointer: fine)");
  const previewEnabled = canPreview && !reduce;

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 220, damping: 28, mass: 0.6 });
  const y = useSpring(pointerY, { stiffness: 220, damping: 28, mass: 0.6 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!previewEnabled || !listRef.current) {
      return;
    }
    const bounds = listRef.current.getBoundingClientRect();
    pointerX.set(event.clientX - bounds.left);
    pointerY.set(event.clientY - bounds.top);
  };

  return (
    <section id="blog" className="section-spacing border-t border-hairline">
      <div className="container-shell">
        <h2 className="display-lg max-w-[16ch] text-fg">
          Poradniki treningowe i żywieniowe
        </h2>

        <div
          ref={listRef}
          onPointerMove={handlePointerMove}
          className="relative mt-14 border-t border-hairline"
        >
          {blogPosts.map((post, index) => (
            <article
              key={post.title}
              onPointerEnter={() => setHovered(index)}
              onPointerLeave={() =>
                setHovered((current) => (current === index ? null : current))
              }
              className="group grid gap-5 border-b border-hairline py-8 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[9rem_minmax(0,1fr)_9rem] lg:items-baseline lg:py-10"
            >
              <p className="meta text-accent-text">{post.category}</p>

              <div className="flex gap-5">
                {/* Touch and small screens get the image inline instead of a hover preview. */}
                <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-ink-2 sm:h-28 sm:w-24 lg:hidden">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="display-md max-w-[24ch] text-fg transition-colors duration-300 group-hover:text-accent-text motion-reduce:transition-none">
                    {post.title}
                  </h3>
                  <p className="mt-3 max-w-[54ch] text-[0.9375rem] leading-relaxed text-fg-muted">
                    {post.excerpt}
                  </p>
                  <p className="meta mt-4 lg:hidden">
                    {post.date}, {post.readTime}
                  </p>
                </div>
              </div>

              <p className="meta hidden text-right lg:block">
                {post.date}
                <br />
                {post.readTime}
              </p>
            </article>
          ))}

          {previewEnabled ? (
            <AnimatePresence>
              {hovered !== null ? (
                <motion.div
                  key={hovered}
                  aria-hidden="true"
                  style={{ x, y }}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute left-0 top-0 z-10 -ml-28 -mt-[9.5rem] h-[19rem] w-[14rem] overflow-hidden"
                >
                  <Image
                    src={blogPosts[hovered].image}
                    alt=""
                    fill
                    sizes="224px"
                    className="object-cover"
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>
          ) : null}
        </div>
      </div>
    </section>
  );
}
