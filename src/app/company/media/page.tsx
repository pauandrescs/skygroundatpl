"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FileText, Download, Mail, Share2, Globe, MessageSquare } from "lucide-react";
import Image from "next/image";

export default function MediaPage() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Global Communications"
        title="Media"
        accent="Relations."
        description="Official press resources, brand assets, and media contact for SkyGround Systems. Providing transparent operational updates to the aviation community."
      />

      {/* Press Kits Section */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Press Resources</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Official <br /> <span className="text-norwegian-red">Media Assets.</span>
                 </h2>
                 <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-12">
                   Access high-resolution brand assets, corporate photography, and the latest press releases. All materials are approved for editorial use.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {[
                      { title: "Brand Identity Kit", desc: "Logos, typography, and style guides.", icon: Download },
                      { title: "Executive Portraits", desc: "Official photography of our leadership team.", icon: Download },
                      { title: "Product Imagery", desc: "High-res shots of the SkyGround ecosystem.", icon: Download },
                      { title: "Press Releases", desc: "Historical archive of official announcements.", icon: FileText }
                    ].map((item, i) => (
                      <div key={i} className="p-8 border border-zinc-100 rounded-sm hover:border-norwegian-red transition-all cursor-pointer group">
                         <div className="flex justify-between items-start mb-6">
                            <item.icon size={24} className="text-norwegian-red" />
                            <Download size={14} className="text-zinc-300 group-hover:text-norwegian-navy transition-colors" />
                         </div>
                         <h4 className="text-[12px] font-black uppercase tracking-widest text-norwegian-navy mb-2">{item.title}</h4>
                         <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/type-rating-hero.png" 
                   alt="Media Center High Tech" 
                   fill 
                   className="object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 border border-white/20 text-white">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-2">Media Inquiry</p>
                    <p className="text-sm font-bold uppercase tracking-widest text-norwegian-red">press@skyground.com</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Latest News Placeholder */}
      <section className="py-24 px-6 bg-[#f2f2f2] border-y border-zinc-200">
         <div className="container mx-auto max-w-7xl">
            <div className="flex justify-between items-end mb-16">
               <div>
                  <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-4 block">News Archive</span>
                  <h2 className="text-4xl font-black uppercase tracking-tighter text-norwegian-navy">Latest Updates.</h2>
               </div>
               <button className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:text-norwegian-red transition-colors">
                  View All <Share2 size={14} />
               </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
               {[
                 { date: "MAY 10, 2026", title: "SkyGround Expands Into North American Training Sector", cat: "Expansion" },
                 { date: "APR 22, 2026", title: "New AI Preparation Engine Reaches 98% Prediction Accuracy", cat: "Technology" },
                 { date: "MAR 15, 2026", title: "SkyGround Partners With Major Airline For A320 Type Rating Prep", cat: "Partnership" }
               ].map((news, i) => (
                 <div key={i} className="bg-white p-12 hover:bg-zinc-50 transition-colors group cursor-pointer">
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-norwegian-red mb-4 block">{news.date}</span>
                    <h3 className="text-[16px] font-black uppercase tracking-tighter text-norwegian-navy leading-tight mb-8 group-hover:text-norwegian-red transition-colors">{news.title}</h3>
                    <span className="text-[8px] font-black uppercase tracking-[0.4em] text-zinc-300">{news.cat}</span>
                 </div>
               ))}
            </div>
         </div>
      </section>

      <Footer />
    </main>
  );
}
