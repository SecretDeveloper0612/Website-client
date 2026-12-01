"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CREATIVES = [
  {
    name: "Igor Nascimento",
    role: "AI Lead Creative",
    previous: "Previously at Grupo Loyalty, Tigoo Studios",
    image: "/images/hero-sculpture.jpg",
    accentBg: "bg-[#6B1D14]",
  },
  {
    name: "Justin Wells",
    role: "Group Account Director",
    previous: "Previously at Huge",
    image: "/images/service-digital.jpg",
    accentBg: "bg-[#1A4338]",
  },
  {
    name: "Alyssa Graff",
    role: "Executive Creative Director",
    previous: "Previously at Cossette, TAXI, DDB",
    image: "/images/service-brand.jpg",
    accentBg: "bg-[#3A2318]",
  },
  {
    name: "Nina Arshagouni",
    role: "General Manager",
    previous: "Previously at Koto, Cash App",
    image: "/images/hero-sculpture.jpg",
    accentBg: "bg-[#2C241E]",
  },
  {
    name: "Liam Vance",
    role: "Principal Motion Director",
    previous: "Previously at Buck, Pentagram",
    image: "/images/service-digital.jpg",
    accentBg: "bg-[#1B2838]",
  },
];

export function CreativesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const carouselItems = [...CREATIVES, ...CREATIVES, ...CREATIVES, ...CREATIVES];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !trackRef.current || !sectionRef.current) return;

    const track = trackRef.current;
    let xPos = 0;
    const baseSpeed = -0.6;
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
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const clamped = gsap.utils.clamp(-18, 18, velocity / 120);
          scrollBoost = -clamped;
        },
      });

      const tick = () => {
        const singleSetWidth = track.scrollWidth / 4;
        if (!singleSetWidth) return;

        scrollBoost *= 0.92;
        const currentSpeed = isHovered
          ? scrollBoost * 0.5
          : baseSpeed + scrollBoost;

        xPos += currentSpeed;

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
      ref={sectionRef}
      className="overflow-hidden border-t border-white/10 bg-obsidian py-24 text-ink-light md:py-32"
    >
      {/* Two-Column Header matching reference */}
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 mb-14 md:mb-16">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-tight md:text-5xl lg:text-6xl">
              AI raises the floor.
              <br />
              Creatives raise the{" "}
              <span className="font-serif italic font-normal text-accent">
                ceiling.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-sm text-sm leading-relaxed text-ink-light-muted md:text-base">
              AI-native experts, hand-picked from the world’s top agencies,
              studios and in-house teams.
            </p>
          </div>
        </div>
      </div>

      {/* Full-Bleed Infinite Scroll-Reactive Carousel */}
      <div className="relative w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max gap-5 px-5 will-change-transform"
        >
          {carouselItems.map((person, idx) => (
            <article
              key={`${person.name}-${idx}`}
              className="group w-[260px] shrink-0 sm:w-[290px] md:w-[320px]"
            >
              <div
                className={`relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-white/10 ${person.accentBg}`}
              >
                <Image
                  src={person.image}
                  alt={`${person.name} — ${person.role}`}
                  fill
                  sizes="(max-width: 640px) 260px, (max-width: 768px) 290px, 320px"
                  className="object-cover mix-blend-luminosity opacity-90 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:mix-blend-normal"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>

              <div className="mt-4 space-y-0.5">
                <h3 className="font-display text-sm font-bold text-ink-light">
                  {person.name}
                </h3>
                <p className="text-xs text-ink-light-muted">{person.role}</p>
                <p className="text-xs text-ink-light-muted/65">
                  {person.previous}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
