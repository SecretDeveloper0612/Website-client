"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

const HERO_CARDS = [
  {
    id: "monolith",
    image: "/images/hero-sculpture.jpg",
    alt: "Architectural obsidian stone and brushed titanium monoliths",
    tag: "01 / Brand Architecture",
    title: "Aether Acoustics",
  },
  {
    id: "digital",
    image: "/images/service-digital.jpg",
    alt: "Sleek frameless matte glass display with dark-mode editorial interface",
    tag: "02 / Digital Flagship",
    title: "Solaris Pavilion",
  },
  {
    id: "craft",
    image: "/images/service-brand.jpg",
    alt: "Embossed luxury brand stationery on travertine stone",
    tag: "03 / Tactile Identity",
    title: "Nord Atelier",
  },
];

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeCard, setActiveCard] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from(".hero-line", {
        yPercent: 110,
        duration: 1.05,
        stagger: 0.12,
      })
        .from(
          ".hero-fade",
          {
            y: 24,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
          },
          "-=0.55"
        )
        .from(
          ".hero-deck",
          {
            scale: 0.92,
            opacity: 0,
            duration: 1,
          },
          "-=0.7"
        );

      gsap.to(".hero-orbit", {
        rotation: 360,
        duration: 28,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".hero-float", {
        y: -10,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Auto-cycle deck every 4.5s
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % HERO_CARDS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden bg-obsidian pt-28 pb-20 md:pt-32 md:pb-24"
    >
      {/* Subtle Architectural Grid + Cursor-Reactive Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(244,241,236,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,241,236,0.06) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}% ${mousePos.y}%, rgba(224, 90, 54, 0.14), transparent 60%)`,
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left: Masked Kinetic Typography */}
          <div className="lg:col-span-7">
            <div className="hero-fade mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-elevated/80 px-4 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-light">
                Creative &amp; Digital Product Studio
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.2rem,4.5vw,4.35rem)] font-bold leading-[1.02] tracking-[-0.03em] text-ink-light">
              <span className="block overflow-hidden">
                <span className="hero-line block md:whitespace-nowrap">
                  We craft digital
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line block md:whitespace-nowrap">
                  for the{" "}
                  <span className="font-serif italic font-normal text-accent">
                    unignorable.
                  </span>
                </span>
              </span>
            </h1>

            <p className="hero-fade mt-7 max-w-xl text-base leading-relaxed text-ink-light-muted md:text-lg">
              Valence partners with category-defining founders and marketing
              leaders to build unmistakable brand architecture, design systems,
              and kinetic web experiences.
            </p>

            <div className="hero-fade mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/#work"
                className="group inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white transition-all duration-300 hover:bg-accent-hover hover:scale-[1.02]"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>

              <Link
                href="/#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-elevated/50 px-8 py-4 text-xs font-semibold uppercase tracking-widest text-ink-light backdrop-blur-md transition-all duration-300 hover:border-ink-light hover:bg-white/10"
              >
                <span>Book Discovery</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Right: Interactive Stacked Visual Deck */}
          <div className="hero-deck relative lg:col-span-5">
            {/* Animated Orbital Rings */}
            <div
              aria-hidden="true"
              className="hero-orbit pointer-events-none absolute -inset-3 rounded-full border border-dashed border-white/10 sm:-inset-6"
            />
            <div
              aria-hidden="true"
              className="hero-orbit pointer-events-none hidden sm:block absolute -inset-12 rounded-full border border-white/5"
              style={{ animationDirection: "reverse" }}
            />

            {/* Floating Studio Recognition Badge */}
            <div className="hero-float pointer-events-none absolute -left-4 top-8 z-30 hidden rounded-full border border-white/15 bg-obsidian/85 px-4 py-2 backdrop-blur-md shadow-xl sm:flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent animate-ping" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-ink-light">
                Site of the Day — 2026
              </span>
            </div>

            {/* Floating Performance Pill */}
            <div className="hero-float pointer-events-none absolute -right-4 bottom-16 z-30 hidden rounded-full border border-white/15 bg-obsidian/85 px-4 py-2 backdrop-blur-md shadow-xl sm:flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                99/100
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-ink-light-muted">
                Performance
              </span>
            </div>

            <div
              onClick={() =>
                setActiveCard((prev) => (prev + 1) % HERO_CARDS.length)
              }
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveCard((prev) => (prev + 1) % HERO_CARDS.length);
                }
              }}
              aria-label="Cycle featured studio visual"
              className="group relative mx-auto aspect-[4/5] w-full max-w-[440px] cursor-pointer"
            >
              <AnimatePresence mode="popLayout">
                {HERO_CARDS.map((card, idx) => {
                  const offset =
                    (idx - activeCard + HERO_CARDS.length) % HERO_CARDS.length;
                  const isFront = offset === 0;

                  return (
                    <motion.div
                      key={card.id}
                      style={{
                        zIndex: HERO_CARDS.length - offset,
                        originX: 0.5,
                        originY: 0.8,
                      }}
                      initial={{ scale: 0.9, opacity: 0, y: 30 }}
                      animate={{
                        scale: 1 - offset * 0.055,
                        y: offset * 18,
                        rotate: offset === 0 ? 0 : offset === 1 ? 3 : -3,
                        opacity: 1 - offset * 0.22,
                      }}
                      exit={{
                        x: 220,
                        opacity: 0,
                        rotate: 8,
                        scale: 0.92,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 240,
                        damping: 24,
                      }}
                      className="absolute inset-0 overflow-hidden rounded-2xl border border-white/15 bg-elevated shadow-2xl"
                    >
                      <Image
                        src={card.image}
                        alt={card.alt}
                        fill
                        priority={idx === 0}
                        sizes="(max-width: 1024px) 100vw, 440px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-transparent" />

                      {isFront && (
                        <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between border-t border-white/15 pt-4">
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
                              {card.tag}
                            </p>
                            <p className="mt-1 font-display text-lg font-bold text-ink-light">
                              {card.title}
                            </p>
                          </div>
                          <span className="rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-light/80">
                            Click to cycle
                          </span>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Interactive Deck Progress Indicators */}
            <div className="mt-6 flex items-center justify-center gap-2.5">
              {HERO_CARDS.map((card, idx) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveCard(idx)}
                  aria-label={`Show ${card.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeCard
                      ? "w-8 bg-accent"
                      : "w-2 bg-white/25 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Animated Scroll Indicator */}
        <div className="hero-fade mt-12 hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-light-muted md:flex">
          <span className="relative h-8 w-px overflow-hidden bg-white/15">
            <span className="absolute top-0 left-0 h-1/2 w-full bg-accent animate-bounce" />
          </span>
          <span>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
