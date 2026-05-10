"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Globe, Users, Shield, Zap, Target, Cpu, CheckCircle2, Briefcase, Code, Plane, Heart } from "lucide-react";
import Image from "next/image";

export default function CareersPage() {
  const departments = [
    { name: "Engineering", count: 12, icon: Code },
    { name: "Operations", count: 5, icon: Globe },
    { name: "Product Design", count: 4, icon: Cpu },
    { name: "Flight Standards", count: 3, icon: Plane }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Global Talent Operations"
        title="Careers"
        accent="SkyGround."
        description="Building the future of aviation technology. Join a team of engineers, designers, and pilots dedicated to training the next generation of aviators."
      />

      {/* Intro Section */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Join the Crew</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Engineering for <br /> <span className="text-norwegian-red">Extreme Precision.</span>
                 </h2>
                 <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-12">
                   At SkyGround, we hire individuals who are obsessed with quality. Whether you're building low-latency simulator sync or designing intuitive study interfaces, your work directly impacts the safety of the skies.
                 </p>
                 <div className="space-y-6">
                    {[
                      { title: "Remote-First Infrastructure", desc: "Work from anywhere in the world with a global, asynchronous team." },
                      { title: "Pilot-Led Design", desc: "Work alongside active airline captains to build authentic tools." },
                      { title: "Mission-Driven", desc: "Every line of code helps a student reach the flight deck." }
                    ].map((item, i) => (
                      <div key={i} className="flex gap-4 p-6 border border-zinc-100 rounded-sm">
                         <div className="h-10 w-10 bg-norwegian-red text-white flex items-center justify-center rounded-sm shrink-0">
                            <Zap size={20} />
                         </div>
                         <div>
                            <h4 className="text-[12px] font-black uppercase tracking-widest text-norwegian-navy mb-1">{item.title}</h4>
                            <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed">{item.desc}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/cpl-hero.png" 
                   alt="Professional Aviation Career" 
                   fill 
                   className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-8 border border-white/20 text-white">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-4">Current Openings</p>
                    <p className="text-2xl font-black uppercase tracking-tighter mb-4">Lead Systems <br /> Engineer (Rust)</p>
                    <button className="text-[10px] font-black uppercase tracking-widest bg-norwegian-red px-6 py-2">Apply Now</button>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="py-32 px-6 bg-[#f2f2f2] border-y border-zinc-200">
        <div className="container mx-auto max-w-7xl text-center">
           <div className="mb-24">
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Our Structure</span>
              <h2 className="text-5xl font-black uppercase tracking-tighter text-norwegian-navy">Open Roles.</h2>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 border border-zinc-200">
              {departments.map((dept, i) => (
                <div key={i} className="bg-white p-12 hover:bg-zinc-50 transition-all group cursor-pointer">
                   <div className="h-12 w-12 bg-norwegian-navy text-white flex items-center justify-center mb-8 mx-auto group-hover:bg-norwegian-red transition-all">
                      <dept.icon size={24} />
                   </div>
                   <h3 className="text-[14px] font-black uppercase tracking-widest text-norwegian-navy mb-2">{dept.name}</h3>
                   <p className="text-[10px] font-bold text-zinc-300 uppercase tracking-[0.3em]">{dept.count} Openings</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-24 px-6 bg-white">
         <div className="container mx-auto max-w-4xl text-center">
            <Heart size={40} className="text-norwegian-red mx-auto mb-8" />
            <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy mb-8">
               A Culture of <br /> <span className="text-norwegian-red">Operational Excellence.</span>
            </h2>
            <p className="text-zinc-500 text-[15px] font-medium uppercase tracking-tight leading-relaxed">
               We don't do "move fast and break things". We do "move precisely and build for reliability". If you share our commitment to engineering perfection and the future of flight, we want to hear from you.
            </p>
         </div>
      </section>

      <Footer />
    </main>
  );
}
