"use client";

import { Radio, Calculator, ClipboardList, Smartphone } from "lucide-react";
import Image from "next/image";

export function Toolkit() {
  const tools = [
    {
      id: "TK-01",
      icon: Radio,
      title: "Radio Simulator",
      description: "Practice ATC communications in real-world scenarios. Master phraseology before your first solo flight.",
      beta: true
    },
    {
      id: "TK-02",
      icon: Calculator,
      title: "Digital E6B / CRP-5",
      description: "Fast, accurate flight planning calculations. Professional grade navigation computer integrated into your training."
    },
    {
      id: "TK-03",
      icon: ClipboardList,
      title: "Smart Logbook",
      description: "Track your training hours and milestones. Automatic synchronization with your academy's digital records."
    }
  ];

  return (
    <section id="toolkit" className="py-32 px-6 bg-[#f2f2f2] overflow-hidden border-b border-zinc-200">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Column: List */}
          <div>
            <div className="mb-16">
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">
                Tactical Equipment
              </span>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.85] mb-8">
                The Pilot's <br /> <span className="text-norwegian-red">Toolkit.</span>
              </h2>
              <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed max-w-lg">
                Professional-grade instruments designed to complement your theoretical knowledge with practical operational utility.
              </p>
            </div>

            <div className="space-y-6">
              {tools.map((tool, i) => (
                <div key={i} className="bg-white p-8 flex gap-8 group hover:shadow-xl transition-all duration-500 border border-transparent hover:border-zinc-200">
                  <div className="flex flex-col items-center gap-4 text-center">
                    <div className="h-16 w-16 bg-norwegian-navy text-white flex items-center justify-center group-hover:bg-norwegian-red transition-all duration-500 rounded-sm">
                      <tool.icon size={28} strokeWidth={1.5} />
                    </div>
                    <div className="flex items-center gap-1">
                       <span className="h-1.5 w-1.5 bg-green-500 rounded-full" />
                       <span className="text-[8px] font-black text-zinc-300 uppercase tracking-widest">Active</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <h3 className="text-2xl font-black uppercase tracking-tighter text-norwegian-navy group-hover:text-norwegian-red transition-colors">
                          {tool.title}
                        </h3>
                        {tool.beta && (
                          <span className="px-2 py-0.5 bg-norwegian-red text-white text-[8px] font-black uppercase tracking-widest rounded-sm">
                            Beta
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-black text-zinc-300 uppercase tracking-widest">{tool.id}</span>
                    </div>
                    <p className="text-[13px] font-medium text-zinc-400 uppercase tracking-wider leading-relaxed">
                      {tool.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Static High Fidelity Image */}
          <div className="relative">
            <div className="absolute -inset-10 bg-norwegian-navy/5 rounded-full blur-3xl" />
            <div className="relative bg-white border-4 border-white shadow-[0_40px_100px_rgba(0,0,0,0.2)] rounded-lg overflow-hidden transition-all duration-1000">
               <div className="h-[650px] w-full relative">
                  <Image 
                    src="/images/pilot-tablet.png" 
                    alt="Pilot using tablet in cockpit" 
                    fill 
                    className="object-cover"
                    priority
                  />
                  {/* Subtle Technical Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy via-transparent to-transparent opacity-60" />
                  
                  {/* Floating Tech Badge */}
                  <div className="absolute top-10 right-10 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-sm">
                     <p className="text-[9px] font-black text-white/50 uppercase tracking-[0.4em] mb-2">Sync Status</p>
                     <div className="flex items-center gap-3">
                        <div className="h-10 w-10 bg-norwegian-red text-white flex items-center justify-center">
                           <Smartphone size={20} />
                        </div>
                        <div>
                           <p className="text-xl font-black text-white uppercase tracking-tighter">Connected</p>
                           <p className="text-[9px] font-bold text-white/40 uppercase tracking-widest">Multi-Device Cloud</p>
                        </div>
                     </div>
                  </div>

                  <div className="absolute bottom-10 left-10 text-white">
                     <h4 className="text-4xl font-black uppercase tracking-tighter leading-none mb-4">
                        Mission <span className="text-norwegian-red">Ready.</span>
                     </h4>
                     <p className="text-white/60 text-[10px] font-black uppercase tracking-[0.3em]">
                       Zero Latency // Real-Time Operations
                     </p>
                  </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
