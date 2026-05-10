"use client";

import { useState } from "react";
import { Plus, Minus, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const questions = [
    {
      q: "Is the question bank updated for 2024?",
      a: "Yes. Our database is synchronized with the latest ECQB standards. We update our questions weekly based on candidate feedback and official authority notifications."
    },
    {
      q: "Can I use the app offline?",
      a: "Absolutely. Our Premium plan includes total offline mode. You can download specific subjects or the entire database to study during flights or in areas without connectivity."
    },
    {
      q: "How does the Academy Hub work?",
      a: "If your flight school is a SkyGround partner, you can link your account. This allows your instructors to see your progress, assign specific missions, and help you focus on weak areas."
    },
    {
      q: "What is the Readiness Score?",
      a: "It's our proprietary algorithm that analyzes your performance across all subjects. It considers score, question complexity, and consistency over time."
    }
  ];

  return (
    <section id="faq" className="py-32 px-6 bg-white border-b border-zinc-100">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-24">
          <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">
            Support Operations
          </span>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.85] mb-8">
            Frequently Asked <br /> <span className="text-norwegian-red">Questions.</span>
          </h2>
          <p className="text-base font-medium text-zinc-400 uppercase tracking-tight leading-relaxed max-w-lg mx-auto">
            Operational information regarding the SkyGround platform and training methodology.
          </p>
        </div>

        <div className="border-t border-zinc-100">
          {questions.map((item, i) => (
            <div key={i} className="border-b border-zinc-100 group">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-10 text-left flex justify-between items-center group-hover:bg-zinc-50/50 transition-all px-4"
              >
                <div className="flex items-center gap-8">
                  <span className={`text-[11px] font-black transition-colors ${openIndex === i ? "text-norwegian-red" : "text-zinc-300"}`}>
                    0{i + 1}
                  </span>
                  <span className={`text-[13px] font-black uppercase tracking-widest transition-colors ${openIndex === i ? "text-norwegian-navy" : "text-zinc-500"}`}>
                    {item.q}
                  </span>
                </div>
                <div className={`h-8 w-8 rounded-full border flex items-center justify-center transition-all ${
                  openIndex === i ? "bg-norwegian-red border-norwegian-red text-white rotate-180" : "bg-transparent border-zinc-200 text-zinc-400"
                }`}>
                  {openIndex === i ? <Minus size={14} /> : <Plus size={14} />}
                </div>
              </button>
              
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pl-16 pr-12 pb-10">
                      <p className="text-[13px] font-medium text-zinc-500 uppercase tracking-wider leading-relaxed max-w-2xl">
                        {item.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Support Ticket Module */}
        <div className="mt-20 p-12 bg-norwegian-navy text-white rounded-sm flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-norwegian-red/10 transition-colors duration-1000" />
           
           <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
              <div className="h-16 w-16 bg-norwegian-red flex items-center justify-center rounded-sm shadow-xl shadow-red-950/20">
                 <MessageSquare size={28} />
              </div>
              <div>
                 <p className="text-2xl font-black uppercase tracking-tighter mb-1">Still have questions?</p>
                 <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em]">Our support ops team is standing by for technical assistance.</p>
              </div>
           </div>
           
           <a 
             href="mailto:support@skyground.app" 
             className="relative z-10 h-14 px-10 bg-white text-norwegian-navy flex items-center justify-center text-[11px] font-black uppercase tracking-widest hover:bg-norwegian-red hover:text-white transition-all rounded-sm shadow-lg shadow-black/10 active:scale-95"
           >
              Open Support Ticket
           </a>
        </div>
      </div>
    </section>
  );
}
