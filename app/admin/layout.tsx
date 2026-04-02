import Link from "next/link";
import Image from "next/image";
import { User, Calendar, ShieldAlert, FileText, Settings, Search } from "lucide-react";
import { DashboardFooter } from "@/components/DashboardFooter";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-on-background relative overflow-hidden">
      {/* Background Abstract Elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-20 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[150px]"></div>
      </div>
      
      {/* TopNavBar Shell */}
      <header className="flex justify-between items-center w-full px-6 py-4 sticky top-0 z-50 bg-[#0a0a12]/80 backdrop-blur-md border-b border-[#ff2d78]/30 shadow-[0_0_15px_rgba(255,45,120,0.1)]">
        <div className="flex items-center gap-8">
          <span className="text-2xl font-black text-[#ff2d78] drop-shadow-[0_0_8px_rgba(255,45,120,0.8)] font-headline tracking-tight">ClinicEase</span>
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-slate-400 hover:text-[#ff2d78] transition-colors font-headline font-bold tracking-tight">Home</Link>
            <Link href="/appointments/book" className="text-slate-400 hover:text-[#ff2d78] transition-colors font-headline font-bold tracking-tight">Find a Doctor</Link>
            <Link href="/admin/dashboard" className="text-[#00ffcc] drop-shadow-[0_0_5px_rgba(0,255,204,0.6)] border-b-2 border-[#00ffcc] pb-1 font-headline font-bold tracking-tight">Dashboard</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative group hidden sm:block">
            <Search className="absolute left-3 top-2.5 text-slate-500 group-focus-within:text-secondary w-4 h-4" />
            <input className="bg-surface-container border-b border-outline-variant focus:border-secondary focus:ring-0 text-sm px-10 py-2 transition-all duration-300 w-64 outline-none placeholder:text-slate-500 text-on-surface" placeholder="Global Search..." type="text"/>
          </div>
          <button className="px-6 py-2 border border-primary/50 text-primary font-headline font-bold hover:bg-primary/10 transition-all duration-300 active:scale-95 shadow-[0_0_12px_rgba(255,45,120,0.3)] rounded-lg">Sign Out</button>
        </div>
      </header>

      <div className="flex w-full">
        {/* SideNavBar Shell */}
        <aside className="h-screen w-64 fixed left-0 top-0 bg-[#0a0a12] border-r border-[#00ffcc]/20 shadow-[5px_0_15px_rgba(0,255,204,0.05)] flex flex-col pt-20 pb-6 px-4 z-40 hidden md:flex">
          <div className="mb-8 px-2 mt-4">
            <p className="font-label text-xs uppercase tracking-wider text-slate-500 mb-1">Role-Based Access</p>
            <div className="flex items-center gap-3 mt-4">
              <div className="relative w-10 h-10 shrink-0">
                 <Image fill sizes="40px" className="rounded-full border border-secondary/30 object-cover" alt="Admin" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQ9vll8XSzcW-9KwB7CZBRLn-Z03jY1SE4W6W07c0ExjW8YjNgPjpb13NsECqxGa5zdVbilkJOG9a4c1XCeDKcg7IP451_sjeUebkOwKe2PNUGd_2QM3q2a0F8lTcMSl6v07lbrdccwMB4JB4QCmTqTIwEgoXfRwoa_2w7OwCGZpY4B_I4-KhUlGNzpiDmX_0lE8iDoqOc9JbxvK-LLp5IbG5mQWr9wDgVLpETnQ7t4NfU1840YtxMqxVmcWZoeOK56IHVOjWKtyeW"/>
              </div>
              <div>
                <h4 className="font-headline font-bold text-sm text-on-surface">Admin_Alpha</h4>
                <span className="text-[10px] bg-secondary/20 text-secondary px-1.5 py-0.5 rounded font-label border border-secondary/30">SUPERUSER</span>
              </div>
            </div>
          </div>
          
          <nav className="space-y-1">
            <Link href="/patient/dashboard" className="flex items-center gap-3 px-3 py-3 text-slate-500 hover:text-[#00ffcc] hover:bg-white/5 transition-all group font-label text-sm uppercase tracking-wider">
              <User className="w-5 h-5 group-hover:translate-x-1 duration-200" />
              <span>Patient Portal</span>
            </Link>
            <Link href="/doctor/dashboard" className="flex items-center gap-3 px-3 py-3 text-slate-500 hover:text-[#00ffcc] hover:bg-white/5 transition-all group font-label text-sm uppercase tracking-wider">
              <Calendar className="w-5 h-5 group-hover:translate-x-1 duration-200" />
              <span>Doctor Schedule</span>
            </Link>
             <Link href="/admin/dashboard" className="flex items-center gap-3 px-3 py-3 bg-[#00ffcc]/10 text-[#00ffcc] border-r-4 border-[#00ffcc] shadow-[inset_0_0_10px_rgba(0,255,204,0.2)] group font-label text-sm uppercase tracking-wider">
              <ShieldAlert className="w-5 h-5" />
              <span>Admin Panel</span>
            </Link>
            <Link href="/patient/prescriptions" className="flex items-center gap-3 px-3 py-3 text-slate-500 hover:text-[#00ffcc] hover:bg-white/5 transition-all group font-label text-sm uppercase tracking-wider">
              <FileText className="w-5 h-5 group-hover:translate-x-1 duration-200" />
              <span>Medical Records</span>
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3 py-3 text-slate-500 hover:text-[#00ffcc] hover:bg-white/5 transition-all group font-label text-sm uppercase tracking-wider">
              <Settings className="w-5 h-5 group-hover:translate-x-1 duration-200" />
              <span>Settings</span>
            </Link>
          </nav>

          <div className="mt-auto border-t border-outline-variant pt-4 px-2">
            <div className="p-3 bg-surface-variant/40 rounded-lg">
              <p className="text-[10px] text-slate-500 font-label mb-2">SERVER STATUS</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-secondary animate-pulse shadow-[0_0_8px_#00ffcc]"></div>
                <span className="text-xs font-mono text-secondary">TOKYO-S3-ACTIVE</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="w-full flex flex-col md:ml-64">
           {children}
           <DashboardFooter />
        </div>
      </div>
    </div>
  );
}
