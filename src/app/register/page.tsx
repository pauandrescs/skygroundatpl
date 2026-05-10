"use client";

import { useState } from "react";
import { Building2, Mail, Lock, User, ArrowRight, Loader2, Plane, CheckCircle2, Globe, Shield } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    academyName: "",
    academySlug: "",
    fullName: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // 1. Create Academy
      const { data: academy, error: academyError } = await supabase
        .from('academies')
        .insert([
          { 
            name: formData.academyName, 
            slug: formData.academySlug.toLowerCase().replace(/\s+/g, '-'),
            contact_email: formData.email 
          }
        ])
        .select()
        .single();

      if (academyError) throw academyError;

      // 2. Sign Up User
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            full_name: formData.fullName,
          }
        }
      });

      if (authError) throw authError;

      if (authData.user) {
        // 3. Link Profile to Academy as Admin
        const { error: profileError } = await supabase
          .from('profiles')
          .update({
            academy_id: academy.id,
            role: 'admin',
          })
          .eq('id', authData.user.id);

        if (profileError) throw profileError;
      }

      setSuccess(true);
    } catch (err: any) {
      console.error("Registration error:", err);
      setError(err.message || "An error occurred during academy deployment.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#F2F2F2] flex items-center justify-center p-6 text-center">
        <div className="card-boarding p-12 max-w-md animate-in fade-in zoom-in duration-500 shadow-2xl">
          <div className="h-20 w-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10 text-emerald-500" />
          </div>
          <h1 className="text-3xl font-black uppercase tracking-tighter mb-4">Node Active</h1>
          <p className="text-xs font-bold text-[#4A4A4A] uppercase tracking-widest leading-relaxed mb-8">
            Your flight school has been officially registered in the SkyGround network. 
            Confirm your identity via email to begin operations.
          </p>
          <Link href="http://localhost:3001/login" className="btn-norwegian-primary w-full justify-center">
            Go to Flight Deck
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F2F2F2] flex flex-col">
      <nav className="nav-red-block flex items-center px-6 md:px-12">
        <Link href="/" className="flex items-center gap-2">
          <Plane className="h-8 w-8 text-white" />
          <span className="text-xl font-black uppercase tracking-tighter">SkyGround</span>
        </Link>
      </nav>

      <main className="flex-1 flex items-center justify-center p-6 py-20">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-5 card-boarding shadow-2xl overflow-hidden bg-white">
          
          {/* INFO PANEL */}
          <div className="lg:col-span-2 bg-[#001D3D] p-10 text-white flex flex-col justify-between">
             <div>
                <div className="h-1 w-12 bg-[#D71921] mb-8"></div>
                <h1 className="text-3xl font-black uppercase tracking-tighter leading-none mb-6">
                  Deploy Your <br />
                  Institutional <br />
                  Node.
                </h1>
                <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest leading-relaxed">
                  Join the global network of elite flight academies using SkyGround technology.
                </p>
             </div>

             <div className="space-y-6">
                <div className="flex items-center gap-4">
                   <Globe className="h-5 w-5 text-[#D71921]" />
                   <p className="text-[10px] font-black uppercase tracking-[0.2em]">Global Connectivity</p>
                </div>
                <div className="flex items-center gap-4">
                   <Shield className="h-5 w-5 text-[#D71921]" />
                   <p className="text-[10px] font-black uppercase tracking-[0.2em]">Data Sovereignty</p>
                </div>
             </div>
          </div>

          {/* FORM PANEL */}
          <form onSubmit={handleRegister} className="lg:col-span-3 p-10 space-y-8">
            {error && (
              <div className="p-4 bg-red-50 border border-red-100 text-[#D71921] text-[10px] font-black uppercase tracking-widest rounded flex items-center gap-3">
                <Loader2 className="h-4 w-4 animate-spin" />
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-4">
                  <p className="label-red">1. Academy Details</p>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#4A4A4A]">School Name</label>
                    <input
                      required
                      name="academyName"
                      value={formData.academyName}
                      onChange={handleChange}
                      placeholder="SKYWAY SCHOOL"
                      className="w-full border-b-2 border-[#F2F2F2] py-2 text-xs font-black uppercase outline-none focus:border-[#D71921] transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#4A4A4A]">Academy Slug</label>
                    <input
                      required
                      name="academySlug"
                      value={formData.academySlug}
                      onChange={handleChange}
                      placeholder="skyway-atpl"
                      className="w-full border-b-2 border-[#F2F2F2] py-2 text-xs font-black uppercase outline-none focus:border-[#D71921] transition-colors"
                    />
                  </div>
               </div>

               <div className="space-y-4">
                  <p className="label-red">2. Administrator</p>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#4A4A4A]">Full Name</label>
                    <input
                      required
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="CAPTAIN NAME"
                      className="w-full border-b-2 border-[#F2F2F2] py-2 text-xs font-black uppercase outline-none focus:border-[#D71921] transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#4A4A4A]">Work Email</label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="ADMIN@SCHOOL.COM"
                      className="w-full border-b-2 border-[#F2F2F2] py-2 text-xs font-black uppercase outline-none focus:border-[#D71921] transition-colors"
                    />
                  </div>
               </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-[#4A4A4A]">Secure Password</label>
              <input
                required
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••••••"
                className="w-full border-b-2 border-[#F2F2F2] py-2 text-xs font-black uppercase outline-none focus:border-[#D71921] transition-colors"
              />
            </div>

            <div className="pt-6">
               <button
                 type="submit"
                 disabled={loading}
                 className="btn-norwegian-primary w-full flex items-center justify-center gap-3"
               >
                 {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Deploy Institutional Node"}
                 <ArrowRight className="h-5 w-5" />
               </button>
            </div>

            <p className="text-center text-[9px] font-bold text-[#4A4A4A] uppercase tracking-[0.2em]">
              Already registered? <Link href="http://localhost:3001/login" className="text-[#D71921] hover:underline">Access Hub</Link>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
}
