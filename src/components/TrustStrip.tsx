import {
  AudioLines,
  Sun,
  Hexagon,
  Cpu,
  Leaf,
  BookOpen,
  Cloud,
  Compass,
} from "lucide-react";

const TRUST_PARTNERS = [
  { name: "AETHER AUDIO", icon: AudioLines },
  { name: "SOLARIS LABS", icon: Sun },
  { name: "NORD CERAMICS", icon: Hexagon },
  { name: "KINETA AI", icon: Cpu },
  { name: "VERDANT CAPITAL", icon: Leaf },
  { name: "MONOLITH PRESS", icon: BookOpen },
  { name: "OBSIDIAN CLOUD", icon: Cloud },
  { name: "FORMA ARCHITECTS", icon: Compass },
];

export function TrustStrip() {
  const repeatedLogos = [...TRUST_PARTNERS, ...TRUST_PARTNERS];

  return (
    <section
      aria-label="Trusted by leading brands"
      className="relative overflow-hidden border-y border-white/10 bg-elevated/70 py-10"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 mb-6 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-light-muted">
          Trusted by ambitious teams &amp; category leaders
        </p>
      </div>

      <div className="relative flex w-full overflow-hidden">
        {/* Left & Right Edge Fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-obsidian to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-obsidian to-transparent" />

        <div className="animate-marquee flex shrink-0 items-center gap-6 pr-6">
          {repeatedLogos.map((partner, idx) => {
            const Icon = partner.icon;
            return (
              <div
                key={`${partner.name}-${idx}`}
                className="group flex items-center gap-3 rounded-full border border-white/10 bg-obsidian/60 px-5 py-2.5 transition-all duration-300 hover:border-accent/50 hover:bg-obsidian"
              >
                <Icon className="h-4 w-4 text-accent transition-transform duration-300 group-hover:scale-110" />
                <span className="font-display text-sm font-bold tracking-[0.12em] text-ink-light/70 transition-colors duration-300 group-hover:text-ink-light whitespace-nowrap">
                  {partner.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
