"use client";

import { Book, Target, Zap, ShieldCheck, BarChart3, Users, ChevronRight } from "lucide-react";

export function Features() {
  const features = [
    {
      id: "SG-01",
      icon: Book,
      title: "15,000+ Questions",
      description: "Complete ECQB question bank covering all subjects, updated daily with official certification standards."
    },
    {
      id: "SG-02",
      icon: Target,
      title: "Exam Simulator",
      description: "Real-time exam environments that mimic official authority examination centers for maximum realism."
    },
    {
      id: "SG-03",
      icon: Zap,
      title: "Intelligent AI",
      description: "Proprietary algorithms identify your weak points and creates personalized sessions to optimize study."
    },
    {
      id: "SG-04",
      icon: ShieldCheck,
      title: "EASA/FAA Compliant",
      description: "Content strictly aligned with international certification standards for commercial and private pilots."
    },
    {
      id: "SG-05",
      icon: BarChart3,
      title: "Deep Analytics",
      description: "Visualize your evolution and Readiness Score to know exactly when you are ready for the real exam."
    },
    {
      id: "SG-06",
      icon: Users,
      title: "Academy Hub",
      description: "Connect your progress with your flight school for comprehensive monitoring and instructor guidance."
    }
  ];

  return (
    <section id="platform" className="py-32 px-6 bg-white border-b border-zinc-100">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">
              Operational Capability
            </span>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.85] mb-0">
              Training <br /> <span className="text-norwegian-red">Infrastructure.</span>
            </h2>
          </div>
          <div className="max-w-sm pb-2">
            <p className="text-base font-medium text-zinc-400 uppercase tracking-tight leading-relaxed mb-6">
              A robust digital ecosystem designed to handle the complexities of commercial pilot theory training at scale.
            </p>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-norwegian-navy">
              <div className="h-1 w-12 bg-norwegian-red"></div>
              System Manifest v4.0
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
          {features.map((feature, i) => (
            <div key={i} className="relative bg-white p-12 group transition-all hover:z-10 hover:shadow-[0_40px_80px_-20px_rgba(0,29,61,0.15)] overflow-hidden">
              {/* Background ID (Subtle) */}
              <span className="absolute -bottom-4 -right-2 text-[80px] font-black text-zinc-50 group-hover:text-norwegian-red/5 transition-all duration-700 leading-none select-none italic">
                {feature.id.split('-')[1]}
              </span>

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-12">
                  <div className="h-14 w-14 bg-norwegian-navy text-white flex items-center justify-center group-hover:bg-norwegian-red transition-all duration-500 rounded-sm">
                     <feature.icon size={26} strokeWidth={1.5} />
                  </div>
                  <span className="text-[10px] font-black text-zinc-300 uppercase tracking-[0.25em] group-hover:text-norwegian-red transition-colors">
                    {feature.id}
                  </span>
                </div>
                
                <h3 className="text-2xl font-black uppercase tracking-tighter text-norwegian-navy mb-5 group-hover:text-norwegian-red transition-colors leading-none">
                  {feature.title}
                </h3>
                
                <p className="text-[13px] font-medium text-zinc-500 leading-relaxed uppercase tracking-tight">
                  {feature.description}
                </p>

                <div className="mt-8 flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-norwegian-navy opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                  Read Module <ChevronRight size={10} />
                </div>
              </div>

              {/* Hover Top Border */}
              <div className="absolute top-0 left-0 w-0 h-1 bg-norwegian-red group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
