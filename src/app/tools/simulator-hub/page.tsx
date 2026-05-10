"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Radio, Zap, Shield, Cpu, Target, Globe, Plane, LayoutDashboard } from "lucide-react";
import Image from "next/image";

export default function SimulatorHubPage() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Procedural Infrastructure"
        title="Simulator"
        accent="Hub."
        description="Immersive procedural training from your browser. Master radio communications, FMC logic, and cockpit flows before you step into the real aircraft."
      />

      {/* Simulator Section */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Virtual Operations</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Procedural <br /> <span className="text-norwegian-red">Excellence.</span>
                 </h2>
                 <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-12">
                   The cockpit is an expensive place to learn. SkyGround Simulator Hub provides high-fidelity, interactive environments to practice muscle memory and procedural logic at a fraction of the cost.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {[
                      { icon: Radio, title: "Radio Sim (Beta)", desc: "AI-driven ATC communications with real-time feedback." },
                      { icon: LayoutDashboard, title: "FMC Trainer", desc: "Master flight management computer logic and data entry." },
                      { icon: Plane, title: "Cockpit Flows", desc: "Interactive 360° panels to practice standard checklists." },
                      { icon: Zap, title: "Emergency Drills", desc: "Scenario-based training for high-stress operational failures." }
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
                   src="/images/type-rating-hero.png" 
                   alt="Flight Simulation Hub" 
                   fill 
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 border border-white/20 text-white">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-2">Simulated Reality</p>
                    <p className="text-sm font-bold uppercase tracking-widest">Full Flight Simulator Standards (FFS)</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-32 px-6 bg-[#f2f2f2] border-y border-zinc-200">
        <div className="container mx-auto max-w-7xl">
           <div className="text-center mb-24">
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Training Modules</span>
              <h2 className="text-5xl font-black uppercase tracking-tighter text-norwegian-navy">Virtual Cockpits.</h2>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
              {[
                { title: "B737 NG/MAX", desc: "Full procedural simulation of the world's most popular narrow-body.", icon: Shield },
                { icon: Cpu, title: "A320 Neo", desc: "Fly-by-wire logic and ECAM management simulation." },
                { icon: Target, title: "G1000 Trainer", desc: "Master the most advanced glass cockpit for GA aircraft." }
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
               Step Into the <br /> <span className="text-norwegian-red">Virtual Flight Deck.</span>
            </h2>
            <button className="h-16 px-16 bg-norwegian-navy text-white text-[11px] font-black uppercase tracking-[0.3em] hover:bg-norwegian-red transition-all rounded-sm shadow-xl shadow-black/10">
               Launch Simulator
            </button>
         </div>
      </section>

      <Footer />
    </main>
  );
}
