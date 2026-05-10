"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Pricing } from "@/components/Pricing";
import { PageHero } from "@/components/PageHero";
import { Check, X, Shield, Zap, Globe, Cpu, Clock, HelpCircle } from "lucide-react";
import Link from "next/link";

export default function PricingPage() {
  const comparison = [
    { feature: "Question Bank Access", cadet: "500 q", captain: "15,000+ q", academy: "Unlimited" },
    { feature: "Simulators (Beta)", cadet: "Limited", captain: "Full Access", academy: "Full Access" },
    { feature: "AI Explanations", cadet: false, captain: true, academy: true },
    { feature: "Readiness Scores", cadet: "Standard", captain: "Advanced", academy: "Institutional" },
    { feature: "Offline Study", cadet: false, captain: true, academy: true },
    { feature: "Team Dashboard", cadet: false, captain: false, academy: true },
    { feature: "Custom Branding", cadet: false, captain: false, academy: true },
    { feature: "Priority Support", cadet: false, captain: true, academy: "Dedicated Mgr" }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Operational Rates"
        title="Plans &"
        accent="Pricing."
        description="Engineering the most accessible professional aviation training infrastructure. Standardized rates for every stage of your pilot career."
      />

      {/* Main Pricing Section */}
      <Pricing />

      {/* Feature Comparison Table */}
      <section className="py-24 px-6 bg-[#f2f2f2] border-y border-zinc-200 overflow-hidden">
        <div className="container mx-auto max-w-7xl">
           <div className="text-center mb-16">
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-4 block">Depth of Service</span>
              <h2 className="text-4xl font-black uppercase tracking-tighter text-norwegian-navy">Feature Comparison.</h2>
           </div>

           <div className="bg-white border border-zinc-200 overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
                 <thead>
                    <tr className="bg-norwegian-navy text-white">
                       <th className="p-8 text-[11px] font-black uppercase tracking-widest border-r border-white/5">Technical Capability</th>
                       <th className="p-8 text-[11px] font-black uppercase tracking-widest text-center border-r border-white/5">Cadet</th>
                       <th className="p-8 text-[11px] font-black uppercase tracking-widest text-center border-r border-white/5 text-norwegian-red">Captain</th>
                       <th className="p-8 text-[11px] font-black uppercase tracking-widest text-center">Academy</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-zinc-100">
                    {comparison.map((row, i) => (
                       <tr key={i} className="hover:bg-zinc-50 transition-colors">
                          <td className="p-8 text-[12px] font-black uppercase tracking-widest text-norwegian-navy border-r border-zinc-100">{row.feature}</td>
                          <td className="p-8 text-[11px] font-medium uppercase tracking-widest text-zinc-400 text-center border-r border-zinc-100">
                             {typeof row.cadet === "boolean" ? (row.cadet ? <Check className="mx-auto text-norwegian-red" size={16} /> : <X className="mx-auto text-zinc-200" size={16} />) : row.cadet}
                          </td>
                          <td className="p-8 text-[11px] font-black uppercase tracking-widest text-norwegian-red text-center border-r border-zinc-100">
                             {typeof row.captain === "boolean" ? (row.captain ? <Check className="mx-auto" size={16} /> : <X className="mx-auto" size={16} />) : row.captain}
                          </td>
                          <td className="p-8 text-[11px] font-black uppercase tracking-widest text-norwegian-navy text-center">
                             {typeof row.academy === "boolean" ? (row.academy ? <Check className="mx-auto text-norwegian-red" size={16} /> : <X className="mx-auto text-zinc-200" size={16} />) : row.academy}
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="py-24 px-6 bg-white">
         <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-16">
               <HelpCircle size={40} className="text-norwegian-red mx-auto mb-6" />
               <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy">Pricing FAQ.</h2>
            </div>
            <div className="space-y-4">
               {[
                 { q: "Can I switch plans anytime?", a: "Yes. You can upgrade from Cadet to Captain instantly. Your billing will be adjusted pro-rata for the remaining period." },
                 { q: "Are there any hidden TASAS?", a: "No. Our pricing is transparent. Official AESA/FAA exam fees (TASAS) are separate and paid directly to the authority." },
                 { q: "Do you offer student group discounts?", a: "Yes. For groups of 5+ pilots, we recommend the Academy tier or contacting our sales team for custom volume codes." },
                 { q: "What is the refund policy?", a: "Due to the digital nature of our training assets, we offer a 24-hour 'No Questions Asked' refund policy on initial subscriptions." }
               ].map((faq, i) => (
                 <div key={i} className="p-8 border border-zinc-100 rounded-sm">
                    <h4 className="text-[13px] font-black uppercase tracking-widest text-norwegian-navy mb-4">{faq.q}</h4>
                    <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed">{faq.a}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 bg-norwegian-navy text-white text-center relative overflow-hidden">
         <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
         </div>
         <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-8">Ready to Start <br /> <span className="text-norwegian-red">Training?</span></h2>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
               <Link href="/register" className="h-16 px-16 bg-norwegian-red text-white text-[11px] font-black uppercase tracking-[0.3em] flex items-center justify-center hover:bg-white hover:text-norwegian-navy transition-all rounded-sm shadow-xl shadow-black/10">
                  Join for Free
               </Link>
               <button className="h-16 px-16 border border-white/20 text-white text-[11px] font-black uppercase tracking-[0.3em] flex items-center justify-center hover:bg-white hover:text-norwegian-navy transition-all rounded-sm">
                  Contact Sales
               </button>
            </div>
         </div>
      </section>

      <Footer />
    </main>
  );
}
