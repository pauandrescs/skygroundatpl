"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Shield, CreditCard, FileText, CheckCircle2, AlertCircle, Building2, User, Globe, Zap, Clock } from "lucide-react";
import Link from "next/link";

export default function BillingHelpPage() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-16 px-6 bg-norwegian-navy text-white">
         <div className="container mx-auto max-w-4xl">
            <Link href="/support/help" className="text-[10px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-8 block hover:text-white transition-colors">← Back to Help Center</Link>
            <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-6">Payments <br /> <span className="text-norwegian-red">& Subs.</span></h1>
            <p className="text-white/50 text-lg font-medium uppercase tracking-tight">Financial infrastructure for professional pilot training and institutional operations.</p>
         </div>
      </div>

      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-5xl">
           
           {/* Section 1: Tier Breakdown */}
           <div className="mb-32">
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-8 block">Subscription Architecture</span>
              <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy mb-12">Service Tiers.</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
                 {[
                   { 
                     type: "Individual Pilot", 
                     icon: User, 
                     price: "29.99/mo", 
                     desc: "Full access to all 14 subjects, Question Bank, and Flashcards for personal study.",
                     features: ["Global Sync", "AI Explanations", "Readiness Scores"]
                   },
                   { 
                     type: "Flight Academy", 
                     icon: Building2, 
                     price: "Custom", 
                     desc: "Enterprise management for ATOs with student tracking and instructor dashboards.",
                     features: ["Bulk Seat Management", "Performance Audits", "Academy Branding"]
                   },
                   { 
                     type: "Modular Add-ons", 
                     icon: Zap, 
                     price: "From 9.99/mo", 
                     desc: "Specific access to Simulator Hub or dedicated Type Rating prep modules.",
                     features: ["Interactive FMC", "Radio Sim Access", "Specific SOP Drills"]
                   }
                 ].map((tier, i) => (
                   <div key={i} className="bg-white p-10 hover:bg-zinc-50 transition-all group">
                      <tier.icon className="text-norwegian-red mb-6" size={24} />
                      <h4 className="text-[13px] font-black uppercase tracking-widest text-norwegian-navy mb-1">{tier.type}</h4>
                      <p className="text-xl font-black text-norwegian-navy mb-4">{tier.price}</p>
                      <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed mb-8">{tier.desc}</p>
                      <div className="space-y-3">
                         {tier.features.map((f, j) => (
                           <div key={j} className="flex items-center gap-2">
                              <CheckCircle2 size={12} className="text-norwegian-red" />
                              <span className="text-[9px] font-black uppercase tracking-widest text-zinc-500">{f}</span>
                           </div>
                         ))}
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           {/* Section 2: Billing Cycle */}
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-32">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-8 block">Operational Timing</span>
                 <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy mb-8">The Billing Cycle.</h2>
                 <div className="space-y-8">
                    {[
                      { title: "Monthly Renewals", desc: "Subscriptions are billed on the same calendar day every month. Automatic renewals ensure uninterrupted training access." },
                      { title: "Grace Periods", desc: "A 3-day grace period is provided for failed payments before technical training access is suspended." },
                      { title: "Annual Consolidation", desc: "Switching to annual billing consolidates 12 months into a single invoice with a 15% discount." }
                    ].map((item, i) => (
                      <div key={i} className="flex gap-6">
                         <div className="h-10 w-10 bg-zinc-50 text-norwegian-navy flex items-center justify-center rounded-sm shrink-0">
                            <Clock size={20} />
                         </div>
                         <div>
                            <h4 className="text-[12px] font-black uppercase tracking-widest text-norwegian-navy mb-2">{item.title}</h4>
                            <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed">{item.desc}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="bg-[#f2f2f2] p-12 rounded-sm border border-zinc-200 relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-norwegian-red/5 -mr-16 -mt-16 rounded-full blur-3xl" />
                 <h3 className="text-xl font-black uppercase tracking-tighter text-norwegian-navy mb-6">Tax & Compliance</h3>
                 <p className="text-[12px] font-medium text-zinc-500 uppercase tracking-widest leading-relaxed mb-8">
                    All prices are inclusive of VAT where applicable. For European business customers (VAT-registered academies), reverse-charge mechanisms are applied automatically during checkout.
                 </p>
                 <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4 p-4 bg-white border border-zinc-100">
                       <FileText size={18} className="text-norwegian-red" />
                       <span className="text-[10px] font-black uppercase tracking-widest text-norwegian-navy">Automatic PDF Invoicing</span>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-white border border-zinc-100">
                       <Globe size={18} className="text-norwegian-red" />
                       <span className="text-[10px] font-black uppercase tracking-widest text-norwegian-navy">Global Currency Conversion</span>
                    </div>
                 </div>
              </div>
           </div>

           {/* Section 3: Payment Methods */}
           <div className="mb-32">
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-8 block">Financial Gateway</span>
              <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy mb-12">Methods of Payment.</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                 {[
                   { name: "Credit/Debit Cards", desc: "Visa, Mastercard, Amex, and Diners Club." },
                   { name: "Digital Wallets", desc: "Apple Pay, Google Pay, and PayPal." },
                   { name: "Bank Transfers", desc: "SEPA Direct Debit and International Swift." },
                   { name: "Academy Vouchers", desc: "Pre-paid institutional access codes." }
                 ].map((method, i) => (
                   <div key={i} className="p-8 border border-zinc-100 rounded-sm hover:border-norwegian-navy transition-all">
                      <h4 className="text-[11px] font-black uppercase tracking-widest text-norwegian-navy mb-2">{method.name}</h4>
                      <p className="text-[9px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed">{method.desc}</p>
                   </div>
                 ))}
              </div>
           </div>

           {/* Section 4: Refund & Cancellation */}
           <div className="p-16 bg-zinc-50 border border-zinc-200 mb-32">
              <div className="flex gap-6 mb-10">
                 <Shield className="text-norwegian-red shrink-0" size={32} />
                 <div>
                    <h3 className="text-2xl font-black uppercase tracking-tighter text-norwegian-navy mb-2">Cancellation Policy.</h3>
                    <p className="text-[11px] font-bold text-norwegian-red uppercase tracking-widest">Unidirectional Flexibility</p>
                 </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-zinc-500 text-[13px] font-medium uppercase tracking-tight leading-relaxed">
                 <div className="space-y-6">
                    <p>
                       Subscriptions can be cancelled at any time through your dashboard. Access to technical training engines will remain active until the end of your current billing period.
                    </p>
                    <p>
                       We do not offer partial refunds for unused days within a billing cycle. This policy ensures the integrity of our high-availability infrastructure for all users.
                    </p>
                 </div>
                 <div className="space-y-6">
                    <p>
                       For Academy contracts, cancellation notice periods are defined within your specific service level agreement (SLA).
                    </p>
                    <p className="text-norwegian-navy font-black">
                       Need to pause your training? You can freeze your account for up to 90 days to preserve your study progress without active billing.
                    </p>
                 </div>
              </div>
           </div>

           {/* Section 5: Bulk Inquiries */}
           <div className="bg-norwegian-navy p-16 md:p-24 text-white rounded-sm text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                 <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
              </div>
              <div className="relative z-10 max-w-2xl mx-auto">
                 <Building2 size={48} className="text-norwegian-red mx-auto mb-8" />
                 <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter leading-tight mb-8">
                    Scaling Your <br /> <span className="text-norwegian-red">Flight School?</span>
                 </h2>
                 <p className="text-white/50 text-sm font-medium uppercase tracking-widest leading-relaxed mb-12">
                    Request a custom quote for enterprise student seat management and high-concurrency academy infrastructure.
                 </p>
                 <button className="h-16 px-16 bg-norwegian-red text-white text-[11px] font-black uppercase tracking-[0.3em] hover:bg-white hover:text-norwegian-navy transition-all rounded-sm shadow-xl shadow-black/10">
                    Contact Enterprise Billing
                 </button>
              </div>
           </div>
        </div>
      </section>

      {/* Dedicated Billing Contact */}
      <section className="py-24 px-6 bg-white border-t border-zinc-100 text-center">
         <div className="max-w-2xl mx-auto">
            <AlertCircle size={32} className="text-zinc-200 mx-auto mb-8" />
            <h3 className="text-xl font-black uppercase tracking-tighter text-norwegian-navy mb-4">Dedicated Billing Support</h3>
            <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-widest mb-2">Direct correspondence for financial inquiries:</p>
            <p className="text-sm font-black text-norwegian-red uppercase tracking-widest">accounts@skyground.com</p>
         </div>
      </section>

      <Footer />
    </main>
  );
}
