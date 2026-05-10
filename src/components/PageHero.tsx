"use client";

import { motion } from "framer-motion";

interface PageHeroProps {
  subtitle: string;
  title: string;
  description: string;
  accent?: string;
}

export function PageHero({ subtitle, title, description, accent }: PageHeroProps) {
  return (
    <section className="relative pt-40 pb-24 px-6 bg-norwegian-navy overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>
      
      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[11px] font-black uppercase tracking-[0.4em] text-norwegian-red mb-6 block"
          >
            {subtitle}
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-white leading-[0.85] mb-10"
          >
            {title} {accent && <span className="text-norwegian-red">{accent}</span>}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl font-medium text-white/50 uppercase tracking-tight max-w-2xl leading-relaxed"
          >
            {description}
          </motion.p>
        </div>
      </div>

      {/* Industrial Accent */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-norwegian-red via-norwegian-red/20 to-transparent" />
    </section>
  );
}
