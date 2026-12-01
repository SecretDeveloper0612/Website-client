"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/data";

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const current = PROCESS_STEPS[activeStep];

  return (
    <section
      id="process"
      className="bg-alabaster py-24 text-ink-dark md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-black/10 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-dark-muted">
              How We Work
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-6xl">
              From ambiguity to{" "}
              <span className="font-serif italic font-normal text-accent">
                clarity
              </span>
              .
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-dark-muted md:text-base">
            A structured, transparent sprint cadence designed to maintain
            creative momentum without sacrificing craft.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Step Selector */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {PROCESS_STEPS.map((item, idx) => {
              const isSelected = idx === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`group flex items-center justify-between rounded-2xl border p-6 text-left transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "border-ink-dark bg-ink-dark text-ink-light shadow-lg"
                      : "border-black/10 bg-transparent text-ink-dark hover:border-black/30"
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? "text-accent" : "text-ink-dark-muted"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span className="font-display text-xl font-bold tracking-tight">
                      {item.title}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-[11px] uppercase tracking-wider ${
                      isSelected ? "text-ink-light-muted" : "text-ink-dark-muted"
                    }`}
                  >
                    {item.duration}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Step Detail Card */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-black/10 bg-sand/70 p-8 md:p-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.step}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center justify-between border-b border-black/10 pb-6">
                    <span className="font-mono text-xs uppercase tracking-widest text-accent">
                      Phase {current.step}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-widest text-ink-dark-muted">
                      {current.duration}
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-3xl font-bold tracking-tight text-ink-dark md:text-4xl">
                    {current.title}
                  </h3>

                  <p className="mt-5 text-base leading-relaxed text-ink-dark-muted md:text-lg">
                    {current.description}
                  </p>

                  <div className="mt-10">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-ink-dark-muted mb-3">
                      Key Deliverables
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {current.artifacts.map((artifact) => (
                        <span
                          key={artifact}
                          className="rounded-full bg-ink-dark px-4 py-1.5 font-mono text-xs text-ink-light"
                        >
                          {artifact}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
