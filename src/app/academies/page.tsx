"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Building2, Users, Shield, Cpu, BarChart3, Globe, CheckCircle2, ArrowRight, Zap, Database, Activity, LayoutDashboard, Clock, Monitor, Network, HardDrive } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function AcademiesPage() {
  const features = [
    { title: "Fleet-Wide Auditing", desc: "Monitor the performance of every student in real-time. Identify bottlenecks in ground school before they reach the exam.", icon: BarChart3 },
    { title: "Custom Exam Engine", desc: "Create internal institutional exams using our 15k+ question database. Secure, timed, and proctored environment.", icon: Shield },
    { title: "Instructor Dashboard", desc: "Empower your ground school instructors with deep data insights into subject-level mastery and class trends.", icon: Users },
    { title: "White-Label Integration", desc: "Deploy SkyGround with your academy's branding. A seamless digital experience for your students.", icon: Globe }
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Institutional Infrastructure"
        title="Academy"
        accent="Partnerships."
        description="Engineering the digital backbone for the world's leading flight training organizations. Scalable, compliant, and data-driven infrastructure for the next generation of aviators."
      />

      {/* Trust & Operational Efficiency Section */}
      <section className="py-24 px-6 bg-white border-b border-zinc-100">
         <div className="container mx-auto max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
               <div>
                  <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Enterprise Grade</span>
                  <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                    Modernizing the <br /> <span className="text-norwegian-red">Ground School.</span>
                  </h2>
                  <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-12">
                    Legacy training systems are holding back pilot efficiency. SkyGround provides flight academies with high-concurrency infrastructure that streamlines theoretical training and reduces fail rates by up to 35% through data-driven intervention.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                     {[
                       { title: "EASA/FAA Compliant", desc: "Fully synchronized with the latest ECQB and FAA blueprints." },
                       { title: "High Concurrency", desc: "Built to handle thousands of simultaneous active study sessions." },
                       { title: "Predictive Analytics", desc: "Know which students will fail before they even sit the official exam." },
                       { title: "Regional Optimization", desc: "Content localized to specific national aviation authorities." }
                     ].map((item, i) => (
                       <div key={i} className="flex gap-4">
                          <CheckCircle2 size={20} className="text-norwegian-red shrink-0" />
                          <div>
                             <h4 className="text-[12px] font-black uppercase tracking-widest text-norwegian-navy mb-1">{item.title}</h4>
                             <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed">{item.desc}</p>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>
               <div className="relative aspect-video rounded-sm overflow-hidden shadow-2xl group">
                  <Image 
                    src="/images/academy-hero.png" 
                    alt="Flight Academy Operations" 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-norwegian-navy/40 to-transparent" />
                  <div className="absolute top-8 left-8 bg-norwegian-navy text-white px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] border border-white/10">
                     Operational Hub
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Control Center Section (New Highly Visual Section) */}
      <section className="py-32 px-6 bg-norwegian-navy text-white overflow-hidden relative">
         <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:30px_30px]" />
         </div>
         <div className="container mx-auto max-w-7xl relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
               <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-3xl border border-white/10">
                  <Image 
                    src="/images/control-center.png" 
                    alt="The Control Center Visual" 
                    fill 
                    className="object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-norwegian-red/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-8 left-8 right-8 p-6 bg-black/40 backdrop-blur-md border border-white/10">
                     <div className="flex justify-between items-center mb-4">
                        <span className="text-[10px] font-black uppercase tracking-widest text-norwegian-red">Live Telemetry</span>
                        <div className="h-2 w-2 bg-norwegian-red rounded-full animate-pulse" />
                     </div>
                     <p className="text-sm font-black uppercase tracking-tighter">Global Training Distribution</p>
                  </div>
               </div>
               <div>
                  <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">The Command Wall</span>
                  <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-[0.95] mb-8">
                    Institutional <br /> <span className="text-norwegian-red">Control Center.</span>
                  </h2>
                  <p className="text-lg font-medium text-white/60 uppercase tracking-tight leading-relaxed mb-12">
                    Empower your Chief Flight Instructor (CFI) with a centralized command center. Monitor average class performance, track student engagement across timezones, and detect systemic training gaps before they impact your academy's reputation.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     {[
                       { icon: Monitor, title: "Real-time Walls", desc: "Visualize training health on large-scale academy displays." },
                       { icon: Network, title: "Cross-Campus", desc: "Manage multiple training bases from a single interface." },
                       { icon: HardDrive, title: "Audit Trail", desc: "100% data persistence for authority regulatory compliance." },
                       { icon: Activity, title: "Success Matrix", desc: "Algorithmic pass-rate prediction for your entire fleet." }
                     ].map((item, i) => (
                       <div key={i}>
                          <item.icon size={20} className="text-norwegian-red mb-4" />
                          <h4 className="text-[12px] font-black uppercase tracking-widest mb-2">{item.title}</h4>
                          <p className="text-[10px] font-medium text-white/40 uppercase tracking-widest leading-relaxed">{item.desc}</p>
                       </div>
                     ))}
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Advanced Capabilities Section */}
      <section className="py-32 px-6 bg-[#f2f2f2]">
         <div className="container mx-auto max-w-7xl">
            <div className="text-center mb-24">
               <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Institutional Core</span>
               <h2 className="text-5xl font-black uppercase tracking-tighter text-norwegian-navy">Operational Power.</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 border border-zinc-200">
               {features.map((f, i) => (
                 <div key={i} className="bg-white p-12 hover:bg-zinc-50 transition-all group">
                    <div className="h-12 w-12 bg-norwegian-navy text-white flex items-center justify-center mb-10 group-hover:bg-norwegian-red transition-all rounded-sm">
                       <f.icon size={24} />
                    </div>
                    <h3 className="text-xl font-black uppercase tracking-tighter text-norwegian-navy mb-4">{f.title}</h3>
                    <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed">{f.desc}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Connectivity Section */}
      <section className="py-32 px-6 bg-white overflow-hidden">
         <div className="container mx-auto max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
               <div className="order-2 lg:order-1 relative aspect-[4/3] rounded-sm overflow-hidden shadow-2xl grayscale">
                  <Image 
                    src="/images/atpl-tech.png" 
                    alt="Technical Infrastructure" 
                    fill 
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-norwegian-navy/20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                     <div className="p-8 bg-white/10 backdrop-blur-md border border-white/20 text-white text-center">
                        <Database size={40} className="mx-auto mb-4 text-norwegian-red" />
                        <p className="text-xl font-black uppercase tracking-tighter">RESTful API</p>
                        <p className="text-[9px] font-black uppercase tracking-widest opacity-60">Full ERP Integration</p>
                     </div>
                  </div>
               </div>
               <div className="order-1 lg:order-2">
                  <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Connectivity</span>
                  <h2 className="text-4xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-8">
                    Seamless Data <br /> <span className="text-norwegian-red">Integration.</span>
                  </h2>
                  <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-10">
                    SkyGround doesn't operate in a vacuum. Our robust API allows you to push student progress data directly into your existing Flight Management System (FMS) or ERP, such as FlightLogger or Talon Systems.
                  </p>
                  <ul className="space-y-6">
                     {[
                       { title: "Real-time Webhooks", desc: "Receive instant notifications when a student completes a milestone." },
                       { title: "Bulk Data Exports", desc: "Generate compliance-ready CSV/JSON reports for NAA audits." },
                       { title: "SSO (Single Sign-On)", desc: "Enable student access using your academy's existing credentials." }
                     ].map((item, i) => (
                       <li key={i} className="flex gap-6 items-start">
                          <Activity size={20} className="text-norwegian-red shrink-0" />
                          <div>
                             <h4 className="text-[13px] font-black uppercase tracking-widest text-norwegian-navy mb-1">{item.title}</h4>
                             <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed">{item.desc}</p>
                          </div>
                       </li>
                     ))}
                  </ul>
               </div>
            </div>
         </div>
      </section>

      {/* Global Deployment Section */}
      <section className="py-32 px-6 bg-white text-center">
         <div className="max-w-4xl mx-auto">
            <Cpu size={48} className="text-norwegian-red mx-auto mb-10" />
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy mb-8">
               Seamless <br /> <span className="text-norwegian-red">Global Deployment.</span>
            </h2>
            <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed mb-16 max-w-2xl mx-auto">
               Our cloud infrastructure is engineered for rapid deployment. Whether you have 50 or 5,000 students, SkyGround scales instantly across your entire operation with 99.9% guaranteed uptime.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
               <Link href="/support/contact" className="h-16 px-16 bg-norwegian-navy text-white text-[11px] font-black uppercase tracking-[0.2em] flex items-center justify-center hover:bg-norwegian-red transition-all rounded-sm shadow-xl shadow-black/10">
                  Request Demo Access
               </Link>
               <button className="h-16 px-16 border border-norwegian-navy text-norwegian-navy text-[11px] font-black uppercase tracking-[0.2em] flex items-center justify-center hover:bg-norwegian-navy hover:text-white transition-all rounded-sm">
                  Talk to Partnerships
               </button>
            </div>
         </div>
      </section>

      <Footer />
    </main>
  );
}
