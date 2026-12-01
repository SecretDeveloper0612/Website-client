"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { target: 42, suffix: "+", label: "Flagships Shipped" },
  { target: 98, suffix: "%", label: "Partner Retention" },
  { target: 14, suffix: "d", label: "To First Concept" },
];

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState<number[]>(STATS.map(() => 0));

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setCounts(STATS.map((s) => s.target));
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(".philosophy-reveal", {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      // Counter animation with tick sound
      const proxy = { p0: 0, p1: 0, p2: 0 };
      const lastInts = [0, 0, 0];

      gsap.to(proxy, {
        p0: STATS[0].target,
        p1: STATS[1].target,
        p2: STATS[2].target,
        duration: 1.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 85%",
          once: true,
        },
        onUpdate: () => {
          const next = [
            Math.round(proxy.p0),
            Math.round(proxy.p1),
            Math.round(proxy.p2),
          ];
          if (
            next[0] !== lastInts[0] ||
            next[1] !== lastInts[1] ||
            next[2] !== lastInts[2]
          ) {
            lastInts[0] = next[0];
            lastInts[1] = next[1];
            lastInts[2] = next[2];
            setCounts(next);
          }
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="border-t border-white/10 bg-elevated py-24 text-ink-light md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Eyebrow + Editorial Image */}
          <div className="lg:col-span-5">
            <p className="philosophy-reveal font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Creative Philosophy
            </p>
            <h2 className="philosophy-reveal mt-3 font-display text-2xl font-bold tracking-tight text-ink-light md:text-3xl">
              Crafted without compromise.
            </h2>

            <div className="philosophy-reveal relative mt-8 aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-obsidian">
              <Image
                src="/images/service-brand.jpg"
                alt="Minimalist luxury brand stationery and travertine stone"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[11px] uppercase tracking-widest text-ink-light-muted">
                <span>Studio Manifesto</span>
                <span className="text-accent">Est. 2021</span>
              </div>
            </div>
          </div>

          {/* Right Column: Quote, Copy & Metrics */}
          <div className="lg:col-span-7 lg:pt-8">
            <blockquote className="philosophy-reveal font-display text-3xl font-bold leading-[1.12] tracking-tight md:text-4xl lg:text-5xl">
              “Most digital products fail not from a lack of features, but from
              a lack of{" "}
              <span className="font-serif italic font-normal text-accent">
                conviction
              </span>
              . We strip away the decorative noise until only the unforgettable
              remains.”
            </blockquote>

            <p className="philosophy-reveal mt-8 max-w-2xl text-base leading-relaxed text-ink-light-muted md:text-lg">
              We don’t believe in bloated retainers or hand-offs between
              disconnected teams. At Valence, senior art directors and creative
              engineers work as a single, tight-knit unit—shipping work that
              feels custom-sculpted from first pixel to final deploy.
            </p>

            {/* Studio Metrics with Counter Animation */}
            <div
              ref={statsRef}
              className="philosophy-reveal mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-8 sm:mt-14 sm:gap-8 sm:pt-10"
            >
              {STATS.map((stat, idx) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-bold tracking-tight text-ink-light tabular-nums sm:text-4xl md:text-5xl">
                    {counts[idx]}
                    {stat.suffix}
                  </p>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-light-muted sm:mt-2 sm:text-xs sm:tracking-widest">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
