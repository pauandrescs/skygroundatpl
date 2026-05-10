"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Book, CheckCircle2, Zap, Shield, Globe, Cpu, Anchor, Navigation, Activity, Search, FileText } from "lucide-react";
import Image from "next/image";

export default function SyllabusPage() {
  const subjects = [
    { code: "010", name: "Air Law", desc: "International agreements, regulations, and flight rules.", icon: Shield },
    { code: "021", name: "Aircraft General Knowledge", desc: "Airframes, systems, electrics, and powerplants.", icon: Cpu },
    { code: "022", name: "Instrumentation", desc: "Flight instruments, automation, and glass cockpit systems.", icon: Activity },
    { code: "031", name: "Mass & Balance", desc: "Static and dynamic aircraft stability and center of gravity.", icon: Zap },
    { code: "032", name: "Performance", desc: "Takeoff, climb, cruise, and landing data for all phases.", icon: Activity },
    { code: "033", name: "Flight Planning", desc: "Operational flight plans, fuel calculations, and ATS routes.", icon: MapPin },
    { code: "040", name: "Human Performance", desc: "Aviation physiology and human factor psychology.", icon: Users },
    { code: "050", name: "Meteorology", desc: "Atmospheric physics, weather charts, and hazard detection.", icon: Cloud },
    { code: "061", name: "General Navigation", desc: "Chart work, dead reckoning, and aeronautical calculations.", icon: Navigation },
    { code: "062", name: "Radio Navigation", desc: "VOR, NDB, ILS, and Satellite-based augmentation systems.", icon: Globe },
    { code: "070", name: "Operational Procedures", desc: "SOPs, emergency handling, and safety management.", icon: CheckCircle2 },
    { code: "081", name: "Principles of Flight", desc: "Aerodynamics, high-speed flight, and stability logic.", icon: Plane },
    { code: "090", name: "VFR Communications", desc: "Standard radio protocols for visual flight operations.", icon: Radio },
    { code: "090", name: "IFR Communications", desc: "Instrument flight communication and ATC coordination.", icon: Radio }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Knowledge Infrastructure"
        title="Training"
        accent="Syllabus."
        description="A technical breakdown of the 14 ATPL subjects. Engineering the most comprehensive curriculum compliant with EASA ECQB 2024 standards."
      />

      {/* Compliance Section */}
      <section className="py-24 px-6 bg-white border-b border-zinc-100">
         <div className="container mx-auto max-w-4xl text-center">
            <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Curriculum Standards</span>
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-norwegian-navy mb-8">
               ECQB 2024 <br /> <span className="text-norwegian-red">Verified.</span>
            </h2>
            <p className="text-zinc-500 text-[13px] font-medium uppercase tracking-tight leading-relaxed">
               Every question in the SkyGround database is mapped to a specific Learning Objective (LO) defined by the European Central Question Bank. We ensure 100% curriculum coverage across all subjects.
            </p>
         </div>
      </section>

      {/* Subjects Grid */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-zinc-100 border border-zinc-100">
              {subjects.map((subject, i) => (
                <div key={i} className="bg-white p-10 hover:bg-zinc-50 transition-all group">
                   <div className="flex justify-between items-start mb-8">
                      <span className="text-[10px] font-black text-norwegian-red uppercase tracking-widest">{subject.code}</span>
                      <subject.icon size={20} className="text-zinc-200 group-hover:text-norwegian-red transition-colors" />
                   </div>
                   <h3 className="text-[15px] font-black uppercase tracking-widest text-norwegian-navy mb-4 leading-tight">{subject.name}</h3>
                   <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed mb-8">{subject.desc}</p>
                   <div className="flex items-center gap-2">
                      <div className="h-1 w-full bg-zinc-100">
                         <div className="h-full bg-norwegian-red/20 w-[100%]" />
                      </div>
                      <span className="text-[8px] font-black uppercase tracking-widest text-zinc-300">100%</span>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Database Depth */}
      <section className="py-24 px-6 bg-[#f2f2f2] border-y border-zinc-200 overflow-hidden">
         <div className="container mx-auto max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
               <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-2xl">
                  <Image 
                    src="/images/atpl-tech.png" 
                    alt="Knowledge Database Depth" 
                    fill 
                    className="object-cover grayscale"
                  />
                  <div className="absolute inset-0 bg-norwegian-navy/60" />
                  <div className="absolute inset-0 flex items-center justify-center">
                     <div className="text-center">
                        <p className="text-5xl font-black text-white mb-2 tracking-tighter">15,000+</p>
                        <p className="text-[10px] font-black text-norwegian-red uppercase tracking-[0.4em]">LO-Mapped Questions</p>
                     </div>
                  </div>
               </div>
               <div>
                  <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Technical Precision</span>
                  <h2 className="text-4xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                    Depth at every <br /> <span className="text-norwegian-red">Learning Objective.</span>
                  </h2>
                  <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-12">
                    SkyGround doesn't just provide questions; we provide the entire structural knowledge required by the authority. Every subject is broken down into its granular sub-topics for surgical study.
                  </p>
                  <button className="h-16 px-12 bg-norwegian-navy text-white text-[11px] font-black uppercase tracking-[0.2em] hover:bg-norwegian-red transition-all rounded-sm">
                     Explore Full Syllabus Map
                  </button>
               </div>
            </div>
         </div>
      </section>

      <Footer />
    </main>
  );
}

import { MapPin, Users, Cloud, Radio, Plane } from "lucide-react";
