import { Users, Zap, Star, CheckCircle, CheckCircle2, ChevronLeft, ChevronRight, Menu } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function DoctorDashboard() {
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
            <Link href="#" className="text-[#00ffcc] drop-shadow-[0_0_5px_rgba(0,255,204,0.6)] border-b-2 border-[#00ffcc] pb-1 font-headline font-bold tracking-tight text-sm">Dashboard</Link>
          </div>
          <button className="bg-[#ff2d78]/10 text-primary border border-primary/50 px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-primary/20 transition-all active:scale-95 shadow-[0_0_12px_rgba(255,45,120,0.3)]">
            EMERGENCY
          </button>
        </div>
      </header>

      {/* Bento Grid Dashboard */}
      <div className="p-6 md:p-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* Hero Stats Row */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-container border border-secondary/20 p-6 rounded-xl flex flex-col justify-between group hover:border-secondary/50 transition-all duration-300">
            <div className="flex justify-between items-start">
              <Users className="text-secondary w-6 h-6" />
              <span className="text-[10px] text-secondary bg-secondary/10 px-2 py-0.5 rounded-full font-label">+12%</span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-black font-headline text-on-surface">24</h3>
              <p className="text-xs font-label text-slate-500 uppercase tracking-widest mt-1">Today's Patients</p>
            </div>
          </div>
          <div className="bg-surface-container border border-primary/20 p-6 rounded-xl flex flex-col justify-between group hover:border-primary/50 transition-all duration-300">
            <div className="flex justify-between items-start">
              <Zap className="text-primary w-6 h-6" />
              <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded-full font-label">Peak</span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-black font-headline text-on-surface">09:30</h3>
              <p className="text-xs font-label text-slate-500 uppercase tracking-widest mt-1">Next Slot</p>
            </div>
          </div>
          <div className="bg-surface-container border border-tertiary/20 p-6 rounded-xl flex flex-col justify-between group hover:border-tertiary/50 transition-all duration-300">
            <div className="flex justify-between items-start">
              <Star className="text-tertiary w-6 h-6" />
              <span className="text-[10px] text-tertiary bg-tertiary/10 px-2 py-0.5 rounded-full font-label">Top</span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-black font-headline text-on-surface">4.9</h3>
              <p className="text-xs font-label text-slate-500 uppercase tracking-widest mt-1">Patient Rating</p>
            </div>
          </div>
        </div>

        {/* Calendar Widget */}
        <div className="lg:col-span-4 lg:row-span-2 bg-surface-container border border-outline-variant p-6 rounded-xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-headline font-bold text-on-surface">Calendar</h3>
            <div className="flex gap-2">
              <ChevronLeft className="w-4 h-4 text-slate-500 cursor-pointer" />
               <ChevronRight className="w-4 h-4 text-slate-500 cursor-pointer" />
            </div>
          </div>
          <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-label text-slate-500 mb-4">
            <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
          </div>
          <div className="grid grid-cols-7 gap-2">
            <div className="aspect-square flex items-center justify-center text-xs text-slate-600">28</div>
            <div className="aspect-square flex items-center justify-center text-xs text-slate-600">29</div>
            <div className="aspect-square flex items-center justify-center text-xs text-slate-600">30</div>
            <div className="aspect-square flex items-center justify-center text-xs text-on-surface">1</div>
            <div className="aspect-square flex items-center justify-center text-xs text-on-surface">2</div>
            <div className="aspect-square flex items-center justify-center text-xs bg-primary/20 text-primary border border-primary/40 rounded-sm font-bold">3</div>
            <div className="aspect-square flex items-center justify-center text-xs text-on-surface">4</div>
            <div className="aspect-square flex items-center justify-center text-xs text-on-surface">5</div>
            <div className="aspect-square flex items-center justify-center text-xs bg-secondary/10 text-secondary border border-secondary/20 rounded-sm">6</div>
            <div className="aspect-square flex items-center justify-center text-xs text-on-surface">7</div>
            <div className="aspect-square flex items-center justify-center text-xs text-on-surface">8</div>
            <div className="aspect-square flex items-center justify-center text-xs text-on-surface">9</div>
            <div className="aspect-square flex items-center justify-center text-xs bg-secondary/10 text-secondary border border-secondary/20 rounded-sm">10</div>
            <div className="aspect-square flex items-center justify-center text-xs text-on-surface">11</div>
          </div>
          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-primary rounded-full"></div>
              <div>
                <p className="text-[10px] text-slate-500 font-label">14:00 - 15:30</p>
                <p className="text-xs font-bold text-on-surface">Neurology Seminar</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-secondary rounded-full"></div>
              <div>
                <p className="text-[10px] text-slate-500 font-label">16:00 - 17:00</p>
                <p className="text-xs font-bold text-on-surface">Patient Rounds</p>
              </div>
            </div>
          </div>
        </div>

        {/* Appointment List */}
        <div className="lg:col-span-8 bg-surface-container border border-outline-variant rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-high">
            <h3 className="font-headline font-bold text-on-surface">Today's Appointments</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_6px_#00ffcc]"></div>
                <span className="text-[10px] font-label text-slate-400">Confirmed</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-tertiary shadow-[0_0_6px_#ffe04a]"></div>
                <span className="text-[10px] font-label text-slate-400">Pending</span>
              </div>
            </div>
          </div>
          <div className="divide-y divide-outline-variant/30">
            {/* Item 1 */}
            <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-surface-variant overflow-hidden border border-outline-variant relative">
                  <Image alt="Patient" fill sizes="48px" className="object-cover grayscale group-hover:grayscale-0 transition-all" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8O_67YhcJ6BWU_GSBp4QZ1XXnUt-TCZxzjJAa2nzZJ-dSCYEQ3Zd1xoCzqbzS1zpHxxDnxmVutev0D4CvUN9SoPY2HDt6-v_S-rKOAcamuTls-vHeXQiPGbhbCSRJ66Lfn_9eSqHNYEIQVonlKymYCvI-l5Iu9POEMELWZPMPpOpNoNDEbv8mtb8WL1bpnnkGIm1xk8JekFYzKZlqJ-8UBf8k6C9EyYgW3qoJHp6PjAh7MHAt2FIptu0gXkyVdYosBSDTopXUa0aZ"/>
                </div>
                <div>
                  <h4 className="font-bold text-on-surface text-sm">Hina Kawamoto</h4>
                  <p className="text-xs text-slate-500">Regular Checkup • Room 402</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right hidden md:block">
                  <p className="text-xs font-bold text-on-surface">09:30 AM</p>
                  <p className="text-[10px] text-secondary font-label">CONFIRMED</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 bg-secondary/10 text-secondary border border-secondary/30 rounded-lg hover:bg-secondary/20 transition-all active:scale-90 flex items-center">
                    <CheckCircle className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-primary/10 text-primary border border-primary/30 rounded-lg hover:bg-primary/20 transition-all active:scale-90 flex items-center">
                     <CheckCircle2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Item 2 */}
            <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-surface-variant overflow-hidden border border-outline-variant relative">
                  <Image alt="Patient" fill sizes="48px" className="object-cover grayscale group-hover:grayscale-0 transition-all" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZmCEGsdvXL1gnQdpeRwLB_77CuYGxlWThi_rS_12UiDnsU7SliEl_Wu7kNzm87fX3JMv591rC-QYn8iQ0G63ntttAQhHoREKsliie6nvvKr7QyTO_cYSRPNGrrGBoIYMpfuTWEk0nVlaJoQynyWdNclm9g2oipjxg00XcrU9DLGQTOGPLlrY9HLYrwDuTDGTuPI3ei8G9slZ31oj5PCrv1fs5rzj3-5mKW_kCoERiFMSR-wI0xhdk1LfFIfv8rNlJaS65nHF50oqJ"/>
                </div>
                <div>
                  <h4 className="font-bold text-on-surface text-sm">Kenji Tanaka</h4>
                  <p className="text-xs text-slate-500">MRI Consultation • Imaging Dept</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right hidden md:block">
                  <p className="text-xs font-bold text-on-surface">11:15 AM</p>
                  <p className="text-[10px] text-tertiary font-label">PENDING</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 bg-secondary/10 text-secondary border border-secondary/30 rounded-lg hover:bg-secondary/20 transition-all active:scale-90 flex items-center">
                     <CheckCircle className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-primary/10 text-primary border border-primary/30 rounded-lg hover:bg-primary/20 transition-all active:scale-90 flex items-center">
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

             {/* Item 3 */}
            <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-surface-variant overflow-hidden border border-outline-variant relative">
                  <Image alt="Patient" fill sizes="48px" className="object-cover grayscale group-hover:grayscale-0 transition-all" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDX_p83ljcODvVRA9JPu4xPZLE71jCV_DaVgIQydWasKQ-lw4snP7EsFclh0fZ5aGm1vxDuDA4cnDHe_nYQtAMhEpHYe_9P6oSQYoCR0nsddMNu6_7XycKaAROreeil4vvLX_jSromlu5NifK8_UhlKY5aPfnBuARs-7xtHpf1u28S3YlSxxKEDObdo3-VdosHLrHXjiTZAzuf9dijUaohEwii6bxQYBqcUlsuggBPWeAGQgZFklG8bSlelniuZIcakRKqZQ4UKAr5g"/>
                </div>
                <div>
                  <h4 className="font-bold text-on-surface text-sm">Akira Sato</h4>
                  <p className="text-xs text-slate-500">Follow-up • Room 402</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right hidden md:block">
                  <p className="text-xs font-bold text-on-surface">01:45 PM</p>
                  <p className="text-[10px] text-secondary font-label">CONFIRMED</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 bg-secondary/10 text-secondary border border-secondary/30 rounded-lg hover:bg-secondary/20 transition-all active:scale-90 flex items-center">
                    <CheckCircle className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-primary/10 text-primary border border-primary/30 rounded-lg hover:bg-primary/20 transition-all active:scale-90 flex items-center">
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Analytics Widget */}
        <div className="lg:col-span-12 bg-surface-container border border-outline-variant p-8 rounded-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-tertiary"></div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h3 className="font-headline font-bold text-xl text-on-surface mb-1">Efficiency Metrics</h3>
              <p className="text-xs text-slate-500 font-label uppercase tracking-widest">Bi-weekly patient volume trends</p>
            </div>
            <div className="flex gap-8">
              <div className="text-center">
                <p className="text-[10px] text-slate-500 font-label">AVG TIME</p>
                <p className="text-xl font-black text-secondary">18 min</p>
              </div>
              <div className="text-center">
                <p className="text-[10px] text-slate-500 font-label">RETENTION</p>
                <p className="text-xl font-black text-primary">94%</p>
              </div>
            </div>
          </div>
          
          <div className="mt-8 h-32 flex items-end justify-between gap-2 px-2">
            {/* Simple Bar Chart Visualization */}
            <div className="flex-1 bg-secondary/20 h-1/2 rounded-t-sm hover:bg-secondary/40 transition-all border-b-2 border-secondary"></div>
            <div className="flex-1 bg-secondary/20 h-2/3 rounded-t-sm hover:bg-secondary/40 transition-all border-b-2 border-secondary"></div>
            <div className="flex-1 bg-secondary/20 h-1/3 rounded-t-sm hover:bg-secondary/40 transition-all border-b-2 border-secondary"></div>
            <div className="flex-1 bg-primary/20 h-full rounded-t-sm hover:bg-primary/40 transition-all border-b-2 border-primary relative group">
              <div className="hidden group-hover:block absolute -top-8 left-1/2 -translate-x-1/2 bg-surface-bright px-2 py-1 rounded text-[10px] border border-primary/50 text-primary whitespace-nowrap">Peak Day: 32</div>
            </div>
            <div className="flex-1 bg-secondary/20 h-3/4 rounded-t-sm hover:bg-secondary/40 transition-all border-b-2 border-secondary"></div>
            <div className="flex-1 bg-secondary/20 h-1/2 rounded-t-sm hover:bg-secondary/40 transition-all border-b-2 border-secondary"></div>
            <div className="flex-1 bg-secondary/20 h-2/3 rounded-t-sm hover:bg-secondary/40 transition-all border-b-2 border-secondary"></div>
            <div className="flex-1 bg-secondary/20 h-4/5 rounded-t-sm hover:bg-secondary/40 transition-all border-b-2 border-secondary"></div>
            <div className="flex-1 bg-secondary/20 h-1/2 rounded-t-sm hover:bg-secondary/40 transition-all border-b-2 border-secondary"></div>
            <div className="flex-1 bg-secondary/20 h-1/4 rounded-t-sm hover:bg-secondary/40 transition-all border-b-2 border-secondary"></div>
          </div>
        </div>

      </div>
    </main>
  );
}
