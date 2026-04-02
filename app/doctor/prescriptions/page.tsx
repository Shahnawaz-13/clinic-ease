import { Search, ArrowRight, FileText, Menu } from "lucide-react";
import Link from "next/link";

export default function DoctorPrescriptions() {
  return (
    <main className="md:ml-64 relative overflow-x-hidden min-h-screen">
      {/* Top Navigation */}
      <header className="flex justify-between items-center w-full px-6 py-4 sticky top-0 z-50 bg-[#0a0a12]/80 backdrop-blur-md border-b border-[#ff2d78]/30 shadow-[0_0_15px_rgba(255,45,120,0.1)]">
        <div className="flex items-center gap-4">
          <Menu className="md:hidden text-secondary w-6 h-6" />
          <span className="text-2xl font-black text-[#ff2d78] drop-shadow-[0_0_8px_rgba(255,45,120,0.8)] font-headline tracking-tight">ClinicEase</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex gap-6">
             <Link href="/" className="text-slate-400 hover:text-[#ff2d78] transition-colors font-headline font-bold tracking-tight text-sm">Home</Link>
            <Link href="/appointments/book" className="text-slate-400 hover:text-[#ff2d78] transition-colors font-headline font-bold tracking-tight text-sm">Find a Doctor</Link>
            <Link href="/doctor/dashboard" className="text-[#00ffcc] drop-shadow-[0_0_5px_rgba(0,255,204,0.6)] border-b-2 border-[#00ffcc] pb-1 font-headline font-bold tracking-tight text-sm">Dashboard</Link>
          </div>
        </div>
      </header>

      <div className="p-6 md:p-10 max-w-7xl mx-auto relative z-10 w-full">
        {/* Prescription Management Widget */}
        <div className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden mt-6">
          <div className="px-6 py-5 border-b border-outline-variant flex flex-col md:flex-row justify-between items-center gap-4 bg-surface-container-high">
            <div className="flex items-center gap-3">
              <FileText className="text-primary w-6 h-6" />
              <h3 className="font-headline font-bold text-xl text-on-surface">Prescription Management</h3>
            </div>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
              <input className="w-full bg-background border border-outline-variant rounded-lg pl-10 pr-4 py-2 text-xs text-on-surface focus:border-secondary focus:ring-1 focus:ring-secondary transition-all outline-none placeholder:text-slate-600" placeholder="Search patient or prescription..." type="text"/>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-surface-variant/50">
                <tr>
                  <th className="px-6 py-3 text-[10px] font-label text-slate-500 uppercase tracking-widest">Patient Name</th>
                  <th className="px-6 py-3 text-[10px] font-label text-slate-500 uppercase tracking-widest">Date</th>
                  <th className="px-6 py-3 text-[10px] font-label text-slate-500 uppercase tracking-widest">Status</th>
                  <th className="px-6 py-3 text-[10px] font-label text-slate-500 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20">
                <tr className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-xs">HK</div>
                      <span className="text-sm font-bold text-on-surface">Hina Kawamoto</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-400 font-label">Oct 24, 2024</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] bg-secondary/10 text-secondary border border-secondary/30">Digital Ready</span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button className="px-3 py-1.5 text-[10px] font-bold border border-secondary/50 text-secondary rounded hover:bg-secondary/10 transition-all">VIEW UPLOAD</button>
                    <button className="px-3 py-1.5 text-[10px] font-bold bg-primary/10 border border-primary/50 text-primary rounded hover:bg-primary/20 transition-all shadow-[0_0_8px_rgba(255,45,120,0.2)]">UPLOAD NEW</button>
                  </td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">KT</div>
                      <span className="text-sm font-bold text-on-surface">Kenji Tanaka</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-400 font-label">Oct 23, 2024</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] bg-tertiary/10 text-tertiary border border-tertiary/30">Pending Review</span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button className="px-3 py-1.5 text-[10px] font-bold border border-secondary/50 text-secondary rounded hover:bg-secondary/10 transition-all">VIEW UPLOAD</button>
                    <button className="px-3 py-1.5 text-[10px] font-bold bg-primary/10 border border-primary/50 text-primary rounded hover:bg-primary/20 transition-all shadow-[0_0_8px_rgba(255,45,120,0.2)]">UPLOAD NEW</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="px-6 py-4 bg-surface-container-low border-t border-outline-variant flex justify-center">
            <button className="text-[10px] font-label text-slate-500 hover:text-secondary flex items-center gap-2 tracking-widest transition-colors uppercase">
                  View all prescriptions <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </main>
  );
}
