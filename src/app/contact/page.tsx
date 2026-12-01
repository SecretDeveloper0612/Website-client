"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const SCOPES = [
  "Brand Architecture",
  "Flagship Website",
  "Design System",
  "Motion & 3D",
  "Full Retainer",
];

const BUDGETS = ["$25k – $50k", "$50k – $100k", "$100k+"];

const STUDIOS = [
  { city: "Zürich", address: "Bahnhofstrasse 42, 8001", tz: "CET" },
  { city: "New York", address: "450 Broadway, SoHo, NY 10013", tz: "EST" },
  { city: "Tokyo", address: "Minami-Aoyama 5-Chome, Minato", tz: "JST" },
];

const FAQS = [
  {
    q: "How fast can we kick off?",
    a: "Once scope and alignment are confirmed, we assemble your dedicated senior pod and begin Immersion within 5 business days.",
  },
  {
    q: "How are engagements structured?",
    a: "We offer fixed-scope flagship sprints (6–10 weeks) as well as embedded quarterly creative retainers for ongoing product and campaign needs.",
  },
  {
    q: "Do you work with internal teams?",
    a: "Yes. We frequently partner alongside in-house product, brand, and engineering leads—integrating directly into your Slack and Figma workflows.",
  },
];

export default function ContactPage() {
  const [selectedScope, setSelectedScope] = useState<string>("Flagship Website");
  const [selectedBudget, setSelectedBudget] = useState<string>("$50k – $100k");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-obsidian pt-32 pb-24 text-ink-light">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          {/* Top Editorial Header */}
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-12 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Initiate a Conversation
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold leading-[0.98] tracking-tight md:text-6xl lg:text-7xl">
                Let’s build something{" "}
                <span className="font-serif italic font-normal text-accent">
                  unmistakable.
                </span>
              </h1>
            </div>

            <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-white/15 bg-elevated px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-ink-light lg:self-auto">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span>24h Response SLA</span>
            </div>
          </div>

          {/* Main 2-Column Grid */}
          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Direct Channels & Studio Directory */}
            <div className="lg:col-span-5 space-y-10">
              <div>
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-light-muted">
                  Direct Channels
                </h2>
                <div className="mt-5 space-y-4">
                  <a
                    href="mailto:hello@valence.studio"
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-elevated p-5 transition-colors hover:border-accent/50"
                  >
                    <div className="flex items-center gap-3.5">
                      <Mail className="h-4 w-4 text-accent" />
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-ink-light-muted">
                          New Business
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-ink-light">
                          hello@valence.studio
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-ink-light-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </a>

                  <a
                    href="mailto:press@valence.studio"
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-elevated p-5 transition-colors hover:border-accent/50"
                  >
                    <div className="flex items-center gap-3.5">
                      <Clock className="h-4 w-4 text-accent" />
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-ink-light-muted">
                          Press &amp; Speaking
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-ink-light">
                          press@valence.studio
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-ink-light-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </a>
                </div>
              </div>

              <div>
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-light-muted">
                  Global Studios
                </h2>
                <div className="mt-5 space-y-3">
                  {STUDIOS.map((studio) => (
                    <div
                      key={studio.city}
                      className="flex items-start justify-between rounded-2xl border border-white/10 bg-elevated/60 p-5"
                    >
                      <div className="flex items-start gap-3">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <div>
                          <p className="font-display text-base font-bold text-ink-light">
                            {studio.city}
                          </p>
                          <p className="mt-0.5 text-xs text-ink-light-muted">
                            {studio.address}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-ink-light-muted">
                        {studio.tz}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Project Brief Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/10 bg-elevated p-7 sm:p-10 md:p-12">
                {submitted ? (
                  <div className="py-16 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-accent" />
                    <h2 className="mt-5 font-display text-3xl font-bold">
                      Inquiry Received
                    </h2>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-light-muted">
                      Thank you for reaching out. A senior partner will review
                      your brief and get back to you within one business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-8 rounded-full border border-white/20 px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink-light hover:border-ink-light cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-7">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-widest text-ink-light-muted mb-3">
                        Project Scope
                      </label>
                      <div className="flex flex-wrap gap-2.5">
                        {SCOPES.map((scope) => (
                          <button
                            key={scope}
                            type="button"
                            onClick={() => setSelectedScope(scope)}
                            className={`rounded-full px-4 py-2 font-mono text-xs transition-colors cursor-pointer ${
                              selectedScope === scope
                                ? "bg-accent text-white"
                                : "border border-white/15 text-ink-light-muted hover:border-white/40 hover:text-ink-light"
                            }`}
                          >
                            {scope}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-widest text-ink-light-muted mb-3">
                        Estimated Investment
                      </label>
                      <div className="grid grid-cols-3 gap-2.5">
                        {BUDGETS.map((budget) => (
                          <button
                            key={budget}
                            type="button"
                            onClick={() => setSelectedBudget(budget)}
                            className={`rounded-xl py-2.5 font-mono text-xs transition-colors cursor-pointer ${
                              selectedBudget === budget
                                ? "bg-ink-light text-ink-dark font-semibold"
                                : "border border-white/15 text-ink-light-muted hover:border-white/40 hover:text-ink-light"
                            }`}
                          >
                            {budget}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="block font-mono text-[11px] uppercase tracking-widest text-ink-light-muted mb-2"
                        >
                          Your Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          placeholder="Elena Rostova"
                          className="w-full rounded-xl border border-white/15 bg-obsidian px-4 py-3.5 text-sm text-ink-light placeholder:text-ink-light-muted/50 focus:border-accent focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block font-mono text-[11px] uppercase tracking-widest text-ink-light-muted mb-2"
                        >
                          Work Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          placeholder="elena@company.com"
                          className="w-full rounded-xl border border-white/15 bg-obsidian px-4 py-3.5 text-sm text-ink-light placeholder:text-ink-light-muted/50 focus:border-accent focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="block font-mono text-[11px] uppercase tracking-widest text-ink-light-muted mb-2"
                      >
                        Company / Website
                      </label>
                      <input
                        id="company"
                        type="text"
                        placeholder="Aether Acoustics — aether.audio"
                        className="w-full rounded-xl border border-white/15 bg-obsidian px-4 py-3.5 text-sm text-ink-light placeholder:text-ink-light-muted/50 focus:border-accent focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block font-mono text-[11px] uppercase tracking-widest text-ink-light-muted mb-2"
                      >
                        Project Details &amp; Timeline
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        required
                        placeholder="Tell us about what you're building, your target launch window, and key goals..."
                        className="w-full rounded-xl border border-white/15 bg-obsidian px-4 py-3.5 text-sm text-ink-light placeholder:text-ink-light-muted/50 focus:border-accent focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent py-4 text-xs font-semibold uppercase tracking-widest text-white transition-all duration-300 hover:bg-accent-hover cursor-pointer"
                    >
                      <span>Submit Project Brief</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Engagement FAQ */}
          <div className="mt-24 border-t border-white/10 pt-16">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Engagement FAQ
            </p>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {FAQS.map((item) => (
                <div
                  key={item.q}
                  className="rounded-2xl border border-white/10 bg-elevated/60 p-7"
                >
                  <h3 className="font-display text-lg font-bold text-ink-light">
                    {item.q}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-light-muted">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
