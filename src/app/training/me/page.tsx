"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Target, Shield, Zap, Cpu, Cloud, BarChart3, Clock, CheckCircle2, ArrowRight, Plane, Globe, Activity } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export default function MEPage() {
  const roadmapSteps = [
    {
      title: "01. Transition Prep",
      subtitle: "The Twin Mindset",
      desc: "Moving from single-engine simplicity to the complexity of multi-engine systems. Understanding the logic of redundancy and the mechanics of dual powerplants.",
      details: ["Dual Throttle Logic", "Propeller Synchronization", "Systems Overlap"]
    },
    {
      title: "02. MEP Theory",
      subtitle: "Performance Logic",
      desc: "Deep dive into Class B aircraft performance. Mastering the mathematical and physical limits of multi-engine piston aircraft in all flight regimes.",
      details: ["Single Engine Climb", "Vmc Calculation", "Accelerate-Stop Distances"],
      highlight: true
    },
    {
      title: "03. Asymmetric Ops",
      subtitle: "Critical Engine",
      desc: "The core of ME training. Learning to manage the aircraft when one engine fails. Mastering the physical forces of yaw and roll under asymmetric thrust.",
      details: ["Engine Failure Drills", "Critical Engine ID", "Zero Side-Slip Mastery"]
    },
    {
      title: "04. Pro Mastery",
      subtitle: "Multi-Engine Rating",
      desc: "Finalizing your transition. Proving your ability to handle complex emergencies and high-performance operations in a professional environment.",
      details: ["Asymmetric Approaches", "Emergency Go-Arounds", "ME Skill Test"]
    }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Specialization Rating"
        title="Multi"
        accent="Engine."
        description="Transition to multi-engine operations with focused technical mastery. Engineering the precision required to manage dual-engine complexity and asymmetric safety."
      />

      {/* Intro Deep Dive */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Redundancy Mastery</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   The Power of <br /> <span className="text-norwegian-red">Redundancy.</span>
                 </h2>
                 <div className="space-y-6 text-zinc-500 text-[15px] font-medium uppercase tracking-tight leading-relaxed">
                    <p>
                      The Multi-Engine Piston (MEP) rating is a critical milestone for any professional pilot. It introduces the complexity of managing multiple systems and the unique aerodynamic challenges of asymmetric thrust.
                    </p>
                    <p>
                      In this phase, 'safety through redundancy' becomes a lived reality. You learn to manage the aircraft's performance when the 'unthinkable' happens, turning an engine failure into a managed operational procedure.
                    </p>
                    <p className="text-norwegian-navy font-black border-l-4 border-norwegian-red pl-6 py-2">
                      SkyGround's ME modules are engineered to simplify the complex mathematics of multi-engine performance, ensuring you have the theoretical baseline to handle any emergency.
                    </p>
                 </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/me-hero.png" 
                   alt="Multi-Engine Flight" 
                   fill 
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 border border-white/20">
                    <p className="text-[10px] font-black text-white uppercase tracking-[0.4em] mb-2">High Performance</p>
                    <p className="text-white text-sm font-bold uppercase tracking-widest">Mastering Twin-Engine Aerodynamics</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* The Roadmap Section */}
      <section className="py-32 px-6 bg-[#f2f2f2] border-y border-zinc-200">
        <div className="container mx-auto max-w-7xl">
          <div className="max-w-3xl mb-24">
            <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Rating Roadmap</span>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.85] mb-8">
              The Twin <br /> <span className="text-norwegian-red">Clearance.</span>
            </h2>
            <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed">
              Advancing to a Multi-Engine rating involves four critical operational stages. We provide the theoretical engine to ensure your safety and precision.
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

      {/* Technical Focus: Controls */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="order-2 lg:order-1 relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/me-tech.png" 
                   alt="Multi-Engine Controls" 
                   fill 
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute top-8 right-8 bg-norwegian-red text-white px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em]">
                    Dual Control Logic
                 </div>
              </div>
              <div className="order-1 lg:order-2">
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Asymmetric Mastery</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Engine-Out <br /> <span className="text-norwegian-red">Operational Logic.</span>
                 </h2>
                 <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-10">
                   Handling an engine failure isn't just about strength; it's about understanding the physics of asymmetric thrust and the critical speeds that govern safety.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {[
                      { icon: Activity, title: "Vmc Dynamics", desc: "Mastering the physics of the Minimum Controllable Speed." },
                      { icon: Cpu, title: "Critical Engine", desc: "Understanding why one engine's failure is more dangerous than the other." },
                      { icon: Globe, title: "Climb Performance", desc: "Calculating the narrow margins of single-engine flight." },
                      { icon: Shield, title: "Feathering Logic", desc: "Operational mastery of propeller pitch in emergencies." }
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
                    Ready to Double <br /> <span className="text-norwegian-red">Your Power?</span>
                  </h3>
                  <p className="text-white/50 text-base font-medium uppercase tracking-tight">
                    Join the elite pilots who mastered multi-engine theory with SkyGround's specialization modules.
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
