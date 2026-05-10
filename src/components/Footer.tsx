"use client";

import { Plane, Mail, ChevronUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
);

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
);

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
);

const YoutubeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
);


export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#001d3d] text-white pt-16 pb-8 px-6 border-t border-white/5">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand & App */}
          <div className="col-span-2 lg:col-span-1 space-y-6">
            <div className="flex flex-col gap-4">
              <Image src="/images/logo.png" alt="logo" width={60} height={60} className="object-contain opacity-80"/>
              <span className="text-lg font-black uppercase tracking-tighter">
                SkyGround <span className="text-[#d71921]">ATPL</span>
              </span>
            </div>
            <p className="text-[11px] font-medium leading-relaxed text-zinc-500 max-w-xs uppercase tracking-wider">
              The professional digital backbone for EASA & FAA flight training operations.
            </p>
            <div className="space-y-3">
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-400">Download the App</p>
              <div className="flex flex-wrap gap-2">
                <div className="h-8 w-24 bg-white/5 border border-white/10 rounded flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
                  <span className="text-[8px] font-black uppercase tracking-tighter">App Store</span>
                </div>
                <div className="h-8 w-24 bg-white/5 border border-white/10 rounded flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
                  <span className="text-[8px] font-black uppercase tracking-tighter">Play Store</span>
                </div>
              </div>
            </div>
          </div>

          {/* Training */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-6 text-zinc-200">Training</h4>
            <ul className="space-y-3">
              {[
                { name: 'ATPL Ground School', href: '/training/atpl' },
                { name: 'CPL Modules', href: '/training/cpl' },
                { name: 'PPL Preparation', href: '/training/ppl' },
                { name: 'Instrument Rating', href: '/training/ir' },
                { name: 'Multi-Engine', href: '/training/me' },
                { name: 'Type Rating Prep', href: '/training/type-rating' },
                { name: 'Full Catalog', href: '/training' }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 hover:text-white hover:underline underline-offset-4 transition-all">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-6 text-zinc-200">Tools</h4>
            <ul className="space-y-3">
              {[
                { name: 'Question Bank', href: '/tools/question-bank' },
                { name: 'Progress Tracker', href: '/tools/progress-tracker' },
                { name: 'Simulator Hub', href: '/tools/simulator-hub' },
                { name: 'Digital Logbook', href: '/tools/logbook' },
                { name: 'Flashcards', href: '/tools/flashcards' },
                { name: 'Performance Analytics', href: '/tools/analytics' }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 hover:text-white hover:underline underline-offset-4 transition-all">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Institutional */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-6 text-zinc-200">Company</h4>
            <ul className="space-y-3">
              {[
                { name: 'About SkyGround', href: '/company/about' },
                { name: 'Pricing & Plans', href: '/pricing' },
                { name: 'Academies Hub', href: '/academies' },
                { name: 'Careers', href: '/company/careers' },
                { name: 'Sustainability', href: '/company/sustainability' },
                { name: 'Media Relations', href: '/company/media' },
                { name: 'Partnerships', href: '/company/partnerships' }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 hover:text-white hover:underline underline-offset-4 transition-all">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-6 text-zinc-200">Support</h4>
            <ul className="space-y-3 mb-8">
              {[
                { name: 'Help Center', href: '/support/help' },
                { name: 'Contact Us', href: '/support/contact' },
                { name: 'System Status', href: '/support/status' },
                { name: 'FAQ', href: '/support/faq' }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 hover:text-white hover:underline underline-offset-4 transition-all">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/support/contact" className="flex items-center justify-center gap-2 w-full py-3 bg-[#d71921] text-white text-[9px] font-black uppercase tracking-[0.2em] hover:bg-white hover:text-[#001d3d] transition-all">
               Open Ticket
            </Link>
          </div>
        </div>


        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[9px] font-black uppercase tracking-[0.1em] text-zinc-600">
            <Link href="/legal/terms" className="hover:text-white">Terms</Link>
            <Link href="/legal/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/legal/cookies" className="hover:text-white">Cookies</Link>
            <Link href="/legal/sitemap" className="hover:text-white">Sitemap</Link>
            <Link href="/legal/accessibility" className="hover:text-white">Accessibility</Link>
          </div>

          <div className="flex items-center gap-6">
            <p className="text-[9px] font-black uppercase tracking-[0.15em] text-zinc-700">
              © 2026 SkyGround Systems ASA.
            </p>
            <button 
              onClick={scrollToTop}
              className="flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.2em] text-zinc-500 hover:text-white transition-colors group"
            >
              Back to top <ChevronUp size={12} className="group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
