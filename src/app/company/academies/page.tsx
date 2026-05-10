"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Globe, Users, Shield, Zap, Target, Cpu, CheckCircle2, LayoutDashboard, Database, BarChart3 } from "lucide-react";
import Image from "next/image";

export default function AcademiesPage() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Institutional Infrastructure"
        title="Academies"
        accent="Hub."
        description="Enterprise-grade training management systems for flight schools and universities. Centralize your student data, exams, and progress analytics."
      />

      {/* Integration Section */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="order-2 lg:order-1 relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/pilot-tablet.png" 
                   alt="Academy Integration" 
                   fill 
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute top-8 left-8 bg-norwegian-red text-white px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em]">
                    Enterprise Ready
                 </div>
              </div>
              <div className="order-1 lg:order-2">
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Flight School Ops</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Unified Training <br /> <span className="text-norwegian-red">Control.</span>
                 </h2>
                 <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-12">
                   Managing a modern flight school requires more than just aircraft; it requires a digital backbone. Our Academies Hub provides the tools to oversee every aspect of student performance in real-time.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {[
                      { icon: LayoutDashboard, title: "Central Dashboard", desc: "Monitor all students and instructors from a single interface." },
                      { icon: Database, title: "EASA Compliance", desc: "Automated reporting and record keeping for authority audits." },
                      { icon: BarChart3, title: "Predictive Analytics", desc: "Identify at-risk students before they fail official exams." },
                      { icon: Users, title: "Group Management", desc: "Scale your training operations with hierarchical user controls." }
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

      {/* Stats Section */}
      <section className="py-24 px-6 bg-norwegian-navy text-white overflow-hidden relative">
         <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
         </div>
         <div className="container mx-auto max-w-7xl relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12">
               <div className="max-w-xl">
                  <h3 className="text-4xl font-black uppercase tracking-tighter mb-6">Scale Your <br /> <span className="text-norwegian-red">Academy.</span></h3>
                  <p className="text-white/50 text-sm font-medium uppercase tracking-widest leading-relaxed">
                     Already integrated into 150+ leading ATOs across Europe and North America. Join the global infrastructure of aviation education.
                  </p>
               </div>
               <div className="flex flex-wrap gap-8">
                  <div className="p-8 bg-white/5 border border-white/10 text-center">
                     <p className="text-3xl font-black mb-1">99.2%</p>
                     <p className="text-[8px] font-black uppercase tracking-[0.3em] opacity-40 text-white">Efficiency Gain</p>
                  </div>
                  <div className="p-8 bg-white/5 border border-white/10 text-center">
                     <p className="text-3xl font-black mb-1">0%</p>
                     <p className="text-[8px] font-black uppercase tracking-[0.3em] opacity-40 text-white">Audit Deficiencies</p>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Partnership CTA */}
      <section className="py-24 px-6 bg-zinc-50 border-y border-zinc-200">
         <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy mb-8">
               Request an <br /> <span className="text-norwegian-red">Academy Demo.</span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
               <button className="h-16 px-12 bg-norwegian-navy text-white text-[11px] font-black uppercase tracking-widest hover:bg-norwegian-red transition-all rounded-sm">
                  Contact Enterprise Sales
               </button>
               <button className="h-16 px-12 border border-norwegian-navy text-norwegian-navy text-[11px] font-black uppercase tracking-widest hover:bg-norwegian-navy hover:text-white transition-all rounded-sm">
                  Download Whitepaper
               </button>
            </div>
         </div>
      </section>

      <Footer />
    </main>
  );
}
