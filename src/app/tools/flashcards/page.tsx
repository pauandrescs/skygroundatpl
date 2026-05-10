"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Copy, Zap, Brain, CheckCircle2, Shield, Globe, Layers, Cpu } from "lucide-react";
import Image from "next/image";

export default function FlashcardsPage() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Memory Infrastructure"
        title="Active"
        accent="Recall."
        description="Master the volume of ATPL theory with our high-performance flashcard engine. Engineering the fastest way to memorize complex aeronautical concepts."
      />

      {/* Flashcard Section */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Memorization Logic</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Optimized <br /> <span className="text-norwegian-red">Retention.</span>
                 </h2>
                 <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-12">
                   The sheer volume of information in flight training is overwhelming. SkyGround Flashcards use an advanced Spaced Repetition System (SRS) to ensure you spend time only on the concepts you haven't mastered yet.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {[
                      { icon: Brain, title: "Spaced Repetition", desc: "Scientific algorithm to maximize long-term memory retention." },
                      { icon: Layers, title: "Curated Decks", desc: "Thousands of cards pre-built for every ATPL subject." },
                      { icon: Zap, title: "Active Recall", desc: "Strengthening neural pathways through forced retrieval." },
                      { icon: Cpu, title: "Personalized", desc: "Create your own cards or edit existing ones on the fly." }
                    ].map((item, i) => (
                      <div key={i}>
                         <h4 className="text-[13px] font-black uppercase tracking-widest text-norwegian-navy mb-2 flex items-center gap-2">
                           <item.icon size={16} className="text-norwegian-red" /> {item.title}
                         </h4>
                         <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/ppl-tech.png" 
                   alt="Learning Engine Visual" 
                   fill 
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 border border-white/20 text-white">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-2">Memory Efficiency</p>
                    <p className="text-sm font-bold uppercase tracking-widest">Master 14 Subjects in Record Time</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Logic Grid */}
      <section className="py-32 px-6 bg-[#f2f2f2] border-y border-zinc-200">
        <div className="container mx-auto max-w-7xl">
           <div className="text-center mb-24">
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Engine Logic</span>
              <h2 className="text-5xl font-black uppercase tracking-tighter text-norwegian-navy">Study Systems.</h2>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
              {[
                { title: "Mobile Sync", desc: "Study on the train, in the crew room, or between flights. Everything stays in sync.", icon: Globe },
                { title: "Image-Rich Cards", desc: "High-resolution charts and technical diagrams integrated into every card.", icon: Copy },
                { title: "Progressive Overload", desc: "Difficulty increases as your mastery grows, keeping you in the learning flow.", icon: Zap }
              ].map((feature, i) => (
                <div key={i} className="bg-white p-16 hover:bg-zinc-50 transition-all group">
                   <div className="h-14 w-14 bg-norwegian-navy text-white flex items-center justify-center mb-10 rounded-sm group-hover:bg-norwegian-red transition-all">
                      <feature.icon size={28} />
                   </div>
                   <h3 className="text-2xl font-black uppercase tracking-tighter text-norwegian-navy mb-4">{feature.title}</h3>
                   <p className="text-[13px] font-medium text-zinc-400 uppercase tracking-wider leading-relaxed">{feature.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-white text-center">
         <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy mb-8">
               Start Your <br /> <span className="text-norwegian-red">Memory Training.</span>
            </h2>
            <button className="h-16 px-16 bg-norwegian-navy text-white text-[11px] font-black uppercase tracking-[0.3em] hover:bg-norwegian-red transition-all rounded-sm shadow-xl shadow-black/10">
               Open Flashcards
            </button>
         </div>
      </section>

      <Footer />
    </main>
  );
}
