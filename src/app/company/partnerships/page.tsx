"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Globe, Handshake, Link as LinkIcon, Shield, Zap, Target, Cpu, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function PartnershipsPage() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Global Aviation Network"
        title="Partnerships"
        accent="Infrastructure."
        description="Connecting airlines, manufacturers, and technology providers. Engineering a unified ecosystem for the global flight training industry."
      />

      {/* Intro Section */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Unified Ecosystem</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Synergy in the <br /> <span className="text-norwegian-red">Skies.</span>
                 </h2>
                 <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-12">
                   The complexity of modern aviation demands deep integration. SkyGround partners with world-leading organizations to ensure our training infrastructure remains at the cutting edge of industry standards.
                 </p>
                 <div className="space-y-4">
                    {[
                      "Official Airline Recruitment Integrations",
                      "Manufacturer Systems Data Partnership",
                      "High-Fidelity Simulator Logic Sync",
                      "Government Agency Compliance Alignment"
                    ].map((text, i) => (
                      <div key={i} className="flex items-center gap-4 py-4 border-b border-zinc-100">
                         <CheckCircle2 size={16} className="text-norwegian-red" />
                         <span className="text-[11px] font-black uppercase tracking-[0.2em] text-norwegian-navy">{text}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/atpl-tech.png" 
                   alt="Partnership Infrastructure Systems" 
                   fill 
                   className="object-cover grayscale"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 border border-white/20 text-white">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-2">Network Expansion</p>
                    <p className="text-sm font-bold uppercase tracking-widest">Global Aeronautical Connectivity</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Partnership Types */}
      <section className="py-32 px-6 bg-[#f2f2f2] border-y border-zinc-200">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
              {[
                { title: "Airline Partners", desc: "Recruitment pipelines and direct data integration for cadet programs.", icon: Globe },
                { title: "Tech Providers", desc: "Collaborating on next-gen simulation and AI learning engines.", icon: Cpu },
                { title: "Academic ATOs", desc: "Premium institutional licensing for flight schools and universities.", icon: Shield }
              ].map((type, i) => (
                <div key={i} className="bg-white p-16 hover:bg-zinc-50 transition-all">
                   <div className="h-14 w-14 bg-norwegian-navy text-white flex items-center justify-center mb-10 rounded-sm">
                      <type.icon size={28} />
                   </div>
                   <h3 className="text-2xl font-black uppercase tracking-tighter text-norwegian-navy mb-4">{type.title}</h3>
                   <p className="text-[13px] font-medium text-zinc-400 uppercase tracking-wider leading-relaxed">{type.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Global Map Placeholder / Stats */}
      <section className="py-24 px-6 bg-white text-center">
         <div className="max-w-4xl mx-auto">
            <Handshake size={48} className="text-norwegian-red mx-auto mb-8" />
            <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy mb-12">
               Connect Your <br /> <span className="text-norwegian-red">Infrastructure.</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
               {[
                 { val: "150+", label: "ATO Partners" },
                 { val: "12", label: "Airline Alliances" },
                 { val: "45", label: "Tech Integrations" },
                 { val: "5", label: "Manufacturers" }
               ].map((stat, i) => (
                 <div key={i}>
                    <p className="text-4xl font-black text-norwegian-navy mb-2">{stat.val}</p>
                    <p className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-300">{stat.label}</p>
                 </div>
               ))}
            </div>
            <button className="h-16 px-16 bg-norwegian-navy text-white text-[11px] font-black uppercase tracking-[0.3em] hover:bg-norwegian-red transition-all rounded-sm shadow-xl shadow-black/10">
               Inquire for Partnership
            </button>
         </div>
      </section>

      <Footer />
    </main>
  );
}
