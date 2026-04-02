import Link from "next/link";
import { Share2, Headset, Bell } from "lucide-react";

export function DashboardFooter() {
  return (
    <footer className="md:ml-64 bg-[#0a0a12] border-t border-[#ffe04a]/20 py-12 px-8 mt-12 z-10 relative">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        <div className="space-y-4">
          <span className="font-headline font-bold text-[#ff2d78] text-2xl tracking-tighter neon-text-primary">ClinicEase</span>
          <p className="font-body text-xs text-slate-500 leading-relaxed max-w-xs">
            Next-generation medical concierge for the modern citizen. Secure, encrypted, and always available.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <h4 className="font-label text-on-surface text-xs uppercase tracking-[0.2em] mb-2">Navigation</h4>
          <div className="grid grid-cols-2 gap-2">
            <Link href="#" className="font-body text-xs text-slate-500 hover:text-[#00ffcc] transition-colors">Contact Us</Link>
            <Link href="#" className="font-body text-xs text-slate-500 hover:text-[#00ffcc] transition-colors">Privacy Policy</Link>
            <Link href="#" className="font-body text-xs text-slate-500 hover:text-[#00ffcc] transition-colors">Terms of Service</Link>
            <Link href="#" className="font-body text-xs text-slate-500 hover:text-[#00ffcc] transition-colors">Help Center</Link>
          </div>
        </div>
        <div className="flex flex-col items-start md:items-end gap-4">
          <div className="flex gap-4">
            <Share2 className="text-slate-500 hover:text-primary transition-all cursor-pointer w-5 h-5" />
            <Headset className="text-slate-500 hover:text-primary transition-all cursor-pointer w-5 h-5" />
            <Bell className="text-slate-500 hover:text-primary transition-all cursor-pointer w-5 h-5" />
          </div>
          <p className="font-body text-[10px] text-slate-500 uppercase tracking-widest md:text-right">
            © 2024 ClinicEase. <br/> Powered by <span className="text-tertiary">Electric Nightscape</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
