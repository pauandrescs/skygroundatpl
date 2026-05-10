"use client";

import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  tag?: string;
}

export function FeatureCard({ icon: Icon, title, description, tag }: FeatureCardProps) {
  return (
    <div className="card-boarding p-8 flex flex-col h-full group">
      <div className="flex items-start justify-between mb-8">
        <div className="bg-[#D71921]/5 p-4 rounded-sm group-hover:bg-[#D71921] transition-colors">
          <Icon className="h-8 w-8 text-[#D71921] group-hover:text-white transition-colors" />
        </div>
        {tag && (
          <span className="bg-[#001D3D] text-white text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-sm">
            {tag}
          </span>
        )}
      </div>
      
      <h3 className="text-xl font-black uppercase tracking-tighter mb-4 leading-none">
        {title}
      </h3>
      
      <p className="text-xs font-bold text-[#4A4A4A] uppercase tracking-widest leading-relaxed mt-auto">
        {description}
      </p>

      <div className="mt-8 pt-6 border-t border-[#F2F2F2] flex items-center justify-between">
        <span className="text-[10px] font-black uppercase tracking-widest text-[#D71921]">Read Specifications</span>
        <div className="h-4 w-4 bg-[#F2F2F2] rounded-full"></div>
      </div>
    </div>
  );
}
