"use client";

import { User, Menu, ChevronDown, Globe } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 z-50 w-full transition-all duration-300 ${
      scrolled ? "bg-white/90 backdrop-blur-md h-16 border-b border-zinc-100 shadow-sm" : "bg-white h-20"
    }`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between w-full h-full px-6">
        
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-10 w-10 flex items-center justify-center overflow-hidden">
            <Image 
              src="/images/logo.png" 
              alt="SkyGround Logo" 
              width={40} 
              height={40} 
              className="object-contain"
              priority
            />
          </div>
          <span className="text-xl font-black uppercase tracking-tighter text-norwegian-navy">
            SkyGround <span className="text-norwegian-red">ATPL</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">
          {[
            { name: "Training", href: "/training" },
            { name: "Syllabus", href: "/syllabus" },
            { name: "Academies", href: "/academies" },
            { name: "Pricing", href: "/pricing" }
          ].map((item) => (
            <Link 
              key={item.name} 
              href={item.href} 
              className="group flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 hover:text-norwegian-navy transition-colors"
            >
              {item.name}
              <ChevronDown size={10} className="group-hover:text-norwegian-red transition-colors" />
            </Link>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-6 border-r border-zinc-100 pr-6">
            <Link 
              href="https://app.skygroundatpl.com/login" 
              className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.15em] text-norwegian-navy hover:text-norwegian-red transition-colors"
            >
              <User size={14} /> 
              Login
            </Link>
          </div>
          
          <Link 
            href="https://app.skygroundatpl.com/register" 
            className="h-10 px-6 bg-norwegian-red text-white flex items-center justify-center text-[10px] font-black uppercase tracking-widest hover:bg-norwegian-navy transition-all rounded-sm shadow-md shadow-norwegian-red/10 active:scale-95"
          >
            Get Started
          </Link>
          
          <button className="lg:hidden text-norwegian-navy p-2">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
}
