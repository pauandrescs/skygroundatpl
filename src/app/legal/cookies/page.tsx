"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Cookie, Settings, ShieldCheck, BarChart } from "lucide-react";

export default function CookiesPage() {
  const types = [
    {
      title: "Necessary Cookies",
      desc: "These are essential for the operation of our platform. They include, for example, cookies that enable you to log into secure areas of our website or use a digital logbook.",
      icon: ShieldCheck
    },
    {
      title: "Analytical Cookies",
      desc: "They allow us to recognize and count the number of students and to see how students move around our platform when they are using it. This helps us to improve the way our training modules work.",
      icon: BarChart
    },
    {
      title: "Performance Cookies",
      desc: "These are used to recognize you when you return to our website. This enables us to personalize our content for you and remember your study preferences (e.g. night mode).",
      icon: Settings
    }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Tracking Transparency"
        title="Cookies"
        accent="Policy."
        description="Explaining how we use technical identifiers to enhance your pilot training experience."
      />

      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-4xl">
           <div className="mb-16">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-4 block">Digital Identifiers</span>
              <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy">What we use.</h2>
           </div>

           <div className="space-y-12">
              {types.map((type, i) => (
                 <div key={i} className="p-10 bg-zinc-50 border border-zinc-100 flex gap-8 items-start hover:bg-zinc-100 transition-all">
                    <div className="h-10 w-10 bg-norwegian-navy text-white flex items-center justify-center shrink-0 rounded-sm">
                       <type.icon size={20} />
                    </div>
                    <div>
                       <h3 className="text-[14px] font-black uppercase tracking-widest text-norwegian-navy mb-3">{type.title}</h3>
                       <p className="text-[12px] font-medium text-zinc-500 uppercase tracking-tight leading-relaxed m-0">
                          {type.desc}
                       </p>
                    </div>
                 </div>
              ))}
           </div>

           <div className="mt-24 p-12 bg-norwegian-navy text-white text-center">
              <Cookie className="text-norwegian-red mx-auto mb-6" size={40} />
              <h4 className="text-xl font-black uppercase tracking-tighter mb-4">Managing Preferences</h4>
              <p className="text-white/40 text-[11px] font-medium uppercase tracking-widest leading-relaxed mb-8 max-w-xl mx-auto">
                 Most web browsers allow some control of most cookies through the browser settings. To find out more about cookies, including how to see what cookies have been set, visit www.aboutcookies.org.
              </p>
              <button className="text-[9px] font-black uppercase tracking-widest border border-white/20 px-8 py-3 hover:bg-white hover:text-norwegian-navy transition-all">
                 Reset Cookie Preferences
              </button>
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
