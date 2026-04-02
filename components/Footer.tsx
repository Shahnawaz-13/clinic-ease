import Link from "next/link";
import { Rss, Globe, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0a0a12] border-t border-[#ffe04a]/20 w-full py-12 px-8 mt-24">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        <div className="space-y-6">
          <div className="font-headline font-bold text-[#ff2d78] text-2xl">ClinicEase</div>
          <p className="font-body text-xs text-slate-400 max-w-xs">
            Redefining the human biological experience through superior technological integration and specialist care.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="w-8 h-8 rounded-full border border-secondary/30 flex items-center justify-center text-secondary hover:bg-secondary/10 transition-colors">
              <Rss className="w-4 h-4" />
            </Link>
            <Link href="#" className="w-8 h-8 rounded-full border border-secondary/30 flex items-center justify-center text-secondary hover:bg-secondary/10 transition-colors">
              <Globe className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="font-label text-xs uppercase text-tertiary tracking-widest mb-6">Directory</div>
            <ul className="space-y-3 font-body text-xs text-slate-500">
              <li><Link href="/appointments/book" className="hover:text-[#00ffcc] transition-colors">Find a Doctor</Link></li>
              <li><Link href="#" className="hover:text-[#00ffcc] transition-colors">Medical Modules</Link></li>
              <li><Link href="#" className="hover:text-[#00ffcc] transition-colors">Neural Pricing</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <div className="font-label text-xs uppercase text-tertiary tracking-widest mb-6">Company</div>
            <ul className="space-y-3 font-body text-xs text-slate-500">
              <li><Link href="#" className="hover:text-[#00ffcc] transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-[#00ffcc] transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-[#00ffcc] transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-[#00ffcc] transition-colors">Help Center</Link></li>
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <div className="font-label text-xs uppercase text-tertiary tracking-widest mb-6">Newsletter</div>
          <p className="font-body text-xs text-slate-400">Receive bio-tech updates directly to your neural feed.</p>
          <div className="flex bg-surface-container border border-white/10 p-1">
            <input className="bg-transparent border-none focus:ring-0 outline-none text-xs w-full font-label px-2 text-on-surface" placeholder="EMAIL@NODE.NET" type="email"/>
            <button className="bg-tertiary text-on-tertiary p-2 hover:opacity-90 transition-opacity">
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="font-body text-xs text-slate-400 opacity-80 hover:opacity-100 transition-opacity">
          © 2024 ClinicEase. Powered by Electric Nightscape.
        </div>
        <div className="flex gap-6 font-label text-[10px] uppercase tracking-[0.2em] text-slate-600">
          <span>System Status: <span className="text-secondary">OPTIMAL</span></span>
          <span>Latency: <span className="text-secondary">4ms</span></span>
        </div>
      </div>
    </footer>
  );
}
