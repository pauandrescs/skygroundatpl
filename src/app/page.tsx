"use client";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Methodology } from "@/components/Methodology";
import { Features } from "@/components/Features";
import { Toolkit } from "@/components/Toolkit";
import { ForYou } from "@/components/ForYou";
import { Pricing } from "@/components/Pricing";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Methodology />
      <Features />
      <Toolkit />
      <ForYou />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
