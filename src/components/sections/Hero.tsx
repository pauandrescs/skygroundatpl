"use client";

import { ArrowRight, PlaneTakeoff, Globe, Shield } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative pt-20 pb-32 px-6 md:px-12 bg-white overflow-hidden">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 opacity-5">
        <PlaneTakeoff size={800} strokeWidth={1} />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="animate-slide">
          <p className="label-red mb-6">SkyGround Aviation Technology</p>
          <h1 className="section-title mb-8">
            The Future of <br />
            <span className="text-[#D71921]">Flight Instruction</span> <br />
            Has Landed.
          </h1>
          <p className="text-sm font-bold text-[#4A4A4A] uppercase tracking-widest leading-relaxed max-w-lg mb-10">
            Autonomous ATPL training ecosystem for the next generation of professional pilots. 
            Scale your academy results with institutional data intelligence.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
             <Link href="/register" className="btn-norwegian-primary flex items-center justify-center gap-2">
                Deploy Institutional Node
                <ArrowRight className="h-4 w-4" />
             </Link>
             <button className="btn-norwegian-navy flex items-center justify-center gap-2">
                Request Ops Demo
             </button>
          </div>
        </div>

        {/* BOOKING-STYLE BOX */}
        <div className="relative animate-slide" style={{ animationDelay: '0.2s' }}>
          <div className="card-boarding p-8 md:p-12 shadow-2xl relative z-10">
            <div className="flex items-center gap-3 mb-8">
               <div className="h-2 w-12 bg-[#D71921]"></div>
               <h2 className="text-xl font-black uppercase tracking-tighter">Your Flight Plan</h2>
            </div>

            <div className="space-y-6">
              <div className="border-b border-[#E5E5E5] pb-4">
                <p className="text-[10px] font-black text-[#4A4A4A] uppercase tracking-widest mb-2">Service Origin</p>
                <div className="flex items-center gap-3">
                   <Globe className="h-5 w-5 text-[#D71921]" />
                   <p className="text-lg font-black uppercase">SkyGround Global Network</p>
                </div>
              </div>

              <div className="border-b border-[#E5E5E5] pb-4">
                <p className="text-[10px] font-black text-[#4A4A4A] uppercase tracking-widest mb-2">Service Destination</p>
                <div className="flex items-center gap-3">
                   <Shield className="h-5 w-5 text-[#D71921]" />
                   <p className="text-lg font-black uppercase">Professional Excellence</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8">
                 <div>
                    <p className="text-[10px] font-black text-[#4A4A4A] uppercase tracking-widest mb-2">Success Rate</p>
                    <p className="text-2xl font-black text-[#D71921]">98.4%</p>
                 </div>
                 <div>
                    <p className="text-[10px] font-black text-[#4A4A4A] uppercase tracking-widest mb-2">Active Nodes</p>
                    <p className="text-2xl font-black text-[#001D3D]">124</p>
                 </div>
              </div>

              <button className="w-full bg-[#D71921] text-white py-5 rounded-sm font-black uppercase tracking-[0.2em] text-xs hover:bg-[#B0141A] transition-colors mt-4">
                Check Availability
              </button>
            </div>
          </div>
          
          {/* DECORATIVE DOTS */}
          <div className="absolute -bottom-6 -left-6 grid grid-cols-6 gap-2 opacity-10">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="h-1.5 w-1.5 bg-[#000000] rounded-full"></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
