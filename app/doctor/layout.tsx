import Link from "next/link";
import Image from "next/image";
import { User, Calendar, ShieldAlert, FileText, Settings } from "lucide-react";
import { DashboardFooter } from "@/components/DashboardFooter";

export default function DoctorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-on-surface">
      <div className="fixed inset-0 z-50 opacity-[0.03] pointer-events-none" style={{
        background: "linear-gradient(to bottom, transparent 50%, rgba(0, 255, 204, 0.02) 50%)",
        backgroundSize: "100% 4px"
      }}></div>
      
      {/* SideNavBar */}
      <nav className="h-screen w-64 fixed left-0 top-0 bg-[#0a0a12] border-r border-[#00ffcc]/20 shadow-[5px_0_15px_rgba(0,255,204,0.05)] flex flex-col pt-20 pb-6 px-4 z-40 hidden md:flex">
        <div className="mb-10 px-2">
          <h1 className="text-xl font-bold text-[#ff2d78] font-headline tracking-tighter neon-text-primary">ClinicEase</h1>
          <p className="font-label text-[10px] uppercase tracking-wider text-slate-500 mt-1">Role-Based Access</p>
        </div>
        
        <div className="flex flex-col gap-2 flex-1">
          <Link href="/doctor/dashboard" className="bg-[#00ffcc]/10 text-[#00ffcc] border-r-4 border-[#00ffcc] shadow-[inset_0_0_10px_rgba(0,255,204,0.2)] flex items-center gap-3 px-4 py-3 font-label text-sm uppercase tracking-wider transition-all duration-300">
            <Calendar className="w-5 h-5" />
            <span>Doctor Schedule</span>
          </Link>
          <Link href="/patient/dashboard" className="text-slate-500 hover:text-[#00ffcc] hover:bg-white/5 flex items-center gap-3 px-4 py-3 font-label text-sm uppercase tracking-wider transition-all duration-200 group">
            <User className="w-5 h-5 group-hover:translate-x-1 duration-200" />
            <span>Patient Portal</span>
          </Link>
          <Link href="/doctor/prescriptions" className="text-slate-500 hover:text-[#00ffcc] hover:bg-white/5 flex items-center gap-3 px-4 py-3 font-label text-sm uppercase tracking-wider transition-all duration-200 group">
            <FileText className="w-5 h-5 group-hover:translate-x-1 duration-200" />
            <span>Medical Records</span>
          </Link>
          <Link href="/admin/dashboard" className="text-slate-500 hover:text-[#00ffcc] hover:bg-white/5 flex items-center gap-3 px-4 py-3 font-label text-sm uppercase tracking-wider transition-all duration-200 group">
            <ShieldAlert className="w-5 h-5 group-hover:translate-x-1 duration-200" />
            <span>Admin Panel</span>
          </Link>
          <Link href="#" className="text-slate-500 hover:text-[#00ffcc] hover:bg-white/5 flex items-center gap-3 px-4 py-3 font-label text-sm uppercase tracking-wider transition-all duration-200 group mt-auto">
            <Settings className="w-5 h-5 group-hover:translate-x-1 duration-200" />
            <span>Settings</span>
          </Link>
        </div>
        
        <div className="mt-auto pt-6 border-t border-outline-variant flex items-center gap-3 px-2">
           <div className="w-10 h-10 rounded-full border border-secondary/30 overflow-hidden relative shrink-0">
            <Image 
              alt="Doctor Profile" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDV7gLInv068PJfe793p_EuYWIijKUrNluyvu5W8_SRxKCvUnsqqoyfPQL2EMVUhUtEBXYXV6dkGW_qid-qIyJZNiVFLhjwKqXHRdE7-G3XzZ7cb7FMZ0yJyIIUbVb1nd3CU7cwUdo9WBXwemtNdG701DjQP5WHXdo-Bsoah2jxp7dtDfGhfIykiTPtg5mUQrjUYCBbL77poXKfUh-cW0AsNG0jlYW7UeLrDndf0412fU0LKvGYoeYwES4qK2hS_p-eUAQ-EPoUQlUP"
              fill
              className="object-cover"
              sizes="40px"
            />
          </div>
          <div>
            <p className="text-xs font-bold text-on-surface">Dr. Arisaka</p>
            <p className="text-[10px] text-secondary neon-text-secondary">Neurologist</p>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      {children}
      
      {/* Floating Action Button */}
      <button className="fixed bottom-6 right-6 w-14 h-14 bg-surface border border-primary/50 text-primary rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,45,120,0.4)] hover:scale-110 active:scale-95 transition-all z-50 group md:hidden">
        <span className="material-symbols-outlined text-3xl group-hover:neon-text-primary">+</span>
      </button>

      <DashboardFooter />
    </div>
  );
}
