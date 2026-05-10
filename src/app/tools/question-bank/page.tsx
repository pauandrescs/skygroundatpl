"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Database, Search, Cpu, CheckCircle2, Zap, Shield, BarChart3, Globe, Target } from "lucide-react";
import Image from "next/image";

export default function QuestionBankPage() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Technical Core"
        title="Question"
        accent="Bank."
        description="The most advanced aeronautical database in the industry. Over 15,000+ verified EASA & FAA questions with AI-powered technical explanations."
      />

      {/* Database Stats */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Database Infrastructure</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   High-Fidelity <br /> <span className="text-norwegian-red">Aeronautical Data.</span>
                 </h2>
                 <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-12">
                   Our Question Bank isn't just a list; it's a living ecosystem of aeronautical knowledge. Every question is mapped to official learning objectives and continuously verified by active airline captains.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {[
                      { icon: Database, title: "15k+ Questions", desc: "Full coverage of all EASA Part-FCL subjects." },
                      { icon: Cpu, title: "AI Explanations", desc: "Instant, technical breakdowns of complex concepts." },
                      { icon: Shield, title: "Authority Sync", desc: "Updated in real-time with the latest ECQB blueprints." },
                      { icon: Globe, title: "Multilingual", desc: "Available in English, Spanish, and Norwegian." }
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
                   src="/images/cpl-tech.png" 
                   alt="Glass Cockpit Data" 
                   fill 
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 border border-white/20 text-white">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-2">Data Density</p>
                    <p className="text-sm font-bold uppercase tracking-widest">Real-Time Synchronization with ECQB 2024</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-32 px-6 bg-[#f2f2f2] border-y border-zinc-200">
        <div className="container mx-auto max-w-7xl">
           <div className="text-center mb-24">
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Logic Engine</span>
              <h2 className="text-5xl font-black uppercase tracking-tighter text-norwegian-navy">Core Features.</h2>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
              {[
                { title: "Smart Filters", desc: "Filter by subject, topic, or specific learning objective (LO).", icon: Search },
                { title: "Proactive Spacing", desc: "Our algorithm predicts when you'll forget a concept and re-introduces it.", icon: Zap },
                { title: "Exam Simulation", desc: "High-pressure mode mirroring official authority testing environments.", icon: Target }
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
               Experience the <br /> <span className="text-norwegian-red">Database Power.</span>
            </h2>
            <button className="h-16 px-16 bg-norwegian-navy text-white text-[11px] font-black uppercase tracking-[0.3em] hover:bg-norwegian-red transition-all rounded-sm shadow-xl shadow-black/10">
               Access Demo Bank
            </button>
         </div>
      </section>

      <Footer />
    </main>
  );
}
