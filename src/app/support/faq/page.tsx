"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChevronDown, Search, HelpCircle, Zap, Shield, Globe, Cpu } from "lucide-react";
import { useState } from "react";

export default function FAQPage() {
  const [activeTab, setActiveTab] = useState("general");

  const faqs = {
    general: [
      { q: "What is SkyGround ATPL?", a: "SkyGround is a professional-grade digital training ecosystem designed specifically for EASA and FAA flight students. We provide advanced question banks, simulator tools, and progress tracking infrastructure." },
      { q: "Is SkyGround officially certified?", a: "Our content is 100% compliant with EASA Part-FCL and FAA Part 141 standards. Our question bank is synchronized with the latest ECQB (European Central Question Bank) blueprints." },
      { q: "Can I use it on multiple devices?", a: "Yes. Your progress is synchronized in real-time across web, tablet, and mobile platforms. You can start a session on your desktop and finish it on your phone." }
    ],
    technical: [
      { q: "How does the Spaced Repetition (SRS) work?", a: "Our algorithm tracks your individual performance on every question. It predicts when your memory retention will begin to fade and re-introduces the topic at the optimal moment." },
      { q: "Does the Simulator Hub work on all browsers?", a: "We recommend using Chrome, Edge, or Safari for the best experience. The Simulator Hub requires high-performance hardware acceleration to be enabled in your browser settings." },
      { q: "What happens if I go offline?", a: "Our mobile apps support offline study. Your progress will be cached locally and synchronized with the cloud as soon as you reconnect to a network." }
    ],
    billing: [
      { q: "What are the subscription plans?", a: "Individual pilot accounts are available for 29.99/mo. We also offer enterprise licenses for academies and flight schools with custom volume pricing." },
      { q: "Can I cancel my subscription anytime?", a: "Absolutely. Our professional pilot plans are flexible. You can cancel at any time through your account dashboard with no hidden fees or notice periods." }
    ]
  };

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Frequently Asked Questions"
        title="FAQ"
        accent="Database."
        description="Search our library of operational answers. Engineering the most comprehensive resource for flight student inquiries."
      />

      {/* FAQ Tabs */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-4xl">
           <div className="flex flex-wrap gap-4 mb-16 border-b border-zinc-100 pb-8">
              {Object.keys(faqs).map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-8 py-3 text-[11px] font-black uppercase tracking-[0.2em] transition-all rounded-sm ${activeTab === tab ? "bg-norwegian-navy text-white" : "bg-zinc-50 text-zinc-400 hover:bg-zinc-100"}`}
                >
                  {tab}
                </button>
              ))}
           </div>

           <div className="space-y-4">
              {faqs[activeTab as keyof typeof faqs].map((faq, i) => (
                <div key={i} className="border border-zinc-100 p-8 hover:border-norwegian-red transition-all group">
                   <div className="flex justify-between items-start gap-8 mb-4">
                      <h3 className="text-[14px] font-black uppercase tracking-widest text-norwegian-navy group-hover:text-norwegian-red transition-colors">{faq.q}</h3>
                      <HelpCircle size={20} className="text-zinc-200 shrink-0" />
                   </div>
                   <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed">
                      {faq.a}
                   </p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Still Need Help */}
      <section className="py-24 px-6 bg-[#f2f2f2] border-y border-zinc-200 text-center">
         <div className="max-w-2xl mx-auto">
            <Zap size={48} className="text-norwegian-red mx-auto mb-8" />
            <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy mb-8">
               Can't Find Your <br /> <span className="text-norwegian-red">Clearance?</span>
            </h2>
            <p className="text-zinc-500 text-[13px] font-medium uppercase tracking-tight mb-12">
               Our support team is standing by to help with any specific technical or academic questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
               <button className="h-16 px-12 bg-norwegian-navy text-white text-[11px] font-black uppercase tracking-widest hover:bg-norwegian-red transition-all rounded-sm">
                  Go to Help Center
               </button>
               <button className="h-16 px-12 border border-norwegian-navy text-norwegian-navy text-[11px] font-black uppercase tracking-widest hover:bg-norwegian-navy hover:text-white transition-all rounded-sm">
                  Open Support Case
               </button>
            </div>
         </div>
      </section>

      <Footer />
    </main>
  );
}
