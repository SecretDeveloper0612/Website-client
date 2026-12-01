import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CtaSection } from "@/components/CtaSection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.name} — Case Study`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.name} | Valence®`,
      description: project.shortDescription,
      images: [{ url: project.image, alt: project.imageAlt }],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <>
      <Navbar />
      <main className="bg-obsidian pt-32 text-ink-light">
        <article className="mx-auto max-w-[1440px] px-6 pb-24 md:px-12">
          {/* Back Link */}
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-light-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Selected Work</span>
          </Link>

          {/* Header */}
          <div className="mt-10 grid grid-cols-1 gap-8 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {project.category} — {project.year}
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
                {project.name}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-light-muted">
                {project.fullDescription}
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <p className="font-mono text-xs uppercase tracking-widest text-ink-light-muted">
                Client
              </p>
              <p className="mt-1 font-display text-xl font-bold">
                {project.client}
              </p>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-elevated">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>

          {/* Metrics Strip */}
          <div className="mt-14 grid grid-cols-1 gap-8 border-y border-white/10 py-10 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-4xl font-bold tracking-tight text-accent md:text-5xl">
                  {metric.value}
                </p>
                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-ink-light-muted">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          {/* Challenge & Outcome */}
          <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-light-muted">
                The Challenge
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-light/90 md:text-lg">
                {project.challenge}
              </p>
            </div>
            <div className="lg:col-span-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-light-muted">
                The Outcome
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-light/90 md:text-lg">
                {project.outcome}
              </p>
            </div>
          </div>

          {/* Deliverables */}
          <div className="mt-14">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-light-muted">
              Deliverables
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {project.deliverables.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/15 px-4 py-1.5 font-mono text-xs text-ink-light"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Next Project */}
          <div className="mt-24 border-t border-white/10 pt-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-light-muted">
              Next Case Study
            </p>
            <Link
              href={`/work/${nextProject.slug}`}
              className="group mt-4 inline-flex items-center gap-4 font-display text-3xl font-bold tracking-tight transition-colors hover:text-accent md:text-5xl"
            >
              <span>{nextProject.name}</span>
              <ArrowUpRight className="h-8 w-8 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </article>

        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
