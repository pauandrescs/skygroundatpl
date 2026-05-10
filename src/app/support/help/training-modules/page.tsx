"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Book, CheckCircle2, PlayCircle, Zap } from "lucide-react";
import Link from "next/link";

export default function TrainingModulesHelpPage() {
  const sections = [
    { 
      title: "Question Bank Mastery", 
      icon: Book,
      desc: "Learn how to navigate our 15k+ question database. Use filters by Learning Objective (LO) and create custom practice exams.",
      points: ["Filter by official EASA/FAA subjects.", "Use 'Proactive Mode' for AI-driven difficulty.", "Review technical explanations for every answer."]
    },
    { 
      title: "Interactive Flashcards", 
      icon: Zap,
      desc: "Master the Spaced Repetition System (SRS). Our algorithm tracks your retention and re-introduces cards at the optimal moment.",
      points: ["Active recall memorization techniques.", "Syncing custom decks to mobile.", "Visual learning with high-res diagrams."]
    },
    { 
      title: "Simulator Hub (Beta)", 
      icon: PlayCircle,
      desc: "How to use our browser-based procedural simulators. Practice radio calls and cockpit flows before your simulator sessions.",
      points: ["Voice-recognition for ATC practice.", "Interactive G1000/FMS logic trainers.", "Standard Operating Procedure (SOP) drills."]
    }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-16 px-6 bg-norwegian-navy text-white">
         <div className="container mx-auto max-w-4xl">
            <Link href="/support/help" className="text-[10px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-8 block hover:text-white transition-colors">← Back to Help Center</Link>
            <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-6">Training <br /> <span className="text-norwegian-red">Modules.</span></h1>
            <p className="text-white/50 text-lg font-medium uppercase tracking-tight">Optimizing your study workflow with SkyGround's technical tools.</p>
         </div>
      </div>

      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-4xl">
           <div className="space-y-24">
              {sections.map((section, i) => (
                <div key={i} className="group">
                   <div className="flex items-center gap-6 mb-10">
                      <div className="h-16 w-16 bg-zinc-50 text-norwegian-navy flex items-center justify-center rounded-sm group-hover:bg-norwegian-red group-hover:text-white transition-all duration-500">
                         <section.icon size={32} />
                      </div>
                      <h3 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy">{section.title}</h3>
                   </div>
                   <p className="text-zinc-500 text-[16px] font-medium uppercase tracking-tight leading-relaxed mb-10">{section.desc}</p>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {section.points.map((point, j) => (
                        <div key={j} className="flex items-center gap-4 p-6 bg-zinc-50 border border-zinc-100 rounded-sm">
                           <CheckCircle2 size={18} className="text-norwegian-red shrink-0" />
                           <span className="text-[11px] font-black uppercase tracking-widest text-zinc-500 leading-tight">{point}</span>
                        </div>
                      ))}
                   </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
