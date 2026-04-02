import Link from "next/link";
import Image from "next/image";
import { User, Calendar, ShieldAlert, FileText, Settings } from "lucide-react";
import { DashboardFooter } from "@/components/DashboardFooter";

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-on-surface">
      <div className="fixed inset-0 z-50 opacity-[0.03] pointer-events-none" style={{
        background: "linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))",
        backgroundSize: "100% 2px, 3px 100%"
      }}></div>
      
      {/* SideNavBar */}
      <nav className="h-screen w-64 fixed left-0 top-0 bg-[#0a0a12] border-r border-[#00ffcc]/20 shadow-[5px_0_15px_rgba(0,255,204,0.05)] flex flex-col pt-20 pb-6 px-4 z-40 hidden md:flex">
        <div className="mb-10 px-4">
          <h1 className="text-xl font-bold text-[#ff2d78] font-headline tracking-tight neon-text-primary">ClinicEase</h1>
          <p className="font-label text-[10px] uppercase tracking-[0.2em] text-slate-500 mt-1">Role-Based Access</p>
        </div>
        
        <div className="flex flex-col gap-2 flex-1">
          <Link href="/patient/dashboard" className="bg-[#00ffcc]/10 text-[#00ffcc] border-r-4 border-[#00ffcc] shadow-[inset_0_0_10px_rgba(0,255,204,0.2)] flex items-center gap-3 px-4 py-3 font-label text-sm uppercase tracking-wider transition-all duration-200">
            <User className="w-5 h-5" />
            <span>Patient Portal</span>
          </Link>
          <Link href="/patient/prescriptions" className="text-slate-500 hover:text-[#00ffcc] hover:bg-white/5 flex items-center gap-3 px-4 py-3 font-label text-sm uppercase tracking-wider transition-all duration-200 group">
            <FileText className="w-5 h-5 group-hover:translate-x-1 duration-200" />
            <span>Prescriptions</span>
          </Link>
          <Link href="/appointments/book" className="text-slate-500 hover:text-[#00ffcc] hover:bg-white/5 flex items-center gap-3 px-4 py-3 font-label text-sm uppercase tracking-wider transition-all duration-200 group">
            <Calendar className="w-5 h-5 group-hover:translate-x-1 duration-200" />
            <span>Book Appt</span>
          </Link>
          <Link href="#" className="text-slate-500 hover:text-[#00ffcc] hover:bg-white/5 flex items-center gap-3 px-4 py-3 font-label text-sm uppercase tracking-wider transition-all duration-200 group mt-auto">
            <Settings className="w-5 h-5 group-hover:translate-x-1 duration-200" />
            <span>Settings</span>
          </Link>
        </div>
        
        <div className="mt-8 pt-6 border-t border-[#00ffcc]/10 px-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border border-primary overflow-hidden relative shrink-0">
            <Image 
              alt="User Profile" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3pYLukrLhRFxvPsBozoNzC_VQaDyTHdDUohIIkOKKxANguuJCYBigpyTZsN4fAXG38x4DfKsKuFPFJdSaqw0D2E2FbfBp0VcGw-iLQ7WpNz0e3GSDU41DPN9xb3uHIfCRZlEY1SYLHNVBSyiaYOjN3D62zwPyk0cGW_0syJ6nCPu57PDZwQWNkSTUS3Vejv8aV_EX5kdm6RayY-sS-tlcH2QPlbCObZ35j3e6B_CANpBH3tUjH0AS0vB8GIj78JaSJi_vRzu5KCcb"
              fill
              className="object-cover"
              sizes="40px"
            />
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-on-surface truncate">Alex Sterling</p>
            <p className="text-[10px] text-slate-500">Premium Patient</p>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      {children}
      
      <DashboardFooter />
    </div>
  );
}
