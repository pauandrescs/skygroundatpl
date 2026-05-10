"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LifeBuoy, CheckCircle2, Zap, AlertCircle, RefreshCw } from "lucide-react";
import Link from "next/link";

export default function TechnicalHelpPage() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-16 px-6 bg-norwegian-navy text-white">
         <div className="container mx-auto max-w-4xl">
            <Link href="/support/help" className="text-[10px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-8 block hover:text-white transition-colors">← Back to Help Center</Link>
            <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-6">Technical <br /> <span className="text-norwegian-red">Support.</span></h1>
            <p className="text-white/50 text-lg font-medium uppercase tracking-tight">Troubleshooting connectivity and data synchronization issues.</p>
         </div>
      </div>

      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-4xl">
           <div className="space-y-24">
              <div>
                 <h3 className="text-2xl font-black uppercase tracking-tighter text-norwegian-navy mb-10 flex items-center gap-4">
                    <RefreshCw size={24} className="text-norwegian-red" /> Synchronization Issues
                 </h3>
                 <div className="space-y-6">
                    {[
                      { q: "My progress isn't updating between devices.", a: "Ensure you are logged into the same account on both devices. Try manually refreshing the 'Progress' tab while connected to a stable network." },
                      { q: "How do I force a full database re-sync?", a: "Go to Settings > Data Management and click 'Force Re-sync'. This will clear local cache and re-download your latest training metrics." },
                      { q: "Is there a limit to the number of synced devices?", a: "Individual accounts are limited to 3 active device sessions (e.g. 1 Phone, 1 Tablet, 1 Desktop)." }
                    ].map((faq, i) => (
                      <div key={i} className="p-8 bg-zinc-50 border border-zinc-100 rounded-sm">
                         <h4 className="text-[13px] font-black uppercase tracking-widest text-norwegian-navy mb-2">{faq.q}</h4>
                         <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed">{faq.a}</p>
                      </div>
                    ))}
                 </div>
              </div>

              <div>
                 <h3 className="text-2xl font-black uppercase tracking-tighter text-norwegian-navy mb-10 flex items-center gap-4">
                    <Zap size={24} className="text-norwegian-red" /> Performance Optimization
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                      { title: "Browser Standards", desc: "Use Chrome or Edge for the best Simulator Hub performance. Ensure Hardware Acceleration is enabled." },
                      { title: "Cache Management", desc: "If question assets aren't loading, clear your browser cache specifically for skyground.com." },
                      { title: "Network Latency", desc: "A stable ping below 150ms is recommended for real-time AI explanations and voice ATC." },
                      { title: "Identity Errors", desc: "Ensure your license keys are active. Expired keys will restrict access to technical training engines." }
                    ].map((item, i) => (
                      <div key={i} className="flex gap-4">
                         <AlertCircle size={18} className="text-norwegian-red shrink-0" />
                         <div>
                            <h4 className="text-[12px] font-black uppercase tracking-widest text-norwegian-navy mb-2">{item.title}</h4>
                            <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed">{item.desc}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
           </div>

           <div className="mt-24 p-12 bg-norwegian-navy text-white text-center">
              <h4 className="text-xl font-black uppercase tracking-tighter mb-4">Still Encountering Faults?</h4>
              <p className="text-white/40 text-[10px] font-medium uppercase tracking-widest mb-8">Open a technical ticket with our engineering team.</p>
              <Link href="/support/contact" className="h-14 px-10 bg-norwegian-red text-white text-[11px] font-black uppercase tracking-[0.2em] inline-flex items-center justify-center hover:bg-white hover:text-norwegian-navy transition-all rounded-sm">
                 Contact Engineering Support
              </Link>
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
