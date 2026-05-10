"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FileText, CheckCircle2, Shield, AlertCircle, Clock, MapPin, Calculator, BookOpen, Scale } from "lucide-react";
import Link from "next/link";

export default function ExamsHelpPage() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-16 px-6 bg-norwegian-navy text-white">
         <div className="container mx-auto max-w-4xl">
            <Link href="/support/help" className="text-[10px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-8 block hover:text-white transition-colors">← Back to Help Center</Link>
            <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-6">AESA <br /> <span className="text-norwegian-red">Exams.</span></h1>
            <p className="text-white/50 text-lg font-medium uppercase tracking-tight">Official procedures for AESA (Agencia Estatal de Seguridad Aérea) theoretical examinations.</p>
         </div>
      </div>

      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-5xl">
           
           {/* Section 1: Critical Compliance */}
           <div className="p-10 bg-[#fff5f5] border-l-4 border-norwegian-red mb-24 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-norwegian-red/5 -mr-16 -mt-16 rounded-full blur-3xl group-hover:bg-norwegian-red/10 transition-colors" />
              <div className="flex gap-6 relative z-10">
                 <AlertCircle className="text-norwegian-red shrink-0" size={32} />
                 <div>
                    <h4 className="text-[14px] font-black uppercase tracking-widest text-norwegian-navy mb-3">Regulatory Compliance Notice</h4>
                    <p className="text-[11px] font-medium text-zinc-500 uppercase tracking-widest leading-relaxed">
                       This guide specifically covers procedures for **AESA (Spain)**. SkyGround training systems are engineered to exceed the standards of the ECQB (European Central Question Bank). Registration and booking must be performed through the **Sede Electrónica de AESA**.
                    </p>
                 </div>
              </div>
           </div>

           {/* Section 2: Registration Cycle */}
           <div className="mb-32">
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-8 block">The Exam Cycle</span>
              <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy mb-12">AESA Registration Flow.</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                 {[
                   { 
                     title: "Sede Electrónica", 
                     desc: "Access the AESA portal using your digital certificate or Cl@ve. Registration is individual and requires valid pilot training records.",
                     icon: Shield
                   },
                   { 
                     title: "Tasa 791", 
                     desc: "Payment of the official AESA examination fee. Ensure you pay the correct amount for the number of subjects you intend to sit.",
                     icon: Scale
                   },
                   { 
                     title: "ATO Recommendation", 
                     desc: "Your flight academy must issue the 'Certificado de Finalización de Curso Teórico' before you can register for the official sitting.",
                     icon: FileText
                   },
                   { 
                     title: "Sitting Booking", 
                     desc: "Once payment is verified, you can select your specific exam dates and locations through the SENASA portal.",
                     icon: Clock
                   }
                 ].map((step, i) => (
                   <div key={i} className="flex gap-6 p-8 border border-zinc-100 hover:border-norwegian-red transition-all">
                      <step.icon className="text-norwegian-red shrink-0" size={24} />
                      <div>
                         <h4 className="text-[13px] font-black uppercase tracking-widest text-norwegian-navy mb-2">{step.title}</h4>
                         <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed">{step.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           {/* Section 3: Technical Rules */}
           <div className="mb-32 grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-8 block">Examination Logic</span>
                 <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy mb-8">Technical Standards.</h2>
                 <div className="space-y-6">
                    {[
                      { label: "Passing Grade", val: "75% Minimum score per subject." },
                      { label: "Sittings Limit", val: "Maximum of 6 sittings to complete all subjects." },
                      { label: "Subject Attempts", val: "Maximum of 4 attempts per individual subject." },
                      { label: "Time Limit", val: "18 months from the first sitting to completion." }
                    ].map((item, i) => (
                      <div key={i} className="flex justify-between items-center py-4 border-b border-zinc-100">
                         <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">{item.label}</span>
                         <span className="text-[11px] font-black uppercase tracking-widest text-norwegian-navy">{item.val}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="bg-norwegian-navy p-12 text-white">
                 <h3 className="text-xl font-black uppercase tracking-tighter mb-6 flex items-center gap-4">
                    <MapPin size={20} className="text-norwegian-red" /> SENASA Locations
                 </h3>
                 <p className="text-white/40 text-[11px] font-medium uppercase tracking-widest leading-relaxed mb-8">
                    Theoretical exams are managed by SENASA on behalf of AESA. Ensure you select the correct center during registration:
                 </p>
                 <div className="space-y-4">
                    {["Madrid (SENASA HQ)", "Barcelona", "Palma de Mallorca", "Málaga", "Sevilla"].map((loc, i) => (
                       <div key={i} className="flex items-center gap-3">
                          <CheckCircle2 size={12} className="text-norwegian-red" />
                          <span className="text-[10px] font-black uppercase tracking-widest">{loc}</span>
                       </div>
                    ))}
                 </div>
              </div>
           </div>

           {/* Section 4: Permitted Materials */}
           <div className="mb-32">
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-8 block">Operational Tools</span>
              <h2 className="text-3xl font-black uppercase tracking-tighter text-norwegian-navy mb-12">Authorized Materials.</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                 <div className="space-y-4">
                    <div className="h-12 w-12 bg-zinc-50 flex items-center justify-center rounded-sm">
                       <Calculator size={24} className="text-norwegian-red" />
                    </div>
                    <h4 className="text-[12px] font-black uppercase tracking-widest text-norwegian-navy">Calculators</h4>
                    <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed">
                       Only non-programmable calculators are allowed. CASIO FX-82, FX-85, and similar models are standard.
                    </p>
                 </div>
                 <div className="space-y-4">
                    <div className="h-12 w-12 bg-zinc-50 flex items-center justify-center rounded-sm">
                       <Scale size={24} className="text-norwegian-red" />
                    </div>
                    <h4 className="text-[12px] font-black uppercase tracking-widest text-norwegian-navy">Flight Computers</h4>
                    <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed">
                       Mechanical computers like CRP-5, E6B, or Jeppesen CR-3. No electronic flight computers unless specified.
                    </p>
                 </div>
                 <div className="space-y-4">
                    <div className="h-12 w-12 bg-zinc-50 flex items-center justify-center rounded-sm">
                       <BookOpen size={24} className="text-norwegian-red" />
                    </div>
                    <h4 className="text-[12px] font-black uppercase tracking-widest text-norwegian-navy">Protractor & Scale</h4>
                    <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed">
                       Standard aviation protractors and nautical mile scales for chart work (General Navigation).
                    </p>
                 </div>
              </div>
           </div>

           {/* Section 5: Post-Exam */}
           <div className="p-16 bg-zinc-50 border border-zinc-200">
              <h3 className="text-2xl font-black uppercase tracking-tighter text-norwegian-navy mb-8">Impugnaciones y Revisión.</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-[13px] font-medium text-zinc-500 uppercase tracking-tight leading-relaxed">
                 <div className="space-y-6">
                    <p>
                       After the exam, results are usually published within 3 to 7 working days on the AESA Sede Electrónica.
                    </p>
                    <p>
                       If you believe a question was technically incorrect, you have a limited window (usually 3 working days) to submit an **Impugnación** through the official channels.
                    </p>
                 </div>
                 <div className="space-y-6">
                    <p>
                       SkyGround provides a technical support engine to help you prepare your appeal logic if a question in the official exam contradicts established aeronautical principles.
                    </p>
                    <p className="text-norwegian-navy font-black">
                       Remember: Every sitting counts towards your 6-sitting limit. Only register when your SkyGround 'Readiness Score' is consistently above 90%.
                    </p>
                 </div>
              </div>
           </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-norwegian-navy text-white text-center">
         <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-black uppercase tracking-tighter mb-8">
               Verified AESA <br /> <span className="text-norwegian-red">Readiness.</span>
            </h2>
            <button className="h-16 px-16 bg-norwegian-red text-white text-[11px] font-black uppercase tracking-[0.3em] hover:bg-white hover:text-norwegian-navy transition-all rounded-sm shadow-xl shadow-black/10">
               Generate Progress Report
            </button>
         </div>
      </section>

      <Footer />
    </main>
  );
}
