import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ProcessSection } from "@/components/ProcessSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How Valence® takes ambitious brands from strategic ambiguity to launch-ready digital flagships.",
};

export default function ProcessPage() {
  return (
    <>
      <Navbar />
      <main className="bg-alabaster pt-20">
        <ProcessSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
