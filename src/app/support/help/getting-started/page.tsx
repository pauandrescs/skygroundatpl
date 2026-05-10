"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Zap, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function GettingStartedPage() {
  const steps = [
    { title: "Account Registration", desc: "Create your professional student profile using your academy email or personal credentials." },
    { title: "License Selection", desc: "Choose your training path: PPL, ATPL, or modular certifications." },
    { title: "Identity Verification", desc: "Upload your medical certificate or student ID for full system clearance." },
    { title: "First Module Activation", desc: "Initialize your first training engine and start your study journey." }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-16 px-6 bg-norwegian-navy text-white">
         <div className="container mx-auto max-w-4xl">
            <Link href="/support/help" className="text-[10px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-8 block hover:text-white transition-colors">← Back to Help Center</Link>
            <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-6">Getting <br /> <span className="text-norwegian-red">Started.</span></h1>
            <p className="text-white/50 text-lg font-medium uppercase tracking-tight">Engineering your first steps in the SkyGround ecosystem.</p>
         </div>
      </div>

      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-4xl">
           <div className="space-y-16">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-10 group">
                   <div className="text-4xl font-black text-zinc-100 group-hover:text-norwegian-red transition-colors duration-500">0{i+1}</div>
                   <div>
                      <h3 className="text-2xl font-black uppercase tracking-tighter text-norwegian-navy mb-4">{step.title}</h3>
                      <p className="text-zinc-500 text-[15px] font-medium uppercase tracking-tight leading-relaxed mb-8">{step.desc}</p>
                      <div className="flex flex-col gap-4">
                         {[
                           "Verify your email address within 24 hours.",
                           "Complete the pilot profile survey for tailored content.",
                           "Connect your digital logbook to start syncing hours."
                         ].map((item, j) => (
                           <div key={j} className="flex items-center gap-3">
                              <CheckCircle2 size={16} className="text-norwegian-red" />
                              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">{item}</span>
                           </div>
                         ))}
                      </div>
                   </div>
                </div>
              ))}
           </div>

           <div className="mt-24 p-12 bg-zinc-50 border border-zinc-100 rounded-sm flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                 <h4 className="text-xl font-black uppercase tracking-tighter text-norwegian-navy mb-2">Ready to Launch?</h4>
                 <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-widest">Start your first ATPL module now.</p>
              </div>
              <Link href="/register" className="h-14 px-10 bg-norwegian-navy text-white text-[11px] font-black uppercase tracking-[0.2em] flex items-center justify-center hover:bg-norwegian-red transition-all rounded-sm">
                 Create Account <ArrowRight size={16} className="ml-4" />
              </Link>
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
