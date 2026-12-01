import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ServicesSection } from "@/components/ServicesSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Brand architecture, flagship digital products, design systems, and kinetic motion by Valence®.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="bg-alabaster pt-20">
        <ServicesSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
