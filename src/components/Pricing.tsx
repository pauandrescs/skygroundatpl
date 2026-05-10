"use client";

import { Check, Mail, Info } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "Cadet",
      price: { monthly: "0", yearly: "0" },
      description: "Basic entry for student pilots beginning their ground school journey.",
      features: [
        "Access to 500 questions",
        "Limited Simulator access",
        "Digital Logbook",
        "Standard Analytics"
      ],
      cta: "Start Free",
      featured: false,
      contact: false
    },
    {
      name: "Captain",
      price: { monthly: "29.99", yearly: "26.99" },
      description: "Full operational capacity for serious ATPL examination preparation.",
      features: [
        "15,000+ ECQB Questions",
        "Unlimited Simulators",
        "AI Weak Point Detection",
        "Full Offline Support",
        "Verified Readiness Score",
        "Priority Support"
      ],
      cta: "Go Premium",
      featured: true,
      contact: false
    },
    {
      name: "Academy",
      price: { monthly: "Custom", yearly: "Custom" },
      description: "Enterprise infrastructure for flight schools and training centers.",
      features: [
        "Unlimited Student Licenses",
        "Instructor Dashboard",
        "Fleet-Wide Monitoring",
        "API Data Access",
        "Custom Exam Creation",
        "24/7 Dedicated Support"
      ],
      cta: "Talk to us",
      featured: false,
      contact: true
    }
  ];

  return (
    <section id="pricing" className="py-32 px-6 bg-white border-b border-zinc-100">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12">
          <div className="max-w-2xl">
            <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-6 block">
              Operational Rates
            </span>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-norwegian-navy leading-[0.85] mb-8">
              Flight Training <br /> <span className="text-norwegian-red">Plans.</span>
            </h2>
            <p className="text-lg font-medium text-zinc-500 uppercase tracking-tight leading-relaxed max-w-lg">
              Choose the plan that matches your training stage. Standardized pricing for the next generation of pilots.
            </p>
          </div>

          {/* Billing Toggle */}
          <div className="flex flex-col items-center lg:items-end gap-4">
             <div className="flex items-center p-1 bg-zinc-100 rounded-sm">
                <button 
                  onClick={() => setIsYearly(false)}
                  className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${
                    !isYearly ? "bg-white text-norwegian-navy shadow-sm" : "text-zinc-400 hover:text-zinc-600"
                  }`}
                >
                  Monthly
                </button>
                <button 
                  onClick={() => setIsYearly(true)}
                  className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${
                    isYearly ? "bg-white text-norwegian-navy shadow-sm" : "text-zinc-400 hover:text-zinc-600"
                  }`}
                >
                  Yearly
                </button>
             </div>
             <div className="flex items-center gap-2">
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-norwegian-red bg-norwegian-red/10 px-2 py-0.5 rounded-full">
                  10% Discount
                </span>
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-400 italic">
                  Annual Commitment
                </span>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={`relative p-12 flex flex-col rounded-sm transition-all duration-500 ${
                plan.featured 
                  ? "bg-white border-2 border-norwegian-red shadow-2xl shadow-red-600/5 z-10" 
                  : plan.contact
                    ? "bg-norwegian-navy text-white"
                    : "bg-zinc-50 border border-zinc-200"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-norwegian-red text-white px-5 py-1.5 text-[9px] font-black uppercase tracking-[0.3em] rounded-sm">
                  Recommended
                </div>
              )}

              <div className="mb-10">
                <h3 className={`text-2xl font-black uppercase tracking-tighter mb-4 ${
                  plan.contact ? "text-white" : plan.featured ? "text-norwegian-red" : "text-zinc-400"
                }`}>
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-2">
                  <span className={`text-6xl font-black tracking-tighter ${plan.contact ? "text-white" : "text-norwegian-navy"}`}>
                    {plan.price.monthly !== "Custom" && "€"}{isYearly ? plan.price.yearly : plan.price.monthly}
                  </span>
                  <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${plan.contact ? "text-white/40" : "text-zinc-400"}`}>
                    / Month
                  </span>
                </div>
                {isYearly && plan.price.monthly !== "0" && plan.price.monthly !== "Custom" && (
                   <p className="mt-2 text-[10px] font-bold text-norwegian-red uppercase tracking-widest">
                     €{(parseFloat(plan.price.yearly) * 12).toFixed(2)} Billed Yearly
                   </p>
                )}
              </div>

              <p className={`text-[13px] font-medium uppercase tracking-tight leading-relaxed mb-10 ${
                plan.contact ? "text-white/60" : "text-zinc-500"
              }`}>
                {plan.description}
              </p>

              <ul className="space-y-5 mb-12 flex-1">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-4">
                    <Check size={16} className={plan.contact ? "text-white/40" : plan.featured ? "text-norwegian-red" : "text-zinc-300"} />
                    <span className={`text-[11px] font-black uppercase tracking-widest ${plan.contact ? "text-white/80" : "text-norwegian-navy"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link 
                href={plan.contact ? "mailto:sales@skygroundatpl.com" : "/register"} 
                className={`h-14 flex items-center justify-center text-[11px] font-black uppercase tracking-widest transition-all rounded-sm ${
                  plan.contact 
                    ? "bg-white text-norwegian-navy hover:bg-norwegian-red hover:text-white"
                    : plan.featured
                      ? "bg-norwegian-red text-white hover:bg-norwegian-navy shadow-lg shadow-red-600/10"
                      : "border border-norwegian-navy text-norwegian-navy hover:bg-norwegian-navy hover:text-white"
                }`}
              >
                {plan.contact && <Mail size={14} className="mr-3" />}
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-20 py-10 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="flex items-center gap-4">
              <Info size={16} className="text-zinc-400" />
              <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">
                All prices exclude VAT. Academic licenses require verified instructor credentials.
              </p>
           </div>
           <div className="flex gap-8 items-center grayscale opacity-30">
              <div className="text-[10px] font-black uppercase tracking-[0.5em]">Standardized</div>
              <div className="text-[10px] font-black uppercase tracking-[0.5em]">Compliant</div>
              <div className="text-[10px] font-black uppercase tracking-[0.5em]">Verified</div>
           </div>
        </div>
      </div>
    </section>
  );
}
