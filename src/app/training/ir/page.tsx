"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Target, Shield, Zap, Cpu, Cloud, BarChart3, Clock, CheckCircle2, ArrowRight, Plane, Globe, Radio } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export default function IRPage() {
  const roadmapSteps = [
    {
      title: "01. Basic Instruments",
      subtitle: "The Scan Pattern",
      desc: "Before flying in clouds, you must master the 'Instrument Scan'. Transitioning from looking outside to trusting your internal cockpit infrastructure.",
      details: ["Primary Flight Displays", "Trusting the AI", "Partial Panel Ops"]
    },
    {
      title: "02. IR Theory",
      subtitle: "Procedural Logic",
      desc: "Seven subjects focused on the rigid legal and technical frameworks of IFR flight. Mastering charts, radio nav, and global meteorology.",
      details: ["7 Authority Exams", "IFR Air Law", "Radio Nav Theory"],
      highlight: true
    },
    {
      title: "03. Enroute Ops",
      subtitle: "The Airways System",
      desc: "Navigating the complex grid of high-altitude airways. Mastering communication, standard departures (SIDs), and arrival routes (STARs).",
      details: ["Airway Navigation", "ATC Procedures", "IFR Flight Planning"]
    },
    {
      title: "04. Precision Approach",
      subtitle: "Breaking Minimums",
      desc: "The ultimate IR skill. Mastering ILS, VOR, and GPS approaches down to the minimums, transitioning from instruments to the runway lights.",
      details: ["ILS/GLS Approaches", "Holding Patterns", "Final Skill Test"]
    }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Advanced Operational Rating"
        title="Instrument"
        accent="Rating."
        description="Master the art of flying by reference to instruments. Engineering the technical precision required for all-weather commercial operations."
      />

      {/* Intro Deep Dive */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Operational Precision</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Trusting the <br /> <span className="text-norwegian-red">Infrastructure.</span>
                 </h2>
                 <div className="space-y-6 text-zinc-500 text-[15px] font-medium uppercase tracking-tight leading-relaxed">
                    <p>
                      The Instrument Rating (IR) is where a pilot truly becomes a professional. It is the transition from 'visual flight' to 'procedural flight', where every move is governed by precise data and rigid legal frameworks.
                    </p>
                    <p>
                      Flying in IMC (Instrument Meteorological Conditions) requires a total rejection of your biological senses in favor of the aircraft's technical infrastructure. Disorientation is managed through discipline and technical mastery.
                    </p>
                    <p className="text-norwegian-navy font-black border-l-4 border-norwegian-red pl-6 py-2">
                      SkyGround's IR modules are engineered to build the 'Instrument Brain'—the ability to process complex navigation data under high-stress, zero-visibility conditions.
                    </p>
                 </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/ir-hero.png" 
                   alt="Instrument Flight IMC" 
                   fill 
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 border border-white/20">
                    <p className="text-[10px] font-black text-white uppercase tracking-[0.4em] mb-2">IMC Operations</p>
                    <p className="text-white text-sm font-bold uppercase tracking-widest">Mastering the Instrument Scan Pattern</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* The Roadmap Section */}
      <section className="py-32 px-6 bg-[#f2f2f2] border-y border-zinc-200">
        <div className="container mx-auto max-w-7xl">
          <div className="max-w-3xl mb-24">
            <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Rating Progression</span>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.85] mb-8">
              The IFR <br /> <span className="text-norwegian-red">Blueprint.</span>
            </h2>
            <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed">
              Mastering instrument flight is a logical progression through four operational stages. We provide the theoretical engine to guarantee your precision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 border border-zinc-200">
            {roadmapSteps.map((step, i) => (
              <div key={i} className={`p-10 bg-white relative group transition-all ${step.highlight ? "z-10 shadow-[0_20px_60px_rgba(0,0,0,0.1)]" : ""}`}>
                <div className="flex flex-col h-full">
                  <div className="flex justify-between items-start mb-8">
                     <span className="text-[10px] font-black text-norwegian-red uppercase tracking-[0.4em]">{step.title}</span>
                     {step.highlight && (
                       <span className="bg-norwegian-red text-white text-[8px] font-black uppercase tracking-widest px-2 py-1">Critical Phase</span>
                     )}
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tighter text-norwegian-navy mb-6 leading-none">{step.subtitle}</h3>
                  <p className="text-[12px] font-medium text-zinc-400 uppercase tracking-wider leading-relaxed mb-10 flex-1">
                    {step.desc}
                  </p>
                  <div className="space-y-3 pt-8 border-t border-zinc-100">
                     {step.details.map((detail, j) => (
                       <div key={j} className="flex items-center gap-3">
                          <CheckCircle2 size={12} className="text-norwegian-red" />
                          <span className="text-[9px] font-black uppercase tracking-widest text-norwegian-navy">{detail}</span>
                       </div>
                     ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Focus: Navigation */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="order-2 lg:order-1 relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/ir-tech.png" 
                   alt="Radio Navigation Precision" 
                   fill 
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute top-8 right-8 bg-norwegian-red text-white px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em]">
                    Precision ILS
                 </div>
              </div>
              <div className="order-1 lg:order-2">
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Navigation Systems</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Radio Navigation <br /> <span className="text-norwegian-red">Excellence.</span>
                 </h2>
                 <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-10">
                   From legacy VOR/NDB stations to modern GNSS/PBN procedures, SkyGround covers the entire spectrum of radio navigation theory.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {[
                      { icon: Radio, title: "Signals & Logic", desc: "Understanding how radio waves interact with the cockpit." },
                      { icon: Cpu, title: "Approach Logic", desc: "Mastering the geometry of the glideslope and localizer." },
                      { icon: Globe, title: "Global Network", desc: "Navigating the planetary grid of airways and waypoints." },
                      { icon: Shield, title: "Safety Protocol", desc: "Managing instrument failures and redundant systems." }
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
           </div>
        </div>
      </section>

      {/* Final Action Module */}
      <section className="py-24 px-6 bg-zinc-50 border-y border-zinc-200">
         <div className="container mx-auto max-w-7xl">
            <div className="bg-norwegian-navy p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden group">
               <div className="absolute top-0 left-0 w-1/2 h-full bg-norwegian-red/5 -skew-x-12 translate-x-[-20%] group-hover:translate-x-0 transition-transform duration-1000" />
               <div className="relative z-10 max-w-2xl">
                  <h3 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none mb-6">
                    Ready to Fly <br /> <span className="text-norwegian-red">the Clouds?</span>
                  </h3>
                  <p className="text-white/50 text-base font-medium uppercase tracking-tight">
                    Join the thousands of professional pilots who secured their IR theory with SkyGround's advanced modules.
                  </p>
               </div>
               <div className="relative z-10 flex flex-col sm:flex-row gap-6 w-full md:w-auto">
                  <Link href="/register" className="h-16 px-12 bg-norwegian-red text-white flex items-center justify-center text-[11px] font-black uppercase tracking-widest hover:bg-white hover:text-norwegian-navy transition-all rounded-sm shadow-xl shadow-black/20">
                     Start Engine
                  </Link>
                  <button className="h-16 px-12 border border-white/20 text-white flex items-center justify-center text-[11px] font-black uppercase tracking-widest hover:bg-white hover:text-norwegian-navy transition-all rounded-sm">
                     Contact Sales
                  </button>
               </div>
            </div>
         </div>
      </section>

      <Footer />
    </main>
  );
}
