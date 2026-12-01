"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Duplicate projects enough times for a seamless infinite loop on ultrawide screens
  const carouselItems = [...PROJECTS, ...PROJECTS, ...PROJECTS, ...PROJECTS];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !trackRef.current || !sectionRef.current) return;

    const track = trackRef.current;
    let xPos = 0;
    let baseSpeed = -0.65; // gentle baseline drift (px per frame)
    let scrollBoost = 0;
    let isHovered = false;

    const handleMouseEnter = () => {
      isHovered = true;
    };
    const handleMouseLeave = () => {
      isHovered = false;
    };

    track.addEventListener("mouseenter", handleMouseEnter);
    track.addEventListener("mouseleave", handleMouseLeave);

    const ctx = gsap.context(() => {
      // React to scroll direction and velocity
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          // Clamp boost so fast flings feel energetic but controlled
          const clamped = gsap.utils.clamp(-18, 18, velocity / 120);
          scrollBoost = -clamped;
        },
      });

      const tick = () => {
        const singleSetWidth = track.scrollWidth / 4;
        if (!singleSetWidth) return;

        // Ease scrollBoost back to 0
        scrollBoost *= 0.92;

        const currentSpeed = isHovered
          ? scrollBoost * 0.5
          : baseSpeed + scrollBoost;

        xPos += currentSpeed;

        // Seamless wrap-around in both directions
        if (xPos <= -singleSetWidth) {
          xPos += singleSetWidth;
        } else if (xPos > 0) {
          xPos -= singleSetWidth;
        }

        gsap.set(track, { x: xPos });
      };

      gsap.ticker.add(tick);

      return () => {
        gsap.ticker.remove(tick);
      };
    }, sectionRef);

    return () => {
      track.removeEventListener("mouseenter", handleMouseEnter);
      track.removeEventListener("mouseleave", handleMouseLeave);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="overflow-hidden bg-obsidian py-24 text-ink-light md:py-32"
    >
      {/* Centered Editorial Header */}
      <div className="mx-auto max-w-3xl px-6 text-center mb-14 md:mb-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-light-muted">
          Selected Work
        </p>
        <h2 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl">
          Flagships that{" "}
          <span className="font-serif italic font-normal text-accent">
            move
          </span>{" "}
          markets.
        </h2>
      </div>

      {/* Full-Bleed Infinite Scroll-Reactive Carousel */}
      <div className="relative w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max gap-4 px-4 will-change-transform"
        >
          {carouselItems.map((project, idx) => (
            <article
              key={`${project.slug}-${idx}`}
              className="group relative h-[420px] w-[280px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-elevated sm:h-[460px] sm:w-[310px] md:h-[500px] md:w-[330px]"
            >
              <Link
                href={`/work/${project.slug}`}
                className="block h-full w-full"
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 640px) 280px, (max-width: 768px) 310px, 330px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Top & Bottom Scrims for Legibility */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/80" />

                {/* Top-Left Brand / Client Name */}
                <div className="absolute left-5 top-5 right-5 flex items-center justify-between">
                  <span className="font-display text-base font-bold tracking-tight text-white">
                    {project.client}
                  </span>
                </div>

                {/* Bottom-Left Category & Project Title */}
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/75">
                    {project.category}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-normal tracking-tight text-white md:text-[26px]">
                    {project.name}
                  </h3>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
