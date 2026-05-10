"use client";

import { BookOpen, Target, CheckCircle2, ChevronRight } from "lucide-react";

export function Methodology() {
  const steps = [
    {
      icon: BookOpen,
      step: "01",
      title: "Smart Study",
      description: "Focus on EASA Learning Objectives. Our engine prioritizes questions you haven't mastered yet, optimizing every minute of your training."
    },
    {
      icon: Target,
      step: "02",
      title: "Tactical Practice",
      description: "Face official-style mock exams. Our simulators recreate the pressure and constraints of real examination centers."
    },
    {
      icon: CheckCircle2,
      step: "03",
      title: "Verified Pass",
      description: "Monitor your Readiness Score. When the algorithm hits 90%, you are statistically ready to pass your official exam."
    }
  ];

  return (
    <section className="py-32 px-6 bg-[#f2f2f2] border-y border-zinc-200">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl mb-24">
          <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">
            Operational Flow
          </span>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.85] mb-8">
            The Science of <br /> <span className="text-norwegian-red">Passing.</span>
          </h2>
          <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed max-w-xl">
            SkyGround isn't just a question bank. It's a high-performance training engine built to eliminate uncertainty from your ATPL journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
          {steps.map((item, i) => (
            <div key={i} className="relative bg-white p-12 group transition-all hover:z-10 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
              {/* Massive Background Number */}
              <span className="absolute top-10 right-10 text-[120px] font-black text-zinc-50 group-hover:text-norwegian-red/5 transition-all duration-700 leading-none select-none">
                {item.step}
              </span>
              
              <div className="relative z-10">
                <div className="h-16 w-16 bg-norwegian-navy text-white flex items-center justify-center mb-12 group-hover:bg-norwegian-red transition-all duration-500 rounded-sm">
                   <item.icon size={32} strokeWidth={1.5} />
                </div>
                
                <span className="text-[10px] font-black text-norwegian-red uppercase tracking-[0.4em] mb-4 block">
                  Phase {item.step}
                </span>
                
                <h3 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy mb-6 group-hover:text-norwegian-red transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-[13px] font-medium text-zinc-400 uppercase tracking-wider leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Connector Arrow (Desktop only) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:flex absolute -right-6 top-1/2 -translate-y-1/2 z-20 h-12 w-12 bg-white border border-zinc-200 rounded-full items-center justify-center text-zinc-200 group-hover:text-norwegian-red group-hover:border-norwegian-red transition-all shadow-sm">
                  <ChevronRight size={24} strokeWidth={3} />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-wrap items-center gap-x-16 gap-y-8">
           <div className="flex items-center gap-4">
              <div className="h-2 w-2 bg-norwegian-red rounded-full animate-pulse" />
              <div className="flex flex-col -space-y-1">
                <span className="text-[11px] font-black uppercase tracking-widest text-norwegian-navy">ECQB 2024</span>
                <span className="text-[9px] font-bold uppercase text-zinc-400 tracking-tighter">Database Compliant</span>
              </div>
           </div>
           <div className="flex items-center gap-4">
              <div className="h-2 w-2 bg-norwegian-red rounded-full animate-pulse" />
              <div className="flex flex-col -space-y-1">
                <span className="text-[11px] font-black uppercase tracking-widest text-norwegian-navy">98.2%</span>
                <span className="text-[9px] font-bold uppercase text-zinc-400 tracking-tighter">Success Rate</span>
              </div>
           </div>
           <div className="flex items-center gap-4">
              <div className="h-2 w-2 bg-norwegian-red rounded-full animate-pulse" />
              <div className="flex flex-col -space-y-1">
                <span className="text-[11px] font-black uppercase tracking-widest text-norwegian-navy">Verified</span>
                <span className="text-[9px] font-bold uppercase text-zinc-400 tracking-tighter">Instructor Approved</span>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
