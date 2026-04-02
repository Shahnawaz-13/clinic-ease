import Link from "next/link";
import { Search } from "lucide-react";

export function Navbar() {
  return (
    <nav className="flex justify-between items-center w-full px-6 py-4 sticky top-0 z-50 bg-[#0a0a12]/80 backdrop-blur-md border-b border-[#ff2d78]/30 shadow-[0_0_15px_rgba(255,45,120,0.1)]">
      <Link href="/" className="text-2xl font-black text-[#ff2d78] drop-shadow-[0_0_8px_rgba(255,45,120,0.8)] font-headline">
        ClinicEase
      </Link>
      
      <div className="hidden md:flex items-center space-x-8 font-headline font-bold tracking-tight">
        <Link href="/" className="text-[#00ffcc] drop-shadow-[0_0_5px_rgba(0,255,204,0.6)] border-b-2 border-[#00ffcc] pb-1 transition-all duration-300 ease-in-out active:scale-95">
          Home
        </Link>
        <Link href="/appointments/book" className="text-slate-400 hover:text-[#ff2d78] transition-colors duration-300 ease-in-out active:scale-95">
          Find a Doctor
        </Link>
        <Link href="/patient/dashboard" className="text-slate-400 hover:text-[#ff2d78] transition-colors duration-300 ease-in-out active:scale-95">
          Dashboard
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <Link href="/login" className="px-6 py-2 border border-[#ff2d78]/50 text-[#ff2d78] font-headline font-bold hover:bg-[#ff2d78]/10 hover:shadow-[0_0_12px_rgba(255,45,120,0.3)] transition-all duration-300 ease-in-out active:scale-95 block">
          Sign In
        </Link>
      </div>
    </nav>
  );
}
