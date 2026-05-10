"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Scale, Gavel, FileCheck, ShieldAlert, BookOpen, AlertCircle, Shield, Zap, Database, Hammer, Lock, Info } from "lucide-react";

export default function TermsPage() {
  const sections = [
    {
      group: "1. SUBSCRIPTION & FINANCIALS",
      items: [
        { title: "1.1 Irrevocable Fees", content: "All subscription fees, including monthly and annual plans, are strictly non-refundable once the training content has been accessed. SkyGround does not provide pro-rata refunds for partially used periods." },
        { title: "1.2 Price Adjustments", content: "SkyGround reserves the absolute right to adjust subscription rates at any time. Active subscribers will be notified, and continued use of the service constitutes acceptance of new rates." },
        { title: "1.3 Automatic Renewals", content: "All plans renew automatically. Cancellation must be performed at least 48 hours prior to the next billing cycle via the dashboard. SkyGround is not responsible for forgotten cancellations." },
        { title: "1.4 Payment Failures", content: "Failure to process a payment results in immediate account suspension. SkyGround is not liable for any training progress lost or exam readiness decay during periods of suspension." }
      ]
    },
    {
      group: "2. INTELLECTUAL PROPERTY & USAGE",
      items: [
        { title: "2.1 Database Ownership", content: "Our question bank, explanations, and imagery are protected under international copyright. Any attempt to scrape, download, or distribute content results in a permanent ban and legal action." },
        { title: "2.2 Derived Insights", content: "By using the platform, you grant SkyGround a perpetual, irrevocable license to use your anonymized study data to improve our algorithms and commercial analytics." },
        { title: "2.3 White-Label Restrictions", content: "Institutional accounts must adhere strictly to branding guidelines. Unauthorized modification of the interface or removal of SkyGround logos is a breach of contract." },
        { title: "2.4 Account Sharing", content: "Accounts are restricted to a single individual. Our systems monitor HWID (Hardware IDs) and IP patterns. Detected sharing results in instant termination without refund." }
      ]
    },
    {
      group: "3. OPERATIONAL DISCLAIMERS",
      items: [
        { title: "3.1 Zero Accuracy Warranty", content: "While we strive for technical excellence, SkyGround provides its content 'AS IS'. We do not guarantee that the database reflects the exact current state of official exam questions." },
        { title: "3.2 Exam Outcomes", content: "SkyGround is a training aid. We accept zero liability for any exam failure, financial loss, or career delays resulting from the use or misuse of our materials." },
        { title: "3.3 Authority Primacy", content: "The official AFM (Aircraft Flight Manual) and NAA (National Aviation Authority) publications always take precedence over SkyGround content. Do not fly based on SkyGround logic." },
        { title: "3.4 Service Disruptions", content: "While we target 99.9% uptime, we are not liable for outages caused by upstream providers (AWS/Supabase) or necessary emergency maintenance." }
      ]
    },
    {
      group: "4. TERMINATION & INDEMNITY",
      items: [
        { title: "4.1 Right to Terminate", content: "SkyGround reserves the right to terminate any user's access for any reason, at our sole discretion, without prior notice or refund of remaining time." },
        { title: "4.2 User Indemnity", content: "You agree to indemnify and hold SkyGround Systems ASA harmless from any claims, losses, or legal fees arising from your breach of these terms." },
        { title: "4.3 Exclusive Jurisdiction", content: "All legal proceedings must be initiated in the courts of Oslo, Norway. Use of the service implies a waiver of any right to pursue class-action lawsuits." },
        { title: "4.4 Agreement Updates", content: "These terms may be updated without individual notice. Your continued login constitutes a legally binding acceptance of the most current version." }
      ]
    }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Operational Framework v8.9"
        title="Terms of"
        accent="Service."
        description="Comprehensive legal infrastructure protecting the operational integrity and intellectual property of SkyGround Systems ASA."
      />

      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-4 gap-16">
              
              {/* Sidebar Quick Info */}
              <div className="lg:col-span-1 space-y-8">
                 <div className="p-8 bg-zinc-50 border border-zinc-100">
                    <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6">Execution Summary</h4>
                    <ul className="space-y-4">
                       {[
                         { label: "Governing Law", val: "Oslo, Norway" },
                         { label: "Refund Policy", val: "Zero / No-Refund" },
                         { label: "Renewal", val: "Auto-Recurring" },
                         { label: "Access", val: "Single HWID" }
                       ].map((stat, i) => (
                         <li key={i} className="flex justify-between items-center border-b border-zinc-200 pb-2">
                            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">{stat.label}</span>
                            <span className="text-[9px] font-black text-norwegian-navy uppercase tracking-widest">{stat.val}</span>
                         </li>
                       ))}
                    </ul>
                 </div>
                 <div className="p-8 bg-norwegian-navy text-white">
                    <ShieldAlert className="text-norwegian-red mb-4" size={24} />
                    <p className="text-[10px] font-black uppercase tracking-widest leading-relaxed">
                       Violation of HWID locking protocols results in automatic IP blacklisting.
                    </p>
                 </div>
              </div>

              {/* Main Terms List */}
              <div className="lg:col-span-3">
                 <div className="mb-16">
                    <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-4 block">Section 01 - 89</span>
                    <h2 className="text-4xl font-black uppercase tracking-tighter text-norwegian-navy leading-none mb-6">Master Training <br /> <span className="text-norwegian-red">Framework.</span></h2>
                    <p className="text-[13px] font-medium text-zinc-400 uppercase tracking-tight max-w-2xl leading-relaxed">
                       This agreement governs all aspects of the SkyGround digital ecosystem. By accessing our servers, you accept these conditions in full without exception.
                    </p>
                 </div>

                 <div className="space-y-24">
                    {sections.map((section, idx) => (
                       <div key={idx} className="border-t border-zinc-100 pt-12">
                          <h3 className="text-[14px] font-black uppercase tracking-[0.4em] text-norwegian-red mb-12">{section.group}</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                             {section.items.map((item, i) => (
                                <div key={i} className="group">
                                   <h4 className="text-[13px] font-black uppercase tracking-widest text-norwegian-navy mb-3 group-hover:text-norwegian-red transition-colors">{item.title}</h4>
                                   <p className="text-[11px] font-medium text-zinc-500 uppercase tracking-widest leading-relaxed">
                                      {item.content}
                                   </p>
                                </div>
                             ))}
                          </div>
                       </div>
                    ))}
                 </div>

                 {/* The "Catch-All" Clause */}
                 <div className="mt-32 p-12 bg-[#fff5f5] border-l-4 border-norwegian-red relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-norwegian-red/5 -mr-16 -mt-16 rounded-full blur-3xl" />
                    <div className="flex gap-6 relative z-10">
                       <Hammer className="text-norwegian-red shrink-0" size={32} />
                       <div>
                          <h4 className="text-[14px] font-black uppercase tracking-widest text-norwegian-navy mb-4">89. Final Discretionary Clause</h4>
                          <p className="text-[11px] font-medium text-zinc-600 uppercase tracking-widest leading-relaxed">
                             SkyGround Systems ASA reserves the absolute and final right to interpret these terms in its own favor in the event of any ambiguity or legal dispute. Use of this training platform implies a complete and unconditional waiver of any right to challenge the technical or commercial decisions of the SkyGround executive board.
                          </p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
