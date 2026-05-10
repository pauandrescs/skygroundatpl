"use client";

import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  CheckCircle2,
  AlertCircle,
  Clock,
  Zap,
  Shield,
  Globe,
  Server,
  Activity,
} from "lucide-react";

export default function StatusPage() {
  const services = [
    { name: "Core Training Engine", status: "Operational", uptime: "99.99%" },
    { name: "Question Bank DB", status: "Operational", uptime: "99.98%" },
    { name: "Simulator Hub (Beta)", status: "Operational", uptime: "98.5%" },
    { name: "Progress Sync API", status: "Operational", uptime: "100%" },
    { name: "Identity & Auth", status: "Operational", uptime: "100%" },
    { name: "Mobile App Gateway", status: "Operational", uptime: "99.99%" },
  ];

  return (
    <main className="bg-white min-h-screen">
      <Navbar />

      <PageHero
        subtitle="Operational Reliability"
        title="System"
        accent="Status."
        description="Real-time monitoring of SkyGround's technical infrastructure. Engineering 24/7 mission-critical availability for global flight training."
      />

      {/* Global Status Banner */}
      <section className="py-12 px-6 bg-white -mt-12 relative z-10">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-[#10b981] p-8 flex items-center justify-between shadow-2xl border border-white/10 text-white">
            <div className="flex items-center gap-6">
              <div className="h-12 w-12 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
                <CheckCircle2 size={28} />
              </div>
              <div>
                <p className="text-[14px] font-black uppercase tracking-widest">
                  All Systems Operational
                </p>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] opacity-60">
                  Verified 2 minutes ago
                </p>
              </div>
            </div>
            <div className="hidden md:flex gap-12">
              <div className="text-center">
                <p className="text-xl font-black mb-1">99.99%</p>
                <p className="text-[8px] font-bold uppercase tracking-[0.3em] opacity-60">
                  Last 30 Days
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-16">
            <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-4 block">
              Infrastructure Health
            </span>
            <h2 className="text-4xl font-black uppercase tracking-tighter text-norwegian-navy">
              Core Services.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-100 border border-zinc-100">
            {services.map((service, i) => (
              <div
                key={i}
                className="bg-white p-12 hover:bg-zinc-50 transition-all group"
              >
                <div className="flex justify-between items-center mb-8">
                  <div className="h-10 w-10 bg-norwegian-navy text-white flex items-center justify-center rounded-sm">
                    <Server size={20} />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 bg-[#10b981] rounded-full animate-pulse" />
                    <span className="text-[9px] font-black uppercase tracking-widest text-[#10b981]">
                      {service.status}
                    </span>
                  </div>
                </div>
                <h3 className="text-[14px] font-black uppercase tracking-widest text-norwegian-navy mb-4">
                  {service.name}
                </h3>
                <div className="flex justify-between items-end">
                  <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">
                    Uptime Index
                  </p>
                  <p className="text-xl font-black text-norwegian-navy">
                    {service.uptime}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Incident History */}
      <section className="py-24 px-6 bg-[#f2f2f2] border-y border-zinc-200">
        <div className="container mx-auto max-w-4xl">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-norwegian-red mb-4 block">
                Operational Logs
              </span>
              <h2 className="text-4xl font-black uppercase tracking-tighter text-norwegian-navy">
                Incident History.
              </h2>
            </div>
            <Activity size={32} className="text-zinc-200" />
          </div>
          <div className="space-y-6">
            {[
              {
                date: "May 08, 2026",
                title: "Scheduled Maintenance",
                desc: "Question Bank database optimization completed successfully. Duration: 15 minutes.",
                status: "Resolved",
              },
              {
                date: "Apr 24, 2026",
                title: "API Latency Spike",
                desc: "Temporary latency spike in Northern European region resolved by load balancer adjustment.",
                status: "Resolved",
              },
              {
                date: "Apr 12, 2026",
                title: "Progress Sync Lag",
                desc: "Minor delay in progress synchronization for mobile users due to AWS regional outage.",
                status: "Resolved",
              },
            ].map((incident, i) => (
              <div
                key={i}
                className="p-10 bg-white border border-zinc-100 flex flex-col md:flex-row justify-between gap-8 group"
              >
                <div>
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-400 mb-2 block">
                    {incident.date}
                  </span>
                  <h4 className="text-[13px] font-black uppercase tracking-widest text-norwegian-navy mb-2">
                    {incident.title}
                  </h4>
                  <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-widest leading-relaxed max-w-xl">
                    {incident.desc}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#10b981]" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#10b981]">
                    {incident.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
