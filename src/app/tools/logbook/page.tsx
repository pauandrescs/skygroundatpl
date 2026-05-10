"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Book, Clock, CheckCircle2, Shield, Zap, Globe, FileText, Database } from "lucide-react";
import Image from "next/image";

export default function LogbookPage() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Professional Documentation"
        title="Digital"
        accent="Logbook."
        description="EASA & FAA compliant flight logging. Engineering the most reliable system to track your career from first solo to airline command."
      />

      {/* Logbook Section */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Career Records</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                   Every Minute <br /> <span className="text-norwegian-red">Verified.</span>
                 </h2>
                 <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-12">
                   Your logbook is your most valuable asset. SkyGround Digital Logbook provides a high-security, cloud-synchronized infrastructure that ensures your flight hours are always accurate, compliant, and ready for authority audits.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {[
                      { icon: Clock, title: "Precision Tracking", desc: "Automated block time and flight time calculations." },
                      { icon: Shield, title: "Compliance Ready", desc: "Formats for EASA, FAA, and UK CAA official records." },
                      { icon: FileText, title: "Experience Reports", desc: "Generate professional resumes and experience summaries." },
                      { icon: Database, title: "Cloud Sync", desc: "Instant synchronization across all your mobile and web devices." }
                    ].map((item, i) => (
                      <div key={i}>
                         <h4 className="text-[13px] font-black uppercase tracking-widest text-norwegian-navy mb-2 flex items-center gap-2">
                           <item.icon size={16} className="text-norwegian-red" /> {item.title}
                         </h4>
                         <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-2xl">
                 <Image 
                   src="/images/pilot-tablet.png" 
                   alt="Digital Logbook Interface" 
                   fill 
                   className="object-cover grayscale"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                 <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 border border-white/20 text-white">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-2">Legal Infrastructure</p>
                    <p className="text-sm font-bold uppercase tracking-widest">Compliant with EASA Part-FCL Standards</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Summary Section */}
      <section className="py-24 px-6 bg-norwegian-navy text-white overflow-hidden relative">
         <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
         </div>
         <div className="container mx-auto max-w-7xl relative z-10 text-center">
            <h3 className="text-4xl font-black uppercase tracking-tighter mb-12">Built for the <br /> <span className="text-norwegian-red">Modern Captain.</span></h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               {[
                 { title: "One-Click PDF", desc: "Export your entire logbook in official formats for license renewal." },
                 { title: "Photo Validation", desc: "Attach photos of your fuel slips and airport receipts directly to entries." },
                 { title: "Night/IFR Auto", desc: "System intelligently calculates Night and IFR hours based on flight data." }
               ].map((feature, i) => (
                 <div key={i} className="p-10 border border-white/10 bg-white/5 backdrop-blur-sm">
                    <h4 className="text-[14px] font-black uppercase tracking-widest text-norwegian-red mb-4">{feature.title}</h4>
                    <p className="text-[10px] font-medium text-white/40 uppercase tracking-[0.2em] leading-relaxed">{feature.desc}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-white text-center">
         <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy mb-8">
               Secure Your <br /> <span className="text-norwegian-red">Flight History.</span>
            </h2>
            <button className="h-16 px-16 bg-norwegian-navy text-white text-[11px] font-black uppercase tracking-[0.3em] hover:bg-norwegian-red transition-all rounded-sm shadow-xl shadow-black/10">
               Open Logbook
            </button>
         </div>
      </section>

      <Footer />
    </main>
  );
}
