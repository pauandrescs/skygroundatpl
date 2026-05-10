"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Accessibility, Eye, Volume2, MousePointer2, CheckCircle2 } from "lucide-react";

export default function AccessibilityPage() {
  const standards = [
    {
      title: "Visual Contrast",
      desc: "We ensure all text and interface elements meet or exceed WCAG 2.1 Level AA contrast ratios for high readability.",
      icon: Eye
    },
    {
      title: "Keyboard Navigation",
      desc: "Our platform is fully navigable via keyboard, ensuring students with motor impairments can access all training modules.",
      icon: MousePointer2
    },
    {
      title: "Screen Reader Support",
      desc: "We use semantic HTML and ARIA labels to provide a coherent experience for students using assistive reading technologies.",
      icon: Volume2
    }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Inclusive Training"
        title="Access"
        accent="ibility."
        description="Engineering an aviation training platform that is accessible to every future pilot, regardless of their physical capabilities."
      />

      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-4xl">
           <div className="mb-16">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-4 block">Universal Design</span>
              <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy">Our Standards.</h2>
           </div>

           <div className="space-y-12 mb-24">
              {standards.map((s, i) => (
                 <div key={i} className="flex gap-8 items-start">
                    <div className="h-12 w-12 bg-zinc-100 flex items-center justify-center shrink-0 rounded-sm text-norwegian-navy">
                       <s.icon size={24} />
                    </div>
                    <div>
                       <h3 className="text-[14px] font-black uppercase tracking-widest text-norwegian-navy mb-3">{s.title}</h3>
                       <p className="text-[12px] font-medium text-zinc-500 uppercase tracking-tight leading-relaxed">
                          {s.desc}
                       </p>
                    </div>
                 </div>
              ))}
           </div>

           <div className="p-12 bg-zinc-50 border border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-6">
                 <Accessibility size={40} className="text-norwegian-red" />
                 <div>
                    <h4 className="text-[14px] font-black uppercase tracking-widest text-norwegian-navy mb-1">Ongoing Commitment</h4>
                    <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed m-0">We are constantly auditing our codebase to improve accessibility standards.</p>
                 </div>
              </div>
              <div className="flex items-center gap-2">
                 <CheckCircle2 size={16} className="text-[#10b981]" />
                 <span className="text-[9px] font-black uppercase tracking-widest text-[#10b981]">WCAG 2.1 AA COMPLIANT</span>
              </div>
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
