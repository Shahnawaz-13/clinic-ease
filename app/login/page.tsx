import Link from "next/link";
import Image from "next/image";
import { User, Stethoscope, ShieldAlert, Mail, Lock, Fingerprint } from "lucide-react";
import { Footer } from "@/components/Footer";

export default function Login() {
  return (
    <>
      <main className="relative min-h-screen flex items-center justify-center p-4 lg:p-0 overflow-x-hidden border-b border-[#ff2d78]/30">
        {/* Background Detail */}
        <div 
          className="fixed inset-0 z-0"
          style={{
            backgroundImage: "linear-gradient(rgba(0, 255, 204, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 204, 0.05) 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }}
        ></div>
        <div 
          className="fixed inset-0 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, transparent 50%, rgba(10, 10, 18, 0.5) 51%, transparent 51%)",
            backgroundSize: "100% 4px"
          }}
        ></div>
        <div className="fixed top-0 left-0 w-full h-full bg-gradient-to-tr from-background via-surface-container-lowest to-surface-container-low opacity-90 z-0"></div>
        
        {/* Auth Container */}
        <div className="relative z-20 w-full max-w-5xl bg-surface-container border border-outline/20 flex flex-col md:flex-row overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] mt-12 mb-12">
          
          {/* Left Side: Branding/Visual */}
          <div className="hidden md:flex md:w-5/12 bg-surface-container-highest relative flex-col justify-between p-10 overflow-hidden">
            <div className="absolute inset-0 opacity-40">
              <Image 
                alt="futuristic medical lab with glowing cyan holograms and neon pink diagnostics screens in a dark minimalist setting" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDggerXj09IF70y4K_Pm0OSn-F3spt4GLgZnKKfEUYJ1aNBHsApqnFFP3hTb2D_PclzD0i1FOJEvrgZEa8Rt9ZIH1thgm0VX779qF9kZUoL-QEClCn271pmddKsn3glN-cS02W4Kb_F_GjejPihc03ey-2dOtzw95FJ5lAHrLHQROnHJaGMHWN0nnFP0CBKrd-Zn9q2HyhASykHQtzhzin5w3TCzoK218i2ohKoGi04AGi2ru_KWhgWgp3cCRmvtUZuT4_w3zZvdswo"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-primary/20"></div>
            </div>
            
            <div className="relative">
              <h1 className="font-headline font-extrabold text-4xl text-primary neon-text-primary tracking-tighter">ClinicEase</h1>
              <p className="font-label text-secondary text-xs mt-2 uppercase tracking-widest">Next-Gen Medical Management</p>
            </div>
            
            <div className="relative space-y-6">
              <div className="p-4 bg-background/60 backdrop-blur-md border-l-2 border-primary">
                <p className="text-on-surface-variant text-sm font-medium italic">"Precision healthcare redefined for the digital age. Welcome to the frontier of medicine."</p>
              </div>
              <div className="flex gap-4">
                <div className="h-1 w-8 bg-primary shadow-[0_0_8px_#ff2d78]"></div>
                <div className="h-1 w-4 bg-outline-variant"></div>
                <div className="h-1 w-4 bg-outline-variant"></div>
              </div>
            </div>
          </div>
          
          {/* Right Side: Auth Form */}
          <div className="w-full md:w-7/12 p-8 md:p-16 flex flex-col justify-center bg-surface-container relative z-20">
            <div className="mb-8 items-center flex justify-between">
               <div>
                  <h2 className="font-headline text-3xl font-bold text-on-surface mb-2">Initialize Session</h2>
                  <p className="text-on-surface-variant font-body">Select your interface protocol to continue.</p>
               </div>
               <Link href="/" className="text-secondary text-sm border-b border-transparent hover:border-secondary transition-all font-label pb-1">
                 ← Back to System
               </Link>
            </div>
            
            {/* Role Selector */}
            <div className="grid grid-cols-3 gap-3 mb-10">
              <button className="flex flex-col items-center justify-center p-4 border border-outline/20 bg-surface hover:border-secondary transition-all group">
                <User className="text-secondary mb-2 group-hover:scale-110 transition-transform w-6 h-6" />
                <span className="font-label text-[10px] uppercase tracking-tighter text-on-surface-variant group-hover:text-secondary">Patient</span>
              </button>
              <button className="flex flex-col items-center justify-center p-4 border border-outline/20 bg-surface hover:border-primary transition-all group">
                <Stethoscope className="text-primary mb-2 group-hover:scale-110 transition-transform w-6 h-6" />
                <span className="font-label text-[10px] uppercase tracking-tighter text-on-surface-variant group-hover:text-primary">Doctor</span>
              </button>
              <button className="flex flex-col items-center justify-center p-4 border border-outline/20 bg-surface hover:border-tertiary transition-all group">
                <ShieldAlert className="text-tertiary mb-2 group-hover:scale-110 transition-transform w-6 h-6" />
                <span className="font-label text-[10px] uppercase tracking-tighter text-on-surface-variant group-hover:text-tertiary">Admin</span>
              </button>
            </div>
            
            {/* Form */}
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="font-label text-xs uppercase text-secondary tracking-widest ml-1">Universal Identifier</label>
                <div className="relative w-full">
                  <input className="w-full bg-background/50 border border-outline/30 text-on-surface p-4 focus:ring-0 focus:border-secondary neon-border-secondary transition-all outline-none placeholder:text-outline" placeholder="email@clinicease.ai" type="email"/>
                  <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5 pointer-events-none" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="font-label text-xs uppercase text-primary tracking-widest ml-1">Access Cipher</label>
                <div className="relative w-full">
                  <input className="w-full bg-background/50 border border-outline/30 text-on-surface p-4 focus:ring-0 focus:border-primary neon-border-primary transition-all outline-none placeholder:text-outline" placeholder="••••••••" type="password"/>
                  <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5 pointer-events-none" />
                </div>
              </div>
              
              <div className="flex items-center justify-between text-xs font-label">
                <label className="flex items-center gap-2 cursor-pointer text-on-surface-variant hover:text-secondary transition-colors">
                  <input className="w-4 h-4 bg-background border border-outline rounded-none checked:bg-secondary focus:ring-0 appearance-none flex items-center justify-center after:content-['✓'] after:text-background after:hidden checked:after:block" type="checkbox"/>
                  <span>RETAIN SESSION</span>
                </label>
                <Link className="text-primary hover:neon-text-primary transition-all" href="#">FORGOT CIPHER?</Link>
              </div>
              
              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <Link href="/patient/dashboard" className="flex-1 py-4 bg-surface-container-highest border border-primary text-primary text-center font-headline font-bold uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all active:scale-95 shadow-[0_0_15px_rgba(255,45,120,0.2)] block">
                  Sign In
                </Link>
                <button className="flex-1 py-4 bg-transparent border border-secondary text-secondary font-headline font-bold uppercase tracking-widest hover:bg-secondary hover:text-on-secondary transition-all active:scale-95" type="button">
                  Sign Up
                </button>
              </div>
            </form>
            
            {/* Alternative Methods */}
            <div className="mt-12">
              <div className="relative flex items-center justify-center mb-8">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-outline/10"></div></div>
                <span className="relative px-4 bg-surface-container text-outline font-label text-[10px]">EXTERNAL PROTOCOLS</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-2 p-3 bg-surface border border-outline/10 hover:border-on-surface transition-all">
                  <Image alt="Google" width={16} height={16} className="invert w-4 h-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMpcYUthvtVkWHuvxfABaFmxLcHT6MMP6xeJCRHeICkb6bIpVQNyfq3NFbPD0OwDDwLbVr_rVftbe7F7_5fv4vOINLjUNdR7UMLgBe-g2ABVyZIF8nJ_EF-IZ9V3PTrD-ePnU9VX2vwiKClYipy8JX8Kvbd67r21_F2Q1u-fY5hDZCBvMSvEfnZZgEyaRbr6Oaq2iynOAdteKtiy0wHJigXGcpnC2YUH7GqdrlksrptoTjFRLuxwz8_BFE_RzldI-qA-esJpSkaBZi"/>
                  <span className="font-label text-xs">NEURAL LINK</span>
                </button>
                <button className="flex items-center justify-center gap-2 p-3 bg-surface border border-outline/10 hover:border-on-surface transition-all">
                  <Fingerprint className="text-secondary w-5 h-5" />
                  <span className="font-label text-xs">BIOMETRIC</span>
                </button>
              </div>
            </div>
            
          </div>
        </div>
      </main>
    </>
  );
}
