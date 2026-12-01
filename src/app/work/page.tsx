import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CtaSection } from "@/components/CtaSection";
import { PROJECTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected brand architecture, digital flagships, and kinetic web experiences crafted by Valence®.",
};

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main className="bg-obsidian pt-32 text-ink-light">
        <section className="mx-auto max-w-[1440px] px-6 pb-24 md:px-12">
          <div className="border-b border-white/10 pb-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Selected Work (2025—2026)
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
              Flagships that{" "}
              <span className="font-serif italic font-normal text-accent">
                move
              </span>{" "}
              markets.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-light-muted md:text-lg">
              Every engagement is bespoke. Explore how we translate ambitious
              product visions into measurable cultural and commercial impact.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <article key={project.slug} className="group">
                <Link href={`/work/${project.slug}`} className="block">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-elevated">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/10 to-transparent" />
                    <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-obsidian/60 text-ink-light backdrop-blur-md transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                    <div className="absolute bottom-5 left-5 right-5">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
                        {project.category} — {project.year}
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-bold text-ink-light">
                        {project.name}
                      </h2>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink-light-muted">
                    {project.shortDescription}
                  </p>
                </Link>
              </article>
            ))}
          </div>
        </section>
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
