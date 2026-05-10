"use client";

import { ArrowRight, Play, Star, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative h-screen flex items-center bg-white overflow-hidden pt-20">
      <div className="mx-auto w-full h-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
          
          {/* Content Column */}
          <div className="flex flex-col justify-center px-6 lg:px-20 py-12">
            <div className="max-w-xl">
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">
                Professional Aviation Training
              </span>
              
              <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] text-norwegian-navy mb-8">
                The Standard <br /> for Future <br /> <span className="text-norwegian-red">Captains.</span>
              </h1>
              
              <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight mb-12 leading-relaxed max-w-lg">
                The all-in-one EASA digital infrastructure. Engineered by captains for the next generation of first officers.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-16">
                <Link 
                  href="/register" 
                  className="h-16 px-10 bg-norwegian-red text-white flex items-center justify-center text-[13px] font-black uppercase tracking-widest hover:bg-norwegian-navy transition-all rounded-sm shadow-lg shadow-norwegian-red/10"
                >
                  Start Training
                  <ArrowRight className="ml-3" size={16} />
                </Link>
                <button className="h-16 px-10 border-2 border-norwegian-navy text-norwegian-navy flex items-center justify-center text-[13px] font-black uppercase tracking-widest hover:bg-norwegian-navy hover:text-white transition-all rounded-sm">
                  Watch Demo
                </button>
              </div>

              <div className="flex items-center gap-10 py-10 border-t border-zinc-100">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-10 w-10 rounded-full border-2 border-white bg-zinc-100 overflow-hidden">
                        <Image src={`https://i.pravatar.cc/100?u=${i + 30}`} alt="pilot" width={40} height={40} />
                      </div>
                    ))}
                  </div>
                  <div className="ml-2">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={10} className="fill-norwegian-red text-norwegian-red" />
                      ))}
                    </div>
                    <p className="text-[9px] font-black uppercase tracking-widest text-zinc-400 mt-1">4.9/5 Rating</p>
                  </div>
                </div>
                <div className="h-8 w-[1px] bg-zinc-100" />
                <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">
                  <span className="text-norwegian-navy">12,400+</span> Pilots Trained
                </p>
              </div>
            </div>
          </div>

          {/* Image Column - Full Height */}
          <div className="relative hidden lg:block bg-norwegian-navy">
            <Image 
              src="/images/glass-cockpit.png" 
              alt="Professional Pilot Cockpit" 
              fill 
              className="object-cover opacity-90"
              priority
            />
            {/* Minimal Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-norwegian-navy/20 to-transparent" />
            
            {/* Visual Callout */}
            <div className="absolute bottom-10 left-10 p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-sm">
              <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-2">Systems Status</p>
              <p className="text-2xl font-black text-white uppercase tracking-tighter">98.2% Success Rate</p>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll Down */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2">
         <span className="text-[9px] font-black text-zinc-300 uppercase tracking-[0.4em]">Scroll</span>
         <ChevronDown size={16} className="text-zinc-300 animate-bounce" />
      </div>
    </section>
  );
}
