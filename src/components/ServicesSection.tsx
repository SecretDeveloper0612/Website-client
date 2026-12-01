"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".service-row", {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeService = SERVICES[activeIndex];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="bg-alabaster text-ink-dark py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-black/10 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-dark-muted">
              Capabilities &amp; Craft
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink-dark md:text-6xl">
              Built for brands that{" "}
              <span className="font-serif italic font-normal text-accent">
                refuse
              </span>{" "}
              to blend in.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-dark-muted md:text-base">
            We operate at the intersection of brand strategy, editorial
            direction, and precision front-end engineering.
          </p>
        </div>

        {/* Editorial Split: Interactive List + Sticky Visual Composition */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7 flex flex-col divide-y divide-black/10">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={service.id}
                  id={service.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className="service-row group cursor-pointer py-8 md:py-10 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-mono text-xs transition-colors ${
                          isActive ? "text-accent" : "text-ink-dark-muted"
                        }`}
                      >
                        {service.number}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl font-bold tracking-tight text-ink-dark transition-colors group-hover:text-accent md:text-4xl">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-sm font-medium text-ink-dark-muted">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`h-6 w-6 shrink-0 transition-all duration-300 ${
                        isActive
                          ? "text-accent translate-x-0.5 -translate-y-0.5"
                          : "text-ink-dark-muted/50"
                      }`}
                    />
                  </div>

                  <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink-dark-muted md:text-base pl-9">
                    {service.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2 pl-9">
                    {service.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-full border border-black/15 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-ink-dark/80"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>

                  {/* Mobile inline image */}
                  <div className="mt-6 overflow-hidden rounded-xl lg:hidden">
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Sticky Visual Frame */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-sand shadow-xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activeService.image}
                      alt={activeService.imageAlt}
                      fill
                      sizes="40vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                  <span className="font-mono text-xs uppercase tracking-widest">
                    {activeService.number} — {activeService.title}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
