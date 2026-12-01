import type { Metadata } from "next";
import {
  Syne,
  Instrument_Serif,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://valence.studio"),
  title: {
    default: "Valence® — Creative & Digital Product Agency",
    template: "%s | Valence®",
  },
  description:
    "Valence is an independent creative agency crafting brand architecture, flagship digital products, and kinetic web experiences for category-defining companies.",
  keywords: [
    "creative agency",
    "brand architecture",
    "digital product design",
    "flagship websites",
    "motion design",
    "design systems",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://valence.studio",
    siteName: "Valence® Studio",
    title: "Valence® — Creative & Digital Product Agency",
    description:
      "Design systems, brand architecture, and kinetic digital experiences for category-defining companies.",
    images: [
      {
        url: "/images/hero-sculpture.jpg",
        width: 1200,
        height: 630,
        alt: "Valence Studio Architectural Monolith",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Valence® — Creative & Digital Product Agency",
    description:
      "Design systems, brand architecture, and kinetic digital experiences for category-defining companies.",
    images: ["/images/hero-sculpture.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${instrumentSerif.variable} ${jakarta.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-screen bg-obsidian text-ink-light selection:bg-accent selection:text-white">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
