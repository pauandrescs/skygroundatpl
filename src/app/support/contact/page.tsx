"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Mail, Phone, MapPin, Send, Clock, RefreshCw, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "TECHNICAL SUPPORT",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const result = await res.json();

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "TECHNICAL SUPPORT", message: "" });
      } else {
        setStatus("error");
        setErrorMessage(result.message || "Failed to send message.");
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage("An unexpected error occurred.");
    }
  };

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      <PageHero 
        subtitle="Direct Communication"
        title="Contact"
        accent="SkyGround."
        description="Our operational support team is available 24/7 for critical training issues. Engineering the bridge between students and technical support."
      />

      {/* Contact Form & Info */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
              <div>
                 <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">Support Ticket</span>
                 <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.95] mb-12">
                   Open a New <br /> <span className="text-norwegian-red">Case.</span>
                 </h2>

                 {status === "success" ? (
                   <div className="p-12 bg-zinc-50 border border-zinc-100 flex flex-col items-center text-center">
                      <div className="h-16 w-16 bg-[#10b981] text-white rounded-full flex items-center justify-center mb-6">
                         <CheckCircle2 size={32} />
                      </div>
                      <h4 className="text-xl font-black uppercase tracking-tighter text-norwegian-navy mb-2">Ticket Submitted</h4>
                      <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed mb-8">Your case has been logged. Our operations team will respond within 2 hours.</p>
                      <button 
                        onClick={() => setStatus("idle")}
                        className="text-[10px] font-black uppercase tracking-widest text-norwegian-red hover:underline"
                      >
                        Send Another Message
                      </button>
                   </div>
                 ) : (
                   <form onSubmit={handleSubmit} className="space-y-6">
                      {status === "error" && (
                        <div className="p-4 bg-norwegian-red/10 border border-norwegian-red/20 text-norwegian-red flex items-center gap-3 text-[10px] font-black uppercase tracking-widest">
                           <AlertCircle size={16} /> {errorMessage}
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div className="space-y-2">
                            <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400">Full Name</label>
                            <input 
                              required
                              type="text" 
                              value={formData.name}
                              onChange={(e) => setFormData({...formData, name: e.target.value})}
                              className="w-full bg-[#f2f2f2] border-none p-4 text-[11px] font-black uppercase tracking-widest outline-none focus:ring-1 focus:ring-norwegian-red transition-all" 
                              placeholder="E.G. CAPT. JOHN DOE" 
                            />
                         </div>
                         <div className="space-y-2">
                            <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400">Email Address</label>
                            <input 
                              required
                              type="email" 
                              value={formData.email}
                              onChange={(e) => setFormData({...formData, email: e.target.value})}
                              className="w-full bg-[#f2f2f2] border-none p-4 text-[11px] font-black uppercase tracking-widest outline-none focus:ring-1 focus:ring-norwegian-red transition-all" 
                              placeholder="OPS@SKYGROUND.COM" 
                            />
                         </div>
                      </div>
                      <div className="space-y-2">
                         <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400">Subject / Training Module</label>
                         <select 
                           value={formData.subject}
                           onChange={(e) => setFormData({...formData, subject: e.target.value})}
                           className="w-full bg-[#f2f2f2] border-none p-4 text-[11px] font-black uppercase tracking-widest outline-none focus:ring-1 focus:ring-norwegian-red transition-all appearance-none"
                         >
                            <option>TECHNICAL SUPPORT</option>
                            <option>SUBSCRIPTION & BILLING</option>
                            <option>ATPL GROUND SCHOOL</option>
                            <option>CPL/PPL MODULES</option>
                            <option>SIMULATOR HUB</option>
                         </select>
                      </div>
                      <div className="space-y-2">
                         <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400">Message / Issue Description</label>
                         <textarea 
                           required
                           rows={6} 
                           value={formData.message}
                           onChange={(e) => setFormData({...formData, message: e.target.value})}
                           className="w-full bg-[#f2f2f2] border-none p-4 text-[11px] font-black uppercase tracking-widest outline-none focus:ring-1 focus:ring-norwegian-red transition-all" 
                           placeholder="DESCRIBE YOUR ISSUE IN DETAIL..." 
                         />
                      </div>
                      <button 
                        disabled={status === "loading"}
                        className="h-16 px-12 bg-norwegian-navy text-white text-[11px] font-black uppercase tracking-widest hover:bg-norwegian-red transition-all flex items-center justify-center gap-4 w-full md:w-auto disabled:opacity-50"
                      >
                         {status === "loading" ? <RefreshCw className="animate-spin" size={14} /> : <>Submit Case <Send size={14} /></>}
                      </button>
                   </form>
                 )}
              </div>
              <div className="space-y-12">
                 <div>
                    <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-8 block">Global HQ</span>
                    <div className="space-y-8">
                       {[
                         { icon: MapPin, title: "Operations Hub", desc: "Fornebuveien 1, 1366 Lysaker, Oslo, Norway" },
                         { icon: Mail, title: "Support Email", desc: "support@skygroundatpl.com" },
                         { icon: Phone, title: "Operational Line", desc: "+47 21 00 00 00" },
                         { icon: Clock, title: "Response Time", desc: "Average < 2 Hours (24/7)" }
                       ].map((item, i) => (
                         <div key={i} className="flex gap-6 p-8 border border-zinc-100 hover:border-norwegian-red transition-all group">
                            <item.icon size={24} className="text-norwegian-red shrink-0" />
                            <div>
                               <h4 className="text-[12px] font-black uppercase tracking-widest text-norwegian-navy mb-1">{item.title}</h4>
                               <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed">{item.desc}</p>
                            </div>
                         </div>
                       ))}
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
