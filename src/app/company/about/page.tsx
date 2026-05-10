"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Globe, Users, Shield, Zap, Target, Cpu, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  const values = [
    {
      title: "Precision",
      desc: "In aviation, 99% is not enough. We engineer for absolute accuracy in every line of code.",
      icon: Target
    },
    {
      title: "Reliability",
      desc: "Our infrastructure is built for 24/7 mission-critical availability, mirroring airline standards.",
      icon: Shield
    },
    {
      title: "Innovation",
      desc: "We leverage AI and real-time data to push the boundaries of aeronautical education.",
      icon: Zap
    }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Our Infrastructure"
        title="About"
        accent="SkyGround."
        description="Engineering the digital future of flight training. Built by pilots, for pilots, to the highest standards of commercial aviation."
      />

      {/* Vision Section */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Our Vision</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Standardizing the <br /> <span className="text-norwegian-red">Sky.</span>
                 </h2>
                 <div className="space-y-6 text-zinc-500 text-[15px] font-medium uppercase tracking-tight leading-relaxed">
                    <p>
                      SkyGround Systems was founded with a singular mission: to modernize the fragmented world of pilot training. We believe that aeronautical education should reflect the sophistication of the aircraft pilots are being trained to command.
                    </p>
                    <p>
                      Based in the heart of the European aviation corridor, we've developed a data-driven ecosystem that connects students, academies, and airlines. Our platform is the digital backbone for thousands of future captains worldwide.
                    </p>
                    <p className="text-norwegian-navy font-black border-l-4 border-norwegian-red pl-6 py-2">
                      We don't just build software; we build the systems that ensure the next generation of aviators is the best-trained in history.
                    </p>
                 </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/atpl-hero.png" 
                   alt="Visionary Aviation" 
                   fill 
                   className="object-cover grayscale"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 border border-white/20 text-white">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-2">Systems Intelligence</p>
                    <p className="text-sm font-bold uppercase tracking-widest">Global Aeronautical Standards</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-32 px-6 bg-[#f2f2f2] border-y border-zinc-200">
        <div className="container mx-auto max-w-7xl">
           <div className="text-center mb-24">
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Our Core</span>
              <h2 className="text-5xl font-black uppercase tracking-tighter text-norwegian-navy">Principles.</h2>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
              {values.map((value, i) => (
                <div key={i} className="bg-white p-16 hover:bg-zinc-50 transition-colors">
                   <div className="h-14 w-14 bg-norwegian-navy text-white flex items-center justify-center mb-10 rounded-sm">
                      <value.icon size={28} />
                   </div>
                   <h3 className="text-2xl font-black uppercase tracking-tighter text-norwegian-navy mb-4">{value.title}</h3>
                   <p className="text-[13px] font-medium text-zinc-400 uppercase tracking-wider leading-relaxed">{value.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Global Impact */}
      <section className="py-24 px-6 bg-white">
         <div className="container mx-auto max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
               {[
                 { val: "24", label: "Countries" },
                 { val: "150+", label: "Academies" },
                 { val: "12k", label: "Active Pilots" },
                 { val: "99.9%", label: "Uptime" }
               ].map((stat, i) => (
                 <div key={i} className="p-12 border border-zinc-100 rounded-sm hover:border-norwegian-red transition-all group">
                    <p className="text-4xl font-black text-norwegian-navy mb-2 group-hover:text-norwegian-red transition-colors">{stat.val}</p>
                    <p className="text-[10px] font-black text-zinc-300 uppercase tracking-[0.4em]">{stat.label}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      <Footer />
    </main>
  );
}
