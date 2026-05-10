"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Leaf, Wind, Droplets, Sun, CheckCircle2, Globe, Cpu } from "lucide-react";
import Image from "next/image";

export default function SustainabilityPage() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Environmental Operational Logic"
        title="Sustainability"
        accent="Strategy."
        description="Engineering a carbon-neutral future for aviation training. Reducing physical waste through digital infrastructure and supporting the transition to electric flight."
      />

      {/* Intro Section */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Green Infrastructure</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Decarbonizing <br /> <span className="text-norwegian-red">Academics.</span>
                 </h2>
                 <div className="space-y-6 text-zinc-500 text-[15px] font-medium uppercase tracking-tight leading-relaxed">
                    <p>
                      Aviation is at a turning point, and training is where the transition begins. SkyGround is committed to reducing the environmental footprint of aeronautical education through extreme digital efficiency.
                    </p>
                    <p>
                      By replacing tens of thousands of paper manuals and physical logs with high-performance digital infrastructure, we've already saved over 450 metric tons of paper waste.
                    </p>
                    <p className="text-norwegian-navy font-black border-l-4 border-norwegian-red pl-6 py-2">
                      Our systems are optimized for low-energy data centers, ensuring that every study session has the minimum possible carbon impact.
                    </p>
                 </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/ppl-hero.png" 
                   alt="Clean Aviation Sustainability" 
                   fill 
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 border border-white/20 text-white">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-2">Environmental Impact</p>
                    <p className="text-sm font-bold uppercase tracking-widest">Digital-First Training Ecosystem</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Initiatives Section */}
      <section className="py-32 px-6 bg-[#f2f2f2] border-y border-zinc-200">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {[
                { icon: Wind, title: "Paperless Ops", desc: "100% digital manuals and logbooks, eliminating physical distribution waste." },
                { icon: Cpu, title: "Green Hosting", desc: "Our infrastructure runs on data centers powered by 100% renewable energy." },
                { icon: Globe, title: "Logistics Optimization", desc: "Reducing the need for travel through high-fidelity remote training tools." },
                { icon: Leaf, title: "Next-Gen Support", desc: "Specific modules for electric aircraft (eCTOL) and sustainable fuels." }
              ].map((item, i) => (
                <div key={i} className="flex flex-col h-full bg-white p-10 border border-zinc-100">
                   <div className="h-12 w-12 bg-norwegian-navy text-white flex items-center justify-center mb-8 rounded-sm">
                      <item.icon size={24} />
                   </div>
                   <h3 className="text-[14px] font-black uppercase tracking-widest text-norwegian-navy mb-4">{item.title}</h3>
                   <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Future Section */}
      <section className="py-24 px-6 bg-white">
         <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy mb-8">
               Supporting the <br /> <span className="text-norwegian-red">Electric Transition.</span>
            </h2>
            <p className="text-zinc-500 text-[15px] font-medium uppercase tracking-tight leading-relaxed mb-12">
               We are currently developing specialized theoretical modules for Pipistrel Velis Electro and upcoming eCTOL aircraft, ensuring the next generation of pilots is ready for the green revolution in short-haul flight.
            </p>
            <div className="flex justify-center gap-12">
               <div className="text-center">
                  <p className="text-3xl font-black text-norwegian-red mb-1">450T</p>
                  <p className="text-[8px] font-black uppercase tracking-[0.3em] text-zinc-400">Paper Saved</p>
               </div>
               <div className="text-center">
                  <p className="text-3xl font-black text-norwegian-red mb-1">100%</p>
                  <p className="text-[8px] font-black uppercase tracking-[0.3em] text-zinc-400">Green Data Centers</p>
               </div>
            </div>
         </div>
      </section>

      <Footer />
    </main>
  );
}
