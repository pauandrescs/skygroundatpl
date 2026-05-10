"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Globe, Smartphone, RefreshCw, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function MobileAppHelpPage() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-16 px-6 bg-norwegian-navy text-white">
         <div className="container mx-auto max-w-4xl">
            <Link href="/support/help" className="text-[10px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-8 block hover:text-white transition-colors">← Back to Help Center</Link>
            <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-6">Mobile <br /> <span className="text-norwegian-red">App.</span></h1>
            <p className="text-white/50 text-lg font-medium uppercase tracking-tight">Syncing your progress between the SkyGround mobile and web ecosystems.</p>
         </div>
      </div>

      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-4xl">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center mb-24">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Ecosystem Sync</span>
                 <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   One Profile. <br /> <span className="text-norwegian-red">All Devices.</span>
                 </h2>
                 <p className="text-[15px] font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-10">
                   SkyGround is built for the high-mobility lifestyle of a pilot. Our cloud infrastructure ensures that your progress is synchronized within milliseconds across iOS, Android, and Web.
                 </p>
                 <div className="space-y-4">
                    {[
                      "Automated Background Syncing",
                      "Offline Study Persistence",
                      "Cross-Device Session Resumption",
                      "Zero-Data Loss Architecture"
                    ].map((text, i) => (
                      <div key={i} className="flex items-center gap-4 py-4 border-b border-zinc-100">
                         <CheckCircle2 size={16} className="text-norwegian-red" />
                         <span className="text-[10px] font-black uppercase tracking-[0.2em] text-norwegian-navy">{text}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="relative aspect-[4/5] bg-zinc-50 rounded-sm overflow-hidden flex items-center justify-center border border-zinc-100 shadow-xl">
                 <Smartphone size={120} className="text-zinc-200" />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <RefreshCw size={40} className="text-norwegian-red animate-spin duration-[4000ms]" />
                 </div>
                 <div className="absolute bottom-8 text-center px-6">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-norwegian-navy">Sync Active</p>
                 </div>
              </div>
           </div>

           <div className="p-12 bg-[#f2f2f2] border border-zinc-200">
              <h3 className="text-xl font-black uppercase tracking-tighter text-norwegian-navy mb-8 flex items-center gap-4">
                 <Globe size={20} className="text-norwegian-red" /> Offline Optimization
              </h3>
              <p className="text-[13px] font-medium text-zinc-500 uppercase tracking-widest leading-relaxed mb-8">
                 Studying in the air or without network? The SkyGround Mobile App allows you to download entire question banks and flashcard decks for offline use. Your progress will be synchronized automatically the moment your device detects a connection.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <button className="h-14 bg-white border border-zinc-200 text-norwegian-navy text-[10px] font-black uppercase tracking-widest hover:bg-norwegian-navy hover:text-white transition-all">Download for iOS</button>
                 <button className="h-14 bg-white border border-zinc-200 text-norwegian-navy text-[10px] font-black uppercase tracking-widest hover:bg-norwegian-navy hover:text-white transition-all">Download for Android</button>
              </div>
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
