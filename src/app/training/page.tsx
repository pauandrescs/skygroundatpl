"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { ArrowRight, Plane, Target, Shield, BookOpen, Zap, Clock, Globe, Cpu, CheckCircle2, Award } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function TrainingPage() {
  const modules = [
    {
      title: "ATPL Ground School",
      path: "/training/atpl",
      description: "The professional backbone. 14 subjects covering everything from thermodynamics to air law.",
      subjects: 14,
      duration: "650h",
      icon: Plane,
      level: "Professional"
    },
    {
      title: "CPL Modules",
      path: "/training/cpl",
      description: "Bridging the gap to commercial operations. Advanced performance and professional systems.",
      subjects: 9,
      duration: "250h",
      icon: Target,
      level: "Commercial"
    },
    {
      title: "PPL Preparation",
      path: "/training/ppl",
      description: "Foundational aeronautical knowledge. The starting point for every future captain.",
      subjects: 9,
      duration: "100h",
      icon: BookOpen,
      level: "Foundation"
    },
    {
      title: "Instrument Rating",
      path: "/training/ir",
      description: "The art of flying by reference. Mastery of IFR procedures and radio navigation.",
      subjects: 7,
      duration: "150h",
      icon: Shield,
      level: "Advanced"
    },
    {
      title: "Multi-Engine",
      path: "/training/me",
      description: "Managing dual-engine complexity. Redundancy systems and asymmetric thrust mastery.",
      subjects: 3,
      duration: "50h",
      icon: Zap,
      level: "Specialist"
    },
    {
      title: "Type Rating Prep",
      path: "/training/type-rating",
      description: "Final transition to the jet age. A320/B737 systems and airline SOP mastery.",
      subjects: 5,
      duration: "80h",
      icon: Clock,
      level: "Operational"
    }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Operational Intelligence"
        title="Training"
        accent="Catalog."
        description="A comprehensive suite of academic modules engineered for professional pilots. From initial foundation to jet transition."
      />

      {/* Philosophy Section */}
      <section className="py-32 px-6 bg-white overflow-hidden">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Our Methodology</span>
                 <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.85] mb-10">
                   Engineering the <br /> <span className="text-norwegian-red">Pilot Mindset.</span>
                 </h2>
                 <div className="space-y-8">
                    <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed">
                       At SkyGround, we don't just provide questions; we provide an academic infrastructure. Every module is built upon the logic of professional aviation—precision, redundancy, and continuous evaluation.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       {[
                         { icon: Globe, title: "EASA Standards", desc: "100% Compliance with ECQB 2024 blueprints." },
                         { icon: Cpu, title: "Data-Driven", desc: "Algorithmically optimized study paths for zero failure." }
                       ].map((item, i) => (
                         <div key={i} className="flex gap-4">
                            <div className="h-10 w-10 bg-norwegian-red text-white flex items-center justify-center rounded-sm shrink-0">
                               <item.icon size={20} />
                            </div>
                            <div>
                               <h4 className="text-[12px] font-black uppercase tracking-widest text-norwegian-navy mb-1">{item.title}</h4>
                               <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed">{item.desc}</p>
                            </div>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>
              <div className="relative">
                 <div className="absolute -inset-10 bg-norwegian-red/5 blur-3xl rounded-full" />
                 <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-2xl border border-zinc-100">
                    <Image 
                      src="/images/pilot-tablet.png" 
                      alt="Modern Training Infrastructure" 
                      fill 
                      className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                    />
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="py-32 px-6 bg-[#f2f2f2] border-y border-zinc-200">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-24">
             <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Academic Modules</span>
             <h2 className="text-5xl font-black uppercase tracking-tighter text-norwegian-navy">Professional Roadmap</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
            {modules.map((module, i) => (
              <Link 
                key={i} 
                href={module.path}
                className="group relative bg-white p-12 hover:z-10 transition-all duration-500 overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-12">
                     <div className="h-16 w-16 bg-norwegian-navy text-white flex items-center justify-center group-hover:bg-norwegian-red transition-all duration-500 rounded-sm">
                        <module.icon size={32} strokeWidth={1.5} />
                     </div>
                     <span className="text-[8px] font-black uppercase tracking-[0.2em] px-3 py-1 bg-zinc-50 text-zinc-400 group-hover:bg-norwegian-red group-hover:text-white transition-all">
                        {module.level}
                     </span>
                  </div>

                  <h3 className="text-2xl font-black uppercase tracking-tighter text-norwegian-navy mb-4 group-hover:text-norwegian-red transition-colors duration-500">
                    {module.title}
                  </h3>
                  
                  <p className="text-[13px] font-medium text-zinc-400 uppercase tracking-wider leading-relaxed mb-12">
                    {module.description}
                  </p>

                  <div className="flex items-center justify-between pt-10 border-t border-zinc-100">
                     <div className="flex gap-6">
                        <div className="flex flex-col">
                           <span className="text-[16px] font-black text-norwegian-navy leading-none mb-1">{module.subjects}</span>
                           <span className="text-[8px] font-black text-zinc-300 uppercase tracking-widest">Subjects</span>
                        </div>
                        <div className="flex flex-col">
                           <span className="text-[16px] font-black text-norwegian-navy leading-none mb-1">{module.duration}</span>
                           <span className="text-[8px] font-black text-zinc-300 uppercase tracking-widest">Duration</span>
                        </div>
                     </div>
                     <div className="h-10 w-10 rounded-full border border-zinc-100 flex items-center justify-center group-hover:bg-norwegian-red group-hover:border-norwegian-red group-hover:text-white transition-all duration-500">
                        <ArrowRight size={16} />
                     </div>
                  </div>
                </div>

                {/* Animated Background Element */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-zinc-50/50 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-norwegian-red/5 transition-colors duration-1000" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="py-32 px-6 bg-white">
         <div className="container mx-auto max-w-7xl">
            <div className="p-16 md:p-24 bg-norwegian-navy text-white rounded-sm relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:40px_40px] opacity-5" />
               
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
                  <div>
                     <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-8 block">Academic Standards</span>
                     <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.85] mb-8">
                       Certified <br /> <span className="text-norwegian-red">Infrastructure.</span>
                     </h2>
                     <p className="text-white/50 text-lg font-medium uppercase tracking-tight leading-relaxed mb-12">
                        SkyGround is engineered to exceed the rigorous requirements of EASA Part-FCL. Our systems are continuously updated to reflect the evolving ECQB (European Central Question Bank) blueprints.
                     </p>
                     <div className="space-y-4">
                        {[
                          "Official ECQB 2024 Synchronization",
                          "Verified Readiness Analytics",
                          "Multi-Agency Compliance Reporting",
                          "Enterprise Flight School Integration"
                        ].map((text, i) => (
                          <div key={i} className="flex items-center gap-4">
                             <CheckCircle2 size={16} className="text-norwegian-red" />
                             <span className="text-[10px] font-black uppercase tracking-[0.2em]">{text}</span>
                          </div>
                        ))}
                     </div>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-12">
                     <div className="h-40 w-40 border-4 border-white/5 rounded-full flex items-center justify-center relative">
                        <Award size={80} className="text-norwegian-red animate-pulse" />
                        <div className="absolute inset-0 border-4 border-norwegian-red rounded-full animate-ping opacity-20" />
                     </div>
                     <div className="text-center">
                        <p className="text-3xl font-black uppercase tracking-tighter mb-2">98.2% PASS RATE</p>
                        <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">Verified Student Performance</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Global CTA */}
      <section className="py-24 px-6 bg-zinc-50 text-center border-t border-zinc-200">
         <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy mb-8">
               Ready to Join the <br /> <span className="text-norwegian-red">Elite Class?</span>
            </h2>
            <Link 
              href="/register" 
              className="h-16 px-16 bg-norwegian-navy text-white inline-flex items-center justify-center text-[11px] font-black uppercase tracking-[0.3em] hover:bg-norwegian-red transition-all rounded-sm shadow-xl shadow-black/10"
            >
               Open Student Account <ArrowRight className="ml-4" size={16} />
            </Link>
         </div>
      </section>

      <Footer />
    </main>
  );
}
