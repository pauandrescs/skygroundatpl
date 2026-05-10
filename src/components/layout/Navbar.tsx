"use client";

import Link from "next/link";
import { Plane } from "lucide-react";

export function Navbar() {
  return (
    <nav className="nav-red-block sticky top-0 z-50 flex items-center justify-between px-6 md:px-12 shadow-lg">
      <div className="flex items-center gap-2">
        <Plane className="h-8 w-8 text-white" />
        <span className="text-xl font-black uppercase tracking-tighter">SkyGround</span>
      </div>
      
      <div className="hidden md:flex items-center gap-10">
        <Link href="#features" className="text-[11px] font-black uppercase tracking-widest hover:opacity-80 transition-opacity">Fleet Solutions</Link>
        <Link href="#academy" className="text-[11px] font-black uppercase tracking-widest hover:opacity-80 transition-opacity">Academies</Link>
        <Link href="#support" className="text-[11px] font-black uppercase tracking-widest hover:opacity-80 transition-opacity">Support</Link>
      </div>

      <div className="flex items-center gap-4">
        <Link href="http://localhost:3001/login" className="text-[11px] font-black uppercase tracking-widest border-b-2 border-white pb-1">Sign In</Link>
        <Link href="/register" className="bg-white text-[#D71921] px-6 py-2.5 rounded-sm text-[11px] font-black uppercase tracking-widest hover:bg-zinc-100 transition-colors">
          Join Now
        </Link>
      </div>
    </nav>
  );
}
