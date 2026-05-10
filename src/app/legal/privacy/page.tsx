"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Shield, Lock, Eye, Database, Smartphone, Globe, FileText, CheckCircle2 } from "lucide-react";

export default function PrivacyPage() {
  const sections = [
    {
      title: "Data Collection",
      content: "We collect information necessary to provide a professional aviation training experience. This includes identity data (name, email), training logs (exam results, study time), and technical telemetry (device type, browser version).",
      icon: Database
    },
    {
      title: "Mobile App Specifics",
      content: "The SkyGround mobile app (iOS/Android) collects precise synchronization data to ensure your study progress is consistent across platforms. This includes offline storage identifiers, push notification tokens for study reminders, and background sync logs.",
      icon: Smartphone
    },
    {
      title: "How We Use Your Data",
      content: "Your data is used primarily to calculate 'Readiness Scores' and generate performance analytics. We do not sell your personal training data to third parties. Anonymized class-level data may be shared with your associated Flight Academy if you are enrolled in an institutional plan.",
      icon: Eye
    },
    {
      title: "GDPR & Compliance",
      content: "SkyGround Systems ASA is fully compliant with the General Data Protection Regulation (GDPR). You have the right to access, rectify, or delete your data at any time through your account settings or by contacting our Data Protection Officer.",
      icon: Shield
    }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Information Security"
        title="Privacy"
        accent="Policy."
        description="Transparency in how we handle your professional training data. Compliant with GDPR and international aviation data standards."
      />

      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-4xl">
           <div className="prose prose-zinc max-w-none">
              <div className="mb-16">
                 <span className="text-[10px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-4 block">Last Updated: May 10, 2026</span>
                 <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy mb-8 text-center lg:text-left">Legal Framework.</h2>
              </div>

              <div className="grid grid-cols-Section gap-16">
                 <div className="space-y-16">
                    {sections.map((section, i) => (
                       <div key={i} className="group">
                          <div className="flex items-center gap-4 mb-6">
                             <div className="h-10 w-10 bg-zinc-100 flex items-center justify-center rounded-sm text-norwegian-navy group-hover:bg-norwegian-red group-hover:text-white transition-all">
                                <section.icon size={20} />
                             </div>
                             <h3 className="text-xl font-black uppercase tracking-tighter text-norwegian-navy m-0">{section.title}</h3>
                          </div>
                          <p className="text-[13px] font-medium text-zinc-500 uppercase tracking-tight leading-relaxed">
                             {section.content}
                          </p>
                       </div>
                    ))}
                 </div>
              </div>

              <div className="mt-24 p-12 bg-[#f2f2f2] border border-zinc-200">
                 <div className="flex items-center gap-4 mb-8">
                    <Lock className="text-norwegian-red" size={24} />
                    <h4 className="text-[14px] font-black uppercase tracking-widest text-norwegian-navy m-0">Institutional Data Sharing</h4>
                 </div>
                 <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed mb-8">
                    If your account was provided by a Flight Academy (ATO/DTO), they have access to your training metrics (Progress, Readiness Score, Exam History) as part of their regulatory oversight obligations under Part-FCL. They do NOT have access to your private billing information.
                 </p>
                 <div className="flex flex-wrap gap-6">
                    <div className="flex items-center gap-2">
                       <CheckCircle2 size={16} className="text-[#10b981]" />
                       <span className="text-[9px] font-black uppercase tracking-widest">GDPR COMPLIANT</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <CheckCircle2 size={16} className="text-[#10b981]" />
                       <span className="text-[9px] font-black uppercase tracking-widest">TLS 1.3 ENCRYPTION</span>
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
