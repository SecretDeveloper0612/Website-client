import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-obsidian pt-20 pb-10 text-ink-light">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Top Editorial Grid */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              New Business &amp; Inquiries
            </p>
            <a
              href="mailto:hello@valence.studio"
              className="group mt-4 inline-flex items-center gap-3 font-display text-2xl font-bold tracking-tight text-ink-light transition-colors hover:text-accent md:text-3xl"
            >
              <span>hello@valence.studio</span>
              <ArrowUpRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-light-muted">
              Independent creative &amp; digital product studio crafting brand
              architecture and kinetic web experiences.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 md:col-span-6 md:col-start-7">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-light-muted">
                Navigation
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/work" className="hover:text-accent transition-colors">
                    Work
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-accent transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-accent transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/process" className="hover:text-accent transition-colors">
                    Process
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-accent transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-light-muted">
                Studios
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-light-muted">
                <li>Zürich</li>
                <li>New York</li>
                <li>Tokyo</li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-light-muted">
                Social
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-ink-light-muted hover:text-ink-light transition-colors"
                  >
                    X / Twitter
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-ink-light-muted hover:text-ink-light transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/vivek_editd_0428/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-ink-light-muted hover:text-ink-light transition-colors"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Monumental Wordmark */}
        <div className="py-10 md:py-14 overflow-hidden">
          <p className="font-display text-[clamp(3.5rem,14vw,13rem)] font-bold leading-[0.85] tracking-[-0.04em] text-ink-light/95 select-none">
            VALENCE<span className="text-accent">®</span>
          </p>
        </div>

        {/* Bottom Legal & Credit Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 font-mono text-xs text-ink-light-muted sm:flex-row sm:items-center">
          <p>© 2026 Valence Studio. All rights reserved.</p>
          <p>
            Design &amp; Developed By{" "}
            <a
              href="https://www.instagram.com/vivek_editd_0428/"
              target="_blank"
              rel="noreferrer"
              className="text-ink-light underline underline-offset-4 transition-colors hover:text-accent"
            >
              Yaz Lucifer
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
