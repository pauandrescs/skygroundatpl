"use client";

import { User, School, BookOpenCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

export function ForYou() {
  const categories = [
    {
      icon: User,
      title: "For Students",
      description: "Take control of your ATPL journey with tools specifically designed for EASA exam success.",
      link: "/register",
      action: "Start now"
    },
    {
      icon: School,
      title: "For Academies",
      description: "Digitalize your flight school and monitor the progress of all your cadets in real-time.",
      link: "/register",
      action: "Register academy"
    },
    {
      icon: BookOpenCheck,
      title: "For Instructors",
      description: "Create custom missions and assign specific question banks for your ground school classes.",
      link: "/register",
      action: "Instructor access"
    }
  ];

  return (
    <section className="py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border border-zinc-100 divide-y lg:divide-y-0 lg:divide-x divide-zinc-100">
          {categories.map((cat, i) => (
            <div key={i} className="p-12 hover:bg-zinc-50 transition-all group border-b lg:border-b-0 border-zinc-100">
              {/* Robust Icon Container */}
              <div className="mb-8 h-14 w-14 bg-norwegian-navy group-hover:bg-norwegian-red flex items-center justify-center text-white shadow-lg transition-all duration-300">
                <cat.icon size={28} />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tighter text-norwegian-navy mb-4 group-hover:text-norwegian-red transition-colors">
                {cat.title}
              </h3>
              <p className="text-sm font-medium text-zinc-400 uppercase tracking-widest leading-relaxed mb-8 h-20">
                {cat.description}
              </p>
              <Link 
                href={cat.link} 
                className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-norwegian-red group-hover:gap-6 transition-all"
              >
                {cat.action} <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
