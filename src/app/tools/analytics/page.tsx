"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BarChart3, TrendingUp, Cpu, CheckCircle2, Shield, Zap, Globe, Activity, PieChart } from "lucide-react";
import Image from "next/image";

export default function AnalyticsPage() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Data Infrastructure"
        title="Performance"
        accent="Analytics."
        description="Deep-dive into your training data. Engineering the metrics that bridge the gap between student preparation and professional airline standards."
      />

      {/* Analytics Section */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Intelligence Systems</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Deciphering Your <br /> <span className="text-norwegian-red">Operational Data.</span>
                 </h2>
                 <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-12">
                   Raw data is useless without context. SkyGround Performance Analytics translates your training history into actionable insights, showing exactly where your strengths lie and where you need to focus to ensure a zero-failure official exam.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {[
                      { icon: Activity, title: "Mastery Index", desc: "A proprietary metric evaluating your depth of understanding." },
                      { icon: TrendingUp, title: "Trend Analysis", desc: "Visualizing your improvement curve over months of training." },
                      { icon: PieChart, title: "Subject Balance", desc: "Ensuring all 14 subjects are balanced for the authority exam." },
                      { icon: Cpu, title: "AI Benchmarking", desc: "Comparing your performance against global airline entrance standards." }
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
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/atpl-tech.png" 
                   alt="Technical Analytics Environment" 
                   fill 
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 border border-white/20 text-white">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-2">Metrics Infrastructure</p>
                    <p className="text-sm font-bold uppercase tracking-widest">High-Precision Performance Evaluation</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Metrics Grid */}
      <section className="py-32 px-6 bg-[#f2f2f2] border-y border-zinc-200">
        <div className="container mx-auto max-w-7xl">
           <div className="text-center mb-24">
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Analytical Logic</span>
              <h2 className="text-5xl font-black uppercase tracking-tighter text-norwegian-navy">Data Depth.</h2>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
              {[
                { title: "LO Heatmaps", desc: "Identify specific learning objectives where your mastery is below threshold.", icon: BarChart3 },
                { title: "Time Management", desc: "Analyzing your speed per question to optimize time during official exams.", icon: Clock },
                { title: "Readiness Audit", desc: "A comprehensive final report generated before you book your official sitting.", icon: Shield }
              ].map((feature, i) => (
                <div key={i} className="bg-white p-16 hover:bg-zinc-50 transition-all group">
                   <div className="h-14 w-14 bg-norwegian-navy text-white flex items-center justify-center mb-10 rounded-sm group-hover:bg-norwegian-red transition-all">
                      <feature.icon size={28} />
                   </div>
                   <h3 className="text-2xl font-black uppercase tracking-tighter text-norwegian-navy mb-4">{feature.title}</h3>
                   <p className="text-[13px] font-medium text-zinc-400 uppercase tracking-wider leading-relaxed">{feature.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-white text-center">
         <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy mb-8">
               Audit Your <br /> <span className="text-norwegian-red">Readiness.</span>
            </h2>
            <button className="h-16 px-16 bg-norwegian-navy text-white text-[11px] font-black uppercase tracking-[0.3em] hover:bg-norwegian-red transition-all rounded-sm shadow-xl shadow-black/10">
               Open Analytics
            </button>
         </div>
      </section>

      <Footer />
    </main>
  );
}

import { Clock } from "lucide-react";
