"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Target, Shield, Zap, Cpu, Cloud, BarChart3, Clock, CheckCircle2, ArrowRight, Plane, Globe, LayoutDashboard } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export default function TypeRatingPage() {
  const roadmapSteps = [
    {
      title: "01. Systems Ground School",
      subtitle: "Technical Mastery",
      desc: "Deep dive into the specific aircraft's systems. From hydraulic circuits to the logic of the flight management computer (FMS).",
      details: ["CBT Computer Training", "System Architecture", "Performance Data"]
    },
    {
      title: "02. FBS Training",
      subtitle: "Fixed Base Simulator",
      desc: "First contact with the cockpit. Mastering the flows, checklists, and standard operating procedures (SOPs) in a static environment.",
      details: ["SOP Discipline", "Cockpit Familiarization", "Normal Procedures"],
      highlight: true
    },
    {
      title: "03. FFS Phase",
      subtitle: "Full Flight Simulator",
      desc: "The peak of training. Managing complex emergencies, catastrophic failures, and high-stress scenarios in a motion-simulated environment.",
      details: ["Hydraulic Motion", "LVO Operations", "Emergency Handling"]
    },
    {
      title: "04. Base Training",
      subtitle: "Zero Flight Time",
      desc: "The final transition to the real aircraft. Performing takeoffs and landings in a real jet before moving to line training with passengers.",
      details: ["Touch and Goes", "Aircraft Handling", "Final Certification"]
    }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Jet Transition Infrastructure"
        title="Type Rating"
        accent="Prep."
        description="Transitioning to the commercial jet age. Engineering the theoretical and procedural mastery required to command modern narrow-body airliners."
      />

      {/* Intro Deep Dive */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">The Jet Age</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Mastering Modern <br /> <span className="text-norwegian-red">Airliners.</span>
                 </h2>
                 <div className="space-y-6 text-zinc-500 text-[15px] font-medium uppercase tracking-tight leading-relaxed">
                    <p>
                      A Type Rating is the ultimate certification for a commercial pilot. It represents the transition from generic flight principles to the specific technical mastery of a complex jet like the A320 or B737.
                    </p>
                    <p>
                      In this phase, you are no longer just a pilot; you are a systems manager. Mastery of Fly-By-Wire logic and Flight Management Systems (FMS) is the core of operational safety in the airline environment.
                    </p>
                    <p className="text-norwegian-navy font-black border-l-4 border-norwegian-red pl-6 py-2">
                      SkyGround's Type Rating Prep modules are engineered to bridge the gap between initial flight training and the high-density requirements of airline ground schools.
                    </p>
                 </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/type-rating-hero.png" 
                   alt="Full Flight Simulator" 
                   fill 
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 border border-white/20">
                    <p className="text-[10px] font-black text-white uppercase tracking-[0.4em] mb-2">Simulated Reality</p>
                    <p className="text-white text-sm font-bold uppercase tracking-widest">Full Flight Simulator (FFS) Level D Standards</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* The Roadmap Section */}
      <section className="py-32 px-6 bg-[#f2f2f2] border-y border-zinc-200">
        <div className="container mx-auto max-w-7xl">
          <div className="max-w-3xl mb-24">
            <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Operational Roadmap</span>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.85] mb-8">
              The Transition <br /> <span className="text-norwegian-red">Blueprint.</span>
            </h2>
            <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed">
              Advancing to a Type Rating involves four critical phases. We provide the theoretical engine to ensure your transition to the professional flight deck is seamless.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 border border-zinc-200">
            {roadmapSteps.map((step, i) => (
              <div key={i} className={`p-10 bg-white relative group transition-all ${step.highlight ? "z-10 shadow-[0_20px_60px_rgba(0,0,0,0.1)]" : ""}`}>
                <div className="flex flex-col h-full">
                  <div className="flex justify-between items-start mb-8">
                     <span className="text-[10px] font-black text-norwegian-red uppercase tracking-[0.4em]">{step.title}</span>
                     {step.highlight && (
                       <span className="bg-norwegian-red text-white text-[8px] font-black uppercase tracking-widest px-2 py-1">Ground Phase</span>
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

      {/* Technical Focus: Automation */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="order-2 lg:order-1 relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/type-rating-tech.png" 
                   alt="Aircraft Systems Architecture" 
                   fill 
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute top-8 right-8 bg-norwegian-red text-white px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em]">
                    Systems Logic
                 </div>
              </div>
              <div className="order-1 lg:order-2">
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Automation Excellence</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Systems & <br /> <span className="text-norwegian-red">SOP Mastery.</span>
                 </h2>
                 <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-10">
                   Moving to the jet cockpit means mastering the 'Logic of the Machine'. We focus on the core automation principles that govern modern commercial flight.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {[
                      { icon: LayoutDashboard, title: "FMS Logic", desc: "Mastering the Flight Management System interface and data entry." },
                      { icon: Cpu, title: "Auto-Flight", desc: "Understanding Autopilot and Auto-throttle modes and transitions." },
                      { icon: Globe, title: "EFIS Standards", desc: "High-level information management across glass cockpit displays." },
                      { icon: Shield, title: "SOP Discipline", desc: "Adhering to professional airline standard operating procedures." }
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
                    Ready for the <br /> <span className="text-norwegian-red">Left Seat?</span>
                  </h3>
                  <p className="text-white/50 text-base font-medium uppercase tracking-tight">
                    Join the elite pilots who used SkyGround to bridge the gap to the commercial jet age.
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
