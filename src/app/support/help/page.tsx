"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Search, Book, MessageSquare, LifeBuoy, FileText, Zap, Shield, Globe } from "lucide-react";
import Link from "next/link";

export default function HelpCenterPage() {
  const categories = [
    { title: "Getting Started", desc: "Setting up your student account and first training modules.", icon: Zap, href: "/support/help/getting-started" },
    { title: "Training Modules", desc: "How to use the Question Bank, Flashcards, and Simulators.", icon: Book, href: "/support/help/training-modules" },
    { title: "Payments & Subs", desc: "Managing your professional pilot subscription and invoices.", icon: Shield, href: "/support/help/billing" },
    { title: "Mobile App", desc: "Sycning your progress between the SkyGround mobile and web app.", icon: Globe, href: "/support/help/mobile-app" },
    { title: "Authority Exams", desc: "Procedures for official EASA and FAA exam registration.", icon: FileText, href: "/support/help/exams" },
    { title: "Technical Support", desc: "Troubleshooting connectivity and data synchronization issues.", icon: LifeBuoy, href: "/support/help/technical" }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Operations Support"
        title="Help"
        accent="Center."
        description="Search our technical documentation and knowledge base. Engineering the support infrastructure to keep your training on track."
      />

      {/* Search Section */}
      <section className="py-12 px-6 bg-white -mt-12 relative z-10">
         <div className="container mx-auto max-w-4xl">
            <div className="bg-norwegian-navy p-4 flex items-center gap-4 shadow-2xl border border-white/10">
               <Search className="text-norwegian-red ml-4" size={24} />
               <input 
                 type="text" 
                 placeholder="SEARCH DOCUMENTATION (E.G. 'ATPL EXAMS', 'G1000 SIMULATOR')..." 
                 className="bg-transparent border-none outline-none text-white text-[11px] font-black uppercase tracking-widest w-full py-4 placeholder:text-white/20"
               />
            </div>
         </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-100 border border-zinc-100">
              {categories.map((cat, i) => (
                <Link key={i} href={cat.href} className="bg-white p-12 hover:bg-zinc-50 transition-all group cursor-pointer">
                   <div className="h-12 w-12 bg-norwegian-navy text-white flex items-center justify-center mb-8 group-hover:bg-norwegian-red transition-all rounded-sm">
                      <cat.icon size={24} />
                   </div>
                   <h3 className="text-[14px] font-black uppercase tracking-widest text-norwegian-navy mb-4">{cat.title}</h3>
                   <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed">{cat.desc}</p>
                </Link>
              ))}
           </div>
        </div>
      </section>

      {/* Popular Articles */}
      <section className="py-24 px-6 bg-[#f2f2f2] border-y border-zinc-200">
         <div className="container mx-auto max-w-7xl">
            <div className="mb-16">
               <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-4 block">Knowledge Base</span>
               <h2 className="text-4xl font-black uppercase tracking-tighter text-norwegian-navy">Popular Articles.</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               {[
                 "How to synchronize progress between iOS and Web?",
                 "Mastering the Spaced Repetition (SRS) Algorithm",
                 "Official EASA Exam Centers: 2024 List",
                 "Managing Academy Enterprise Licenses",
                 "Using the Radio Simulator (Beta) for IFR practice",
                 "Exporting your Digital Logbook to PDF"
               ].map((article, i) => (
                 <Link key={i} href="#" className="p-8 bg-white border border-zinc-100 flex items-center justify-between group hover:border-norwegian-red transition-all">
                    <span className="text-[11px] font-black uppercase tracking-widest text-norwegian-navy">{article}</span>
                    <Zap size={14} className="text-zinc-200 group-hover:text-norwegian-red transition-colors" />
                 </Link>
               ))}
            </div>
         </div>
      </section>

      {/* Still Need Help */}
      <section className="py-24 px-6 bg-white text-center">
         <div className="max-w-2xl mx-auto">
            <MessageSquare size={48} className="text-norwegian-red mx-auto mb-8" />
            <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy mb-8">
               Still Need <br /> <span className="text-norwegian-red">Operational Support?</span>
            </h2>
            <Link href="/support/contact" className="h-16 px-16 bg-norwegian-navy text-white inline-flex items-center justify-center text-[11px] font-black uppercase tracking-[0.3em] hover:bg-norwegian-red transition-all rounded-sm shadow-xl shadow-black/10">
               Contact Support Team
            </Link>
         </div>
      </section>

      <Footer />
    </main>
  );
}
