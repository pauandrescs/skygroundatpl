"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Map, Plane, Terminal, Shield, HelpCircle, Building } from "lucide-react";
import Link from "next/link";

export default function VisualSitemapPage() {
  const sections = [
    {
      title: "Training Ecosystem",
      icon: Plane,
      links: [
        { name: "ATPL Ground School", href: "/training/atpl" },
        { name: "CPL Modules", href: "/training/cpl" },
        { name: "PPL Preparation", href: "/training/ppl" },
        { name: "Instrument Rating", href: "/training/ir" },
        { name: "Multi-Engine", href: "/training/me" },
        { name: "Type Rating", href: "/training/type-rating" },
        { name: "Global Syllabus", href: "/syllabus" }
      ]
    },
    {
      title: "Operational Tools",
      icon: Terminal,
      links: [
        { name: "Question Bank", href: "/tools/question-bank" },
        { name: "Progress Tracker", href: "/tools/progress-tracker" },
        { name: "Simulator Hub", href: "/tools/simulator-hub" },
        { name: "Digital Logbook", href: "/tools/logbook" },
        { name: "Flashcards", href: "/tools/flashcards" },
        { name: "Analytics", href: "/tools/analytics" }
      ]
    },
    {
      title: "Institutional",
      icon: Building,
      links: [
        { name: "Academies Hub", href: "/academies" },
        { name: "Pricing & Plans", href: "/pricing" },
        { name: "About SkyGround", href: "/company/about" },
        { name: "Careers", href: "/company/careers" },
        { name: "Sustainability", href: "/company/sustainability" },
        { name: "Media Relations", href: "/company/media" },
        { name: "Partnerships", href: "/company/partnerships" }
      ]
    },
    {
      title: "Support & Legal",
      icon: Shield,
      links: [
        { name: "Help Center", href: "/support/help" },
        { name: "Contact Us", href: "/support/contact" },
        { name: "System Status", href: "/support/status" },
        { name: "FAQ", href: "/support/faq" },
        { name: "Terms of Service", href: "/legal/terms" },
        { name: "Privacy Policy", href: "/legal/privacy" },
        { name: "Cookies Policy", href: "/legal/cookies" },
        { name: "Accessibility", href: "/legal/accessibility" }
      ]
    }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Operational Navigation"
        title="Visual"
        accent="Sitemap."
        description="A comprehensive map of the SkyGround digital training ecosystem."
      />

      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {sections.map((section, i) => (
                 <div key={i}>
                    <div className="flex items-center gap-3 mb-8 border-b border-zinc-100 pb-6">
                       <section.icon size={20} className="text-norwegian-red" />
                       <h3 className="text-[12px] font-black uppercase tracking-widest text-norwegian-navy m-0">{section.title}</h3>
                    </div>
                    <ul className="space-y-4">
                       {section.links.map((link, j) => (
                          <li key={j}>
                             <Link 
                               href={link.href} 
                               className="text-[11px] font-medium text-zinc-400 uppercase tracking-widest hover:text-norwegian-red hover:underline underline-offset-4 transition-all"
                             >
                                {link.name}
                             </Link>
                          </li>
                       ))}
                    </ul>
                 </div>
              ))}
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
