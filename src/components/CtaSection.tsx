import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function CtaSection() {
  return (
    <section
      id="contact"
      className="border-t border-white/10 bg-elevated py-24 text-ink-light md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Initiate a Conversation
            </p>
            <h2 className="mt-5 font-display text-4xl font-bold leading-[1.02] tracking-tight md:text-6xl lg:text-7xl">
              Ready to build something{" "}
              <span className="font-serif italic font-normal text-accent">
                unmistakable
              </span>
              ?
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-light-muted md:text-lg">
              We take on a limited number of flagship engagements each quarter.
              Tell us about your timeline, ambition, and what you’re building.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
            <a
              href="mailto:hello@valence.studio?subject=Project%20Inquiry"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white transition-all duration-300 hover:bg-accent-hover"
            >
              <span>hello@valence.studio</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <Link
              href="/#work"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-4 text-xs font-semibold uppercase tracking-widest text-ink-light transition-colors hover:border-ink-light hover:bg-white/5"
            >
              Review Case Studies
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
