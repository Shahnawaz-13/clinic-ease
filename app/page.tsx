import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Search, Activity, Brain, Stethoscope, Dna, CalendarCheck, ShieldPlus } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <div className="absolute inset-0 scanlines pointer-events-none opacity-20 z-0"></div>
        
        {/* HERO SECTION */}
        <section className="relative min-h-[870px] flex items-center justify-center overflow-hidden px-6">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]"></div>
          </div>
          
          <div className="relative z-10 max-w-4xl w-full text-center space-y-8">
            <h1 className="text-5xl md:text-7xl font-black font-headline tracking-tighter text-on-background">
              HEALTHCARE AT <span className="text-primary neon-text-primary">LIGHTSPEED</span>
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto font-body">
              Experience the future of medicine. Connect with top-tier specialists in a high-fidelity digital ecosystem designed for your longevity.
            </p>
            
            <div className="relative max-w-2xl mx-auto mt-12 group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-tertiary rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative flex items-center bg-surface-container border border-white/10 p-2 rounded-lg">
                <Search className="text-secondary mx-4 w-6 h-6 shrink-0" />
                <input 
                  className="w-full bg-transparent border-none outline-none focus:ring-0 text-on-background font-label placeholder:text-slate-600" 
                  placeholder="Search by name, specialization, or clinic..." 
                  type="text"
                />
                <button className="bg-primary text-on-primary px-8 py-3 font-headline font-bold rounded-sm hover:shadow-[0_0_16px_rgba(255,45,120,0.4)] transition-all">
                  FIND
                </button>
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 mt-8 font-label text-xs uppercase tracking-widest text-slate-500">
              <span>Popular:</span>
              <Link href="#" className="text-secondary hover:neon-text-secondary transition-all">#NeuralLink</Link>
              <Link href="#" className="text-secondary hover:neon-text-secondary transition-all">#BioHacking</Link>
              <Link href="#" className="text-secondary hover:neon-text-secondary transition-all">#NanoSurgery</Link>
            </div>
          </div>
        </section>

        {/* FEATURED SECTORS */}
        <section className="py-24 px-6 max-w-7xl mx-auto z-10 relative">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold font-headline mb-2">FEATURED <span className="text-secondary neon-text-secondary">SECTORS</span></h2>
              <div className="h-1 w-24 bg-secondary"></div>
            </div>
            <Link href="#" className="font-label text-sm text-secondary hover:underline">BROWSE ALL MODULES</Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="group relative bg-surface-container p-6 border border-secondary/20 hover:border-secondary transition-all duration-500 hover:-translate-y-2">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                <Activity className="text-secondary w-10 h-10" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-4 group-hover:text-secondary transition-colors">Cardiology</h3>
              <p className="text-sm text-on-surface-variant mb-6 font-body">Cybernetic heart monitoring and advanced vascular synthetic repair.</p>
              <div className="text-xs font-label text-secondary tracking-tighter">14 SPECIALISTS ONLINE</div>
            </div>
            
            <div className="group relative bg-surface-container p-6 border border-primary/20 hover:border-primary transition-all duration-500 hover:-translate-y-2">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                <Brain className="text-primary w-10 h-10" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-4 group-hover:text-primary transition-colors">Neural Science</h3>
              <p className="text-sm text-on-surface-variant mb-6 font-body">Direct neural interface mapping and cognitive enhancement therapies.</p>
              <div className="text-xs font-label text-primary tracking-tighter">8 SPECIALISTS ONLINE</div>
            </div>

            <div className="group relative bg-surface-container p-6 border border-tertiary/20 hover:border-tertiary transition-all duration-500 hover:-translate-y-2">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                <Stethoscope className="text-tertiary w-10 h-10" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-4 group-hover:text-tertiary transition-colors">Dermatology</h3>
              <p className="text-sm text-on-surface-variant mb-6 font-body">Bio-synthetic skin grafting and ultraviolet radiation repair.</p>
              <div className="text-xs font-label text-tertiary tracking-tighter">22 SPECIALISTS ONLINE</div>
            </div>

            <div className="group relative bg-surface-container p-6 border border-secondary/20 hover:border-secondary transition-all duration-500 hover:-translate-y-2">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                <Dna className="text-secondary w-10 h-10" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-4 group-hover:text-secondary transition-colors">Genetics</h3>
              <p className="text-sm text-on-surface-variant mb-6 font-body">Precision CRISPR editing and hereditary data purification.</p>
              <div className="text-xs font-label text-secondary tracking-tighter">5 SPECIALISTS ONLINE</div>
            </div>
          </div>
        </section>

        {/* WORKFLOW */}
        <section className="py-24 bg-surface-container-low border-y border-white/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none" style={{ backgroundImage: "radial-gradient(#ff2d78 0.5px, transparent 0.5px)", backgroundSize: "24px 24px" }}></div>
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black font-headline tracking-tight mb-4">SYSTEM <span className="text-primary neon-text-primary">WORKFLOW</span></h2>
              <p className="text-on-surface-variant font-body">Seamless integration from diagnostic to recovery.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
              
              <div className="relative flex flex-col items-center text-center group">
                <div className="w-24 h-24 rounded-full bg-surface-container border-2 border-primary flex items-center justify-center mb-6 relative z-10 group-hover:shadow-[0_0_20px_rgba(255,45,120,0.5)] transition-all">
                  <Search className="text-primary w-10 h-10" />
                </div>
                <h4 className="text-xl font-headline font-bold mb-2 uppercase tracking-wide">01. Scan</h4>
                <p className="text-sm text-on-surface-variant font-body px-4">Utilize our neural search engine to locate the precise medical entity for your needs.</p>
              </div>

              <div className="relative flex flex-col items-center text-center group">
                <div className="w-24 h-24 rounded-full bg-surface-container border-2 border-secondary flex items-center justify-center mb-6 relative z-10 group-hover:shadow-[0_0_20px_rgba(0,255,204,0.5)] transition-all">
                  <CalendarCheck className="text-secondary w-10 h-10" />
                </div>
                <h4 className="text-xl font-headline font-bold mb-2 uppercase tracking-wide">02. Sync</h4>
                <p className="text-sm text-on-surface-variant font-body px-4">Instantly synchronize your biometric schedule with the specialist's availability.</p>
              </div>

              <div className="relative flex flex-col items-center text-center group">
                <div className="w-24 h-24 rounded-full bg-surface-container border-2 border-tertiary flex items-center justify-center mb-6 relative z-10 group-hover:shadow-[0_0_20px_rgba(255,224,74,0.5)] transition-all">
                  <ShieldPlus className="text-tertiary w-10 h-10" />
                </div>
                <h4 className="text-xl font-headline font-bold mb-2 uppercase tracking-wide">03. Heal</h4>
                <p className="text-sm text-on-surface-variant font-body px-4">Execute your treatment plan with 99.9% precision and real-time biometric feedback.</p>
              </div>
            </div>
          </div>
        </section>

        {/* EMERGENCY */}
        <section className="py-24 px-6 max-w-7xl mx-auto z-10 relative">
          <div className="bg-surface-container-highest rounded-xl p-8 md:p-12 border border-primary/30 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <div className="inline-block px-3 py-1 bg-primary/10 border border-primary/40 text-primary text-xs font-label tracking-widest uppercase">Emergency Protocol</div>
              <h2 className="text-4xl font-headline font-bold leading-tight">IMMEDIATE NEURAL <span className="text-primary neon-text-primary">TRIAGE</span> AVAILABLE</h2>
              <p className="text-on-surface-variant font-body">Cannot wait for a scheduled sync? Access our 24/7 AI-assisted emergency triage unit for immediate stabilization guidance.</p>
              <button className="px-8 py-4 bg-primary text-on-primary font-headline font-bold hover:shadow-[0_0_20px_rgba(255,45,120,0.6)] transition-all uppercase tracking-widest text-sm">
                  INITIALIZE TRIAGE
              </button>
            </div>
            <div className="w-full md:w-1/2 aspect-video bg-surface overflow-hidden rounded-lg border border-white/10 relative">
              <Image 
                className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700" 
                alt="futuristic holographic medical dashboard showing dna strands and brain activity in glowing pink and cyan neon colors on a dark background" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXHxmez8ORg1gFqOoEQE1dldO2CwUpVNm2pq5D7yO28BgLkWdwWbdhFjgg1uL7k0o-Me5q2r5jdTzuNLIndyMX7z5S0mcwixZj85NRvw6dL0WB9lyjfp04KpemLM4Yhi5Z51s82_EwAtKgca5bNXXkCMLL7bEX93u24uJk_COplxmh9oOADiYoV_WpXY3aVn89HhQzhFAx9y0nCfbVonlTWDBxTcUqq9vwBolc_Z8gjND6Z5X_Jc8qz_vXWykycyzPkEQV873-9qjN"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
