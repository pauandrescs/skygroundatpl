"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Target, Shield, Zap, Cpu, Cloud, BarChart3, Clock, CheckCircle2, ArrowRight, Plane, Globe, LifeBuoy } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ATPLPage() {
  const roadmapSteps = [
    {
      title: "01. Initial Clearance",
      subtitle: "PPL Requirements",
      desc: "Every captain starts here. Before you can touch commercial theory, you must master the basics of flight. The PPL is your entry ticket to the professional world.",
      details: ["Minimum 45 Flight Hours", "Class 2 Medical Certificate", "Cross-Country Navigation"]
    },
    {
      title: "02. The Theoretical Grind",
      subtitle: "ATPL Ground School",
      desc: "This is the 'Frozen ATPL' phase. 650 hours of intensive study where you learn the laws of physics, law, and meteorology that govern the skies.",
      details: ["14 Authority Exams", "ECQB Compliance", "High-Stress Environment"],
      highlight: true
    },
    {
      title: "03. Advanced Operations",
      subtitle: "CPL / ME / IR",
      desc: "Transition from theory to professional flight. Master complex multi-engine aircraft and fly solely by reference to instruments in all weather conditions.",
      details: ["Precision Maneuvers", "IFR Procedures", "Multi-Engine Mastery"]
    },
    {
      title: "04. Jet Orientation",
      subtitle: "APS MCC & Type Rating",
      desc: "The final leap. Learning to work in a multi-pilot cockpit and mastering a specific aircraft type like the Airbus A320 or Boeing 737.",
      details: ["Multi-Crew Cooperation", "Jet Systems Mastery", "Airline SOPs"]
    }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Professional Pilot Infrastructure"
        title="ATPL"
        accent="Strategy."
        description="Engineering the path from student pilot to the flight deck. A comprehensive technical deep dive into the most critical phase of your aviation career."
      />

      {/* Intro Deep Dive */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Executive Summary</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   The Most Demanding <br /> <span className="text-norwegian-red">Phase of Training.</span>
                 </h2>
                 <div className="space-y-6 text-zinc-500 text-[15px] font-medium uppercase tracking-tight leading-relaxed">
                    <p>
                      Airline Transport Pilot License (ATPL) theoretical knowledge is not just a requirement; it is the fundamental infrastructure upon which your entire career will be built. 
                    </p>
                    <p>
                      For approximately 12 to 18 months, you will be immersed in a high-density learning environment, processing thousands of pages of technical data, from the intricacies of gas turbine engines to the complex patterns of global meteorology.
                    </p>
                    <p className="text-norwegian-navy font-black border-l-4 border-norwegian-red pl-6 py-2">
                      At SkyGround, we have engineered a system that eliminates the 'noise' and focuses exclusively on the logic required to pass the ECQB examinations with a 90%+ average.
                    </p>
                 </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/atpl-tech.png" 
                   alt="Technical Inspection" 
                   fill 
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 border border-white/20">
                    <p className="text-[10px] font-black text-white uppercase tracking-[0.4em] mb-2">Systems Integration</p>
                    <p className="text-white text-sm font-bold uppercase tracking-widest">Mastering Aircraft General Knowledge (AGK)</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* The Roadmap Section */}
      <section className="py-32 px-6 bg-[#f2f2f2] border-y border-zinc-200">
        <div className="container mx-auto max-w-7xl">
          <div className="max-w-3xl mb-24">
            <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Carrier Roadmap</span>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.85] mb-8">
              The Path to the <br /> <span className="text-norwegian-red">Flight Deck.</span>
            </h2>
            <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed">
              Becoming an airline pilot is a multi-stage operational journey. The ATPL Theoretical phase is the single most significant bottleneck. Here is how you navigate it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 border border-zinc-200">
            {roadmapSteps.map((step, i) => (
              <div key={i} className={`p-10 bg-white relative group transition-all ${step.highlight ? "z-10 shadow-[0_20px_60px_rgba(0,0,0,0.1)]" : ""}`}>
                <div className="flex flex-col h-full">
                  <div className="flex justify-between items-start mb-8">
                     <span className="text-[10px] font-black text-norwegian-red uppercase tracking-[0.4em]">{step.title}</span>
                     {step.highlight && (
                       <span className="bg-norwegian-red text-white text-[8px] font-black uppercase tracking-widest px-2 py-1">Active Now</span>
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

      {/* Full Width Visual */}
      <section className="h-[600px] relative w-full overflow-hidden">
         <Image 
           src="/images/atpl-hero.png" 
           alt="Cockpit Sunset" 
           fill 
           className="object-cover"
         />
         <div className="absolute inset-0 bg-gradient-to-r from-norwegian-navy/80 via-norwegian-navy/20 to-transparent" />
         <div className="absolute inset-0 flex items-center px-6 md:px-20">
            <div className="max-w-2xl">
               <span className="text-[11px] font-black uppercase tracking-[0.4em] text-norwegian-red mb-6 block">The Objective</span>
               <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white leading-[0.85] mb-8">
                  Visualize <br /> your <span className="text-norwegian-red">Final Goal.</span>
               </h2>
               <p className="text-white/60 text-lg font-medium uppercase tracking-tight max-w-lg mb-10">
                 The thousands of questions and hours of study lead to this. We provide the tools to ensure your transition to the professional cockpit is seamless.
               </p>
               <div className="flex gap-12">
                  <div className="flex flex-col gap-2">
                     <span className="text-3xl font-black text-white">1,200+</span>
                     <span className="text-[9px] font-black text-white/40 uppercase tracking-widest">Active Captains</span>
                  </div>
                  <div className="flex flex-col gap-2">
                     <span className="text-3xl font-black text-white">98.2%</span>
                     <span className="text-[9px] font-black text-white/40 uppercase tracking-widest">Pass Rate</span>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Training Engine Features */}
      <section className="py-32 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="text-center mb-24">
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Technical Standards</span>
              <h2 className="text-5xl font-black uppercase tracking-tighter text-norwegian-navy">System Capabilities</h2>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { icon: Cpu, title: "AI Readiness Engine", desc: "Our proprietary algorithm analyzes your mock exam history to predict your performance in the real authority examination center." },
                { icon: Cloud, title: "Cloud Synchronization", desc: "Your progress, notes, and weak points are synchronized across web, iOS, and Android in real-time." },
                { icon: Globe, title: "EASA ECQB 2024", desc: "The most up-to-date database in the market, synchronized with the latest EASA blueprints and candidate feedback." },
                { icon: LifeBuoy, title: "Instructor Support", desc: "Direct access to our subject matter experts for clarification on complex theoretical concepts." },
                { icon: Clock, title: "Exam Simulation", desc: "Facing the clock is the hardest part. Our simulators recreate the exact interface of official examination centers." },
                { icon: Shield, title: "Verified Security", desc: "Your data is protected by enterprise-grade encryption, ensuring your academic record remains secure." }
              ].map((item, i) => (
                <div key={i} className="group p-8 border border-zinc-100 hover:border-norwegian-red transition-all">
                   <div className="h-14 w-14 bg-norwegian-navy text-white flex items-center justify-center mb-8 group-hover:bg-norwegian-red transition-all rounded-sm">
                      <item.icon size={26} strokeWidth={1.5} />
                   </div>
                   <h4 className="text-[14px] font-black uppercase tracking-widest text-norwegian-navy mb-4">{item.title}</h4>
                   <p className="text-[12px] font-medium text-zinc-400 uppercase tracking-wider leading-relaxed">{item.desc}</p>
                </div>
              ))}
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
                    Ready to Begin your <br /> <span className="text-norwegian-red">Theory Mission?</span>
                  </h3>
                  <p className="text-white/50 text-base font-medium uppercase tracking-tight">
                    Join over 12,000 pilots who have used SkyGround to secure their future in the airline industry.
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
