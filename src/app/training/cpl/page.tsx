"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Target, Shield, Zap, Cpu, Cloud, BarChart3, Clock, CheckCircle2, ArrowRight, Plane, Globe, Navigation } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export default function CPLPage() {
  const roadmapSteps = [
    {
      title: "01. PPL Foundation",
      subtitle: "Entry Requirements",
      desc: "The transition to professional training requires a rock-solid PPL base. You must demonstrate mastery over basic flight principles before entering the commercial phase.",
      details: ["Minimum 150 Total Hours", "Valid PPL(A) License", "Night Rating Completion"]
    },
    {
      title: "02. Commercial Theory",
      subtitle: "CPL Modules",
      desc: "Nine subjects focused on the operational and technical complexities of commercial flight. This phase bridge the gap between private and airline-level knowledge.",
      details: ["9 Authority Exams", "Professional Air Law", "Advanced Performance"],
      highlight: true
    },
    {
      title: "03. Skill Mastery",
      subtitle: "Advanced Maneuvers",
      desc: "Practical training moves to complex aircraft. You'll master precision maneuvers, advanced navigation, and commercial-grade flight planning.",
      details: ["Complex Aircraft Ops", "Precision VFR Nav", "Commercial Skill Test"]
    },
    {
      title: "04. Pro Operations",
      subtitle: "Pilot in Command",
      desc: "Finalizing your transition. Mastering the responsibilities of a commercial pilot, including cargo, charter, and instructional operations.",
      details: ["PIC Time Building", "Commercial Privileges", "Operational Safety"]
    }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Commercial Aviation Infrastructure"
        title="CPL"
        accent="Strategy."
        description="Transitioning from private to professional. Engineering the systems and knowledge required to operate commercial aircraft in complex environments."
      />

      {/* Intro Deep Dive */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Professional Transition</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Mastering Commercial <br /> <span className="text-norwegian-red">Operations.</span>
                 </h2>
                 <div className="space-y-6 text-zinc-500 text-[15px] font-medium uppercase tracking-tight leading-relaxed">
                    <p>
                      The Commercial Pilot License (CPL) is the bridge between flight as a hobby and flight as a career. It requires a fundamental shift in mindset from 'passenger safety' to 'operational excellence'.
                    </p>
                    <p>
                      In this phase, you are no longer just flying a plane; you are managing a complex machine within a professional regulatory framework. Mastery of advanced performance and air law is non-negotiable.
                    </p>
                    <p className="text-norwegian-navy font-black border-l-4 border-norwegian-red pl-6 py-2">
                      SkyGround's CPL modules are specifically engineered to prepare you for the increased complexity of professional examinations and flight tests.
                    </p>
                 </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/cpl-hero.png" 
                   alt="CPL Training Aircraft" 
                   fill 
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 border border-white/20">
                    <p className="text-[10px] font-black text-white uppercase tracking-[0.4em] mb-2">Operational Readiness</p>
                    <p className="text-white text-sm font-bold uppercase tracking-widest">Multi-Engine Piston (MEP) Preparation</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* The Roadmap Section */}
      <section className="py-32 px-6 bg-[#f2f2f2] border-y border-zinc-200">
        <div className="container mx-auto max-w-7xl">
          <div className="max-w-3xl mb-24">
            <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Career Progression</span>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.85] mb-8">
              Commercial <br /> <span className="text-norwegian-red">Clearance.</span>
            </h2>
            <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed">
              Advancing to a Commercial Pilot License involves four critical stages. We provide the theoretical backbone to ensure your transition is seamless.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 border border-zinc-200">
            {roadmapSteps.map((step, i) => (
              <div key={i} className={`p-10 bg-white relative group transition-all ${step.highlight ? "z-10 shadow-[0_20px_60px_rgba(0,0,0,0.1)]" : ""}`}>
                <div className="flex flex-col h-full">
                  <div className="flex justify-between items-start mb-8">
                     <span className="text-[10px] font-black text-norwegian-red uppercase tracking-[0.4em]">{step.title}</span>
                     {step.highlight && (
                       <span className="bg-norwegian-red text-white text-[8px] font-black uppercase tracking-widest px-2 py-1">Active Stage</span>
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

      {/* Technical Focus: Glass Cockpit */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="order-2 lg:order-1 relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/cpl-tech.png" 
                   alt="G1000 Glass Cockpit" 
                   fill 
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute top-8 right-8 bg-norwegian-red text-white px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em]">
                    Digital Standards
                 </div>
              </div>
              <div className="order-1 lg:order-2">
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Avionics Integration</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Modern Glass <br /> <span className="text-norwegian-red">Cockpit Mastery.</span>
                 </h2>
                 <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-10">
                   Today's commercial environment demands total mastery of glass cockpit systems like the Garmin G1000. SkyGround includes specialized training for digital avionics.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {[
                      { icon: Navigation, title: "Moving Map", desc: "Advanced VFR/IFR navigation logic." },
                      { icon: Cpu, title: "System Logic", desc: "Understanding engine and system digital monitoring." },
                      { icon: Shield, title: "Backup Ops", desc: "Managing system failures in digital cockpits." },
                      { icon: Cloud, title: "Data Integration", desc: "Real-time weather and traffic awareness." }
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
                    Ready to Go <br /> <span className="text-norwegian-red">Professional?</span>
                  </h3>
                  <p className="text-white/50 text-base font-medium uppercase tracking-tight">
                    Join the thousands of professional pilots who secured their CPL theory with SkyGround.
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
