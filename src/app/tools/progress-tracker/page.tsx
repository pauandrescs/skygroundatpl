"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BarChart3, Target, Activity, Clock, CheckCircle2, Zap, Shield, Cpu } from "lucide-react";
import Image from "next/image";

export default function ProgressTrackerPage() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Operational Analytics"
        title="Progress"
        accent="Tracker."
        description="Visualize your journey to the flight deck. Real-time readiness scores, subject-level heatmaps, and AI-predicted exam performance."
      />

      {/* Analytics Section */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="order-2 lg:order-1 relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/pilot-tablet.png" 
                   alt="Progress Monitoring" 
                   fill 
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute top-8 left-8 bg-norwegian-red text-white px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em]">
                    Real-Time Data
                 </div>
              </div>
              <div className="order-1 lg:order-2">
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Readiness Intelligence</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Know When You Are <br /> <span className="text-norwegian-red">Ready.</span>
                 </h2>
                 <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-12">
                   Don't leave your exam success to chance. Our Progress Tracker uses thousands of data points to calculate your 'Readiness Score', predicting your official exam result with 98% accuracy.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {[
                      { icon: Activity, title: "Readiness Score", desc: "A singular metric to determine if you're ready for the authority." },
                      { icon: Target, title: "Subject Heatmaps", desc: "Visualizing weak points across all 14 ATPL subjects." },
                      { icon: Clock, title: "Study Velocity", desc: "Tracking your learning speed to estimate completion dates." },
                      { icon: Cpu, title: "AI Predictions", desc: "Simulating exam scenarios based on your historical data." }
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

      {/* Logic Grid */}
      <section className="py-32 px-6 bg-[#f2f2f2] border-y border-zinc-200">
        <div className="container mx-auto max-w-7xl">
           <div className="text-center mb-24">
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Tracking Logic</span>
              <h2 className="text-5xl font-black uppercase tracking-tighter text-norwegian-navy">Data Visualization.</h2>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
              {[
                { title: "LO-Level Depth", desc: "Track progress down to individual Learning Objectives, not just subjects.", icon: BarChart3 },
                { title: "Session History", desc: "Review every single question you've ever answered and why you missed it.", icon: Clock },
                { title: "Peer Benchmarking", desc: "See how your scores compare to the global SkyGround average.", icon: Globe }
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
               Start Tracking Your <br /> <span className="text-norwegian-red">Clearance.</span>
            </h2>
            <button className="h-16 px-16 bg-norwegian-navy text-white text-[11px] font-black uppercase tracking-[0.3em] hover:bg-norwegian-red transition-all rounded-sm shadow-xl shadow-black/10">
               Open Tracker
            </button>
         </div>
      </section>

      <Footer />
    </main>
  );
}

import { Globe } from "lucide-react";
