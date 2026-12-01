import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { PhilosophySection } from "@/components/PhilosophySection";
import { CreativesSection } from "@/components/CreativesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Valence® Studio’s creative philosophy, senior-led model, and global studios in Zürich, New York, and Tokyo.",
};

const PRINCIPLES = [
  {
    number: "01",
    title: "Senior-Only Teams",
    description:
      "No junior hand-offs or bloated account layers. You work directly with principal art directors and staff creative engineers.",
  },
  {
    number: "02",
    title: "Motion as Meaning",
    description:
      "Every transition, scroll reveal, and micro-interaction is choreographed to clarify hierarchy and elevate brand emotion.",
  },
  {
    number: "03",
    title: "Engineering Rigor",
    description:
      "Editorial taste means nothing without 60fps performance, clean TypeScript, and accessibility baked in from day one.",
  },
];

const STUDIOS = [
  {
    city: "Zürich",
    region: "Europe / CET",
    focus: "Brand Architecture & Typographic Systems",
  },
  {
    city: "New York",
    region: "North America / EST",
    focus: "Digital Flagships & Creative Engineering",
  },
  {
    city: "Tokyo",
    region: "Asia-Pacific / JST",
    focus: "Spatial Computing & Motion Direction",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="bg-obsidian pt-32 text-ink-light">
        {/* 1. Editorial About Hero */}
        <section className="mx-auto max-w-[1440px] px-6 pb-20 md:px-12 md:pb-28">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            About Valence®
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[0.98] tracking-tight md:text-6xl lg:text-7xl">
            Independent by design.{" "}
            <span className="font-serif italic font-normal text-accent">
              Relentless
            </span>{" "}
            by craft.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-light-muted md:text-lg">
            Founded in 2021, Valence is a global creative and digital product
            studio built for founders and marketing leaders who refuse to
            settle for forgettable templates.
          </p>

          <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-elevated lg:aspect-[21/9]">
            <Image
              src="/images/hero-sculpture.jpg"
              alt="Valence Studio architectural monoliths"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
          </div>
        </section>

        {/* 2. Creative Philosophy & Animated Metrics */}
        <PhilosophySection />

        {/* 3. Core Principles */}
        <section className="border-t border-white/10 bg-obsidian py-24 md:py-32">
          <div className="mx-auto max-w-[1440px] px-6 md:px-12">
            <div className="mb-14 border-b border-white/10 pb-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                How We Operate
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">
                Three non-negotiables.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.number}
                  className="rounded-2xl border border-white/10 bg-elevated p-8"
                >
                  <span className="font-mono text-xs text-accent">
                    {item.number}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-light-muted md:text-base">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Global Studios */}
        <section className="border-t border-white/10 bg-alabaster py-24 text-ink-dark md:py-32">
          <div className="mx-auto max-w-[1440px] px-6 md:px-12">
            <div className="mb-14 border-b border-black/10 pb-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-dark-muted">
                Global Presence
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">
                Three cities, one{" "}
                <span className="font-serif italic font-normal text-accent">
                  standard.
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {STUDIOS.map((studio) => (
                <div
                  key={studio.city}
                  className="rounded-2xl border border-black/10 bg-sand/60 p-8"
                >
                  <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
                    {studio.region}
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-bold tracking-tight">
                    {studio.city}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-dark-muted">
                    {studio.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Leadership & Creatives Carousel */}
        <CreativesSection />

        {/* 6. Testimonials & CTA */}
        <TestimonialsSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
