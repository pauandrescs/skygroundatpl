"use client";

import Link from "next/link";
import { ArrowRight, User, School, CheckCircle2 } from "lucide-react";

export function CTA() {
  return (
    <section className="relative py-24 overflow-hidden bg-[#f2f2f2]">
      {/* Background Image with Professional Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.1] grayscale"
        style={{ backgroundImage: "url('/images/cta-bg.png')" }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#f2f2f2] via-[#f2f2f2]/90 to-transparent"></div>

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
             <div className="h-[2px] w-8 bg-[#d71921]"></div>
             <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#d71921]">Next Generation Training</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-[#001d3d] mb-6 leading-tight max-w-2xl">
            The Digital Infrastructure <br /> 
            for <span className="text-[#d71921]">ATPL</span> Success.
          </h2>
          <p className="text-base font-medium text-zinc-500 uppercase tracking-widest max-w-xl leading-relaxed">
            Standardized digital ecosystems for independent pilots and academies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl">
          {[
            { 
              icon: User, 
              title: "Students", 
              sub: "Pilot Portal", 
              desc: "EASA official question bank with real-time analytics and simulator prep.",
              features: ["Official EASA 2026 Bank", "Performance Analytics", "Offline Study Mode"],
              action: "Start Free Trial", 
              link: "/register",
              theme: "navy"
            },
            { 
              icon: School, 
              title: "Academies", 
              sub: "School Hub", 
              desc: "Management platform to track ground school progress and cadet performance.",
              features: ["Instructor Dashboard", "Compliance Reporting", "Cadet Management"],
              action: "Schedule Demo", 
              mail: "academy@skyground.app",
              theme: "white"
            }
          ].map((item, i) => (
            <div key={i} className={`p-8 md:p-10 transition-all duration-300 flex flex-col group border ${
              item.theme === 'navy' 
                ? 'bg-[#001d3d] text-white border-transparent shadow-xl' 
                : 'bg-white text-[#001d3d] border-zinc-200 shadow-sm'
            }`}>
              <div className={`h-12 w-12 flex items-center justify-center mb-8 ${
                item.theme === 'navy' ? 'bg-[#d71921] text-white' : 'bg-[#f2f2f2] text-[#d71921]'
              }`}>
                <item.icon size={24} />
              </div>
              
              <h3 className="text-2xl font-black uppercase tracking-tighter mb-1">{item.title}</h3>
              <p className={`text-[10px] font-black uppercase tracking-[0.2em] mb-6 ${
                item.theme === 'navy' ? 'text-zinc-400' : 'text-[#d71921]'
              }`}>{item.sub}</p>
              
              <p className={`text-sm font-medium uppercase tracking-wider leading-relaxed mb-8 ${
                item.theme === 'navy' ? 'text-zinc-300' : 'text-zinc-500'
              }`}>
                {item.desc}
              </p>

              <ul className="space-y-3 mb-10">
                {item.features.map((f, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest">
                    <CheckCircle2 size={12} className={item.theme === 'navy' ? 'text-[#d71921]' : 'text-[#001d3d]'} />
                    {f}
                  </li>
                ))}
              </ul>
              
              <div className="mt-auto">
                {item.link ? (
                  <Link href={item.link} className="flex items-center justify-center gap-3 bg-[#d71921] text-white px-8 py-4 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white hover:text-[#001d3d] transition-all w-full group shadow-md shadow-red-600/5">
                    {item.action} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                ) : (
                  <a href={`mailto:${item.mail}`} className="flex items-center justify-center gap-3 border-2 border-[#001d3d] text-[#001d3d] px-8 py-4 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-[#001d3d] hover:text-white transition-all w-full group">
                    {item.action} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 opacity-30 grayscale border-t border-zinc-200 pt-8">
            <div className="flex items-center gap-6">
               <span className="text-[10px] font-black uppercase tracking-[0.2em]">EASA Compliant</span>
               <span className="text-[10px] font-black uppercase tracking-[0.2em]">ICAO Standard</span>
               <span className="text-[10px] font-black uppercase tracking-[0.2em]">IOSA Certified</span>
            </div>
            <p className="text-[9px] font-black uppercase tracking-[0.3em]">SkyGround Systems ASA</p>
        </div>
      </div>
    </section>
  );
}
