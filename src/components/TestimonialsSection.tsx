"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  const current = TESTIMONIALS[index];

  return (
    <section className="border-t border-white/10 bg-obsidian py-24 text-ink-light md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-light-muted">
            Partner Voices
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-ink-light transition-colors hover:border-accent hover:bg-accent hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-ink-light transition-colors hover:border-accent hover:bg-accent hover:text-white cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-14 min-h-[240px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.author}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl"
            >
              <blockquote className="font-display text-2xl font-bold leading-[1.2] tracking-tight text-ink-light md:text-4xl lg:text-5xl">
                “{current.quote}”
              </blockquote>

              <div className="mt-10 flex items-center gap-4">
                <div className="h-px w-10 bg-accent" />
                <div>
                  <p className="font-display text-base font-bold text-ink-light">
                    {current.author}
                  </p>
                  <p className="font-mono text-xs uppercase tracking-wider text-ink-light-muted">
                    {current.role} — {current.company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
