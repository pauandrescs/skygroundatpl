"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Target, Shield, Zap, Cpu, Cloud, BarChart3, Clock, CheckCircle2, ArrowRight, Plane, Globe, Compass } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export default function PPLPage() {
  const roadmapSteps = [
    {
      title: "01. Ground School",
      subtitle: "The Fundamentals",
      desc: "Before taking to the skies, you must understand the invisible forces of nature and the laws of the air. This is where your journey begins.",
      details: ["9 Subjects Mastery", "Air Law & Procedures", "Meteorology Basics"]
    },
    {
      title: "02. Dual Instruction",
      subtitle: "Flight Training",
      desc: "Your first hours with an instructor. Mastering the aircraft, from straight and level flight to your first landings and emergency procedures.",
      details: ["Basic Maneuvers", "Radio Comms", "Takeoffs & Landings"],
      highlight: true
    },
    {
      title: "03. The First Solo",
      subtitle: "Ultimate Milestone",
      desc: "The most memorable moment in any pilot's career. Flying the aircraft alone for the first time, proving you have the skill and discipline to command.",
      details: ["Traffic Pattern Solo", "Solo Navigation", "Emergency Handling"]
    },
    {
      title: "04. Cross Country",
      subtitle: "Navigation Mastery",
      desc: "Leaving the home airport to explore new destinations. Mastering dead reckoning, radio navigation, and complex flight planning.",
      details: ["Triangle Navigation", "Airport Operations", "Final Skill Test"]
    }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="The Foundation of Flight"
        title="PPL"
        accent="Preparation."
        description="Every aviation career starts with a single flight. Engineering the theoretical and practical foundations required to earn your Private Pilot License."
      />

      {/* Intro Deep Dive */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Foundation Series</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Unlocking the <br /> <span className="text-norwegian-red">Skies.</span>
                 </h2>
                 <div className="space-y-6 text-zinc-500 text-[15px] font-medium uppercase tracking-tight leading-relaxed">
                    <p>
                      The Private Pilot License (PPL) is more than just a permit to fly; it is the fundamental infrastructure of your aeronautical knowledge. 
                    </p>
                    <p>
                      At SkyGround, we've distilled the complex physics of aerodynamics and the rigid structure of air law into an intuitive, high-performance learning system. We don't just help you pass exams; we build the core instincts of a pilot.
                    </p>
                    <p className="text-norwegian-navy font-black border-l-4 border-norwegian-red pl-6 py-2">
                      Our PPL prep engine is designed for efficiency, ensuring you master the 9 mandatory subjects with absolute confidence before your first official checkride.
                    </p>
                 </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/ppl-hero.png" 
                   alt="Cessna 172 Flight" 
                   fill 
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 border border-white/20">
                    <p className="text-[10px] font-black text-white uppercase tracking-[0.4em] mb-2">Primary Training</p>
                    <p className="text-white text-sm font-bold uppercase tracking-widest">Foundation of Aeronautical Knowledge</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* The Roadmap Section */}
      <section className="py-32 px-6 bg-[#f2f2f2] border-y border-zinc-200">
        <div className="container mx-auto max-w-7xl">
          <div className="max-w-3xl mb-24">
            <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Training Roadmap</span>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.85] mb-8">
              PPL <br /> <span className="text-norwegian-red">Milestones.</span>
            </h2>
            <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed">
              Earning your PPL is a structured journey through four critical phases. SkyGround supports your theoretical development every step of the way.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 border border-zinc-200">
            {roadmapSteps.map((step, i) => (
              <div key={i} className={`p-10 bg-white relative group transition-all ${step.highlight ? "z-10 shadow-[0_20px_60px_rgba(0,0,0,0.1)]" : ""}`}>
                <div className="flex flex-col h-full">
                  <div className="flex justify-between items-start mb-8">
                     <span className="text-[10px] font-black text-norwegian-red uppercase tracking-[0.4em]">{step.title}</span>
                     {step.highlight && (
                       <span className="bg-norwegian-red text-white text-[8px] font-black uppercase tracking-widest px-2 py-1">Theory Phase</span>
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

      {/* Technical Focus: The Dashboard */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="order-2 lg:order-1 relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/ppl-tech.png" 
                   alt="Student Pilot Cockpit" 
                   fill 
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute top-8 right-8 bg-norwegian-red text-white px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em]">
                    Initial Solo Prep
                 </div>
              </div>
              <div className="order-1 lg:order-2">
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Academic Engine</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Engineered for <br /> <span className="text-norwegian-red">The Next Generation.</span>
                 </h2>
                 <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-10">
                   We've replaced outdated textbooks with a dynamic, data-driven learning ecosystem. Understand the why, not just the how.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {[
                      { icon: Compass, title: "Nav Logic", desc: "Mastering the fundamentals of dead reckoning and pilotage." },
                      { icon: Cpu, title: "Smart Study", desc: "Our algorithm adapts to your weak points in real-time." },
                      { icon: Globe, title: "Meteorology", desc: "Understanding the atmosphere from a pilot's perspective." },
                      { icon: Shield, title: "Law & Regs", desc: "Navigating the legal framework of private aviation." }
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
                    Start Your <br /> <span className="text-norwegian-red">Aviation Journey.</span>
                  </h3>
                  <p className="text-white/50 text-base font-medium uppercase tracking-tight">
                    Join thousands of student pilots who started their journey with SkyGround's PPL prep.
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
