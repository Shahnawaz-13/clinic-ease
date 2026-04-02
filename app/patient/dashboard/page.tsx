import { Activity, PlusCircle, ArrowRight, ActivitySquare, Pill, Zap } from "lucide-react";
import Link from "next/link";

export default function PatientDashboard() {
  return (
    <main className="md:ml-64 p-8 pt-24 min-h-screen relative z-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
        <div>
          <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tighter">
            Welcome back, <span className="text-primary neon-text-primary">Alex</span>
          </h2>
          <p className="text-slate-400 mt-2 font-body">Your health metrics are looking stable today.</p>
        </div>
        <Link href="/appointments/book" className="bg-surface-container border border-primary/50 text-primary px-8 py-3 font-label font-bold tracking-widest hover:bg-primary/10 transition-all duration-300 hover:shadow-[0_0_16px_rgba(255,45,120,0.4)] flex items-center gap-3 active:scale-95">
          <PlusCircle className="fill-primary text-surface-container w-5 h-5" />
          BOOK NEW APPOINTMENT
        </Link>
      </header>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 grid grid-cols-2 gap-6">
          {/* Appointment Card 1 */}
          <div className="col-span-2 sm:col-span-1 surface-container p-6 border border-primary/30 shadow-[inset_0_0_12px_rgba(255,45,120,0.1)] relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors"></div>
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-primary/10 rounded-lg">
                <ActivitySquare className="text-primary w-6 h-6" />
              </div>
              <span className="text-[10px] font-label text-tertiary border border-tertiary/30 px-2 py-1 uppercase tracking-tighter">Confirmed</span>
            </div>
            <h3 className="font-headline text-lg font-bold text-on-surface mb-1">Cardiology Check</h3>
            <p className="text-sm text-slate-400 mb-4">Dr. Sarah Vance • St. Jude Annex</p>
            <div className="flex items-center gap-4 text-xs font-label text-primary">
              <span>Oct 24, 2024</span>
              <span>09:30 AM</span>
            </div>
          </div>

          {/* Appointment Card 2 */}
          <div className="col-span-2 sm:col-span-1 surface-container p-6 border border-white/5 relative overflow-hidden group hover:border-secondary/30 transition-all">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-secondary/10 rounded-lg text-secondary">
                <Pill className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-label text-slate-500 border border-slate-700 px-2 py-1 uppercase tracking-tighter">Pending</span>
            </div>
            <h3 className="font-headline text-lg font-bold text-on-surface mb-1">Prescription Renewal</h3>
            <p className="text-sm text-slate-400 mb-4">Virtual Consultation • Online</p>
            <div className="flex items-center gap-4 text-xs font-label text-secondary">
              <span>Oct 27, 2024</span>
              <span>02:00 PM</span>
            </div>
          </div>

          {/* Large Glass Card: Lab Results */}
          <div className="col-span-2 surface-container-highest p-8 border border-white/10 relative overflow-hidden">
            <div className="flex justify-between items-center mb-8">
              <h3 className="font-headline text-xl font-bold tracking-tight">Recent Lab Analysis</h3>
              <a className="text-secondary text-xs font-label uppercase tracking-widest flex items-center gap-2 hover:neon-text-secondary transition-all" href="#">
                View Detailed Report <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div className="space-y-2">
                <p className="text-[10px] font-label text-slate-500 uppercase tracking-widest">Hemoglobin</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-headline font-bold text-on-surface">14.2</span>
                  <span className="text-xs text-secondary font-label">g/dL</span>
                </div>
                <div className="h-1 w-full bg-slate-800">
                  <div className="h-full bg-secondary shadow-[0_0_8px_#00ffcc]" style={{ width: '70%' }}></div>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-label text-slate-500 uppercase tracking-widest">Cholesterol</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-headline font-bold text-on-surface">185</span>
                  <span className="text-xs text-tertiary font-label">mg/dL</span>
                </div>
                <div className="h-1 w-full bg-slate-800">
                  <div className="h-full bg-tertiary shadow-[0_0_8px_#ffe04a]" style={{ width: '45%' }}></div>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-label text-slate-500 uppercase tracking-widest">Blood Glucose</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-headline font-bold text-on-surface">92</span>
                  <span className="text-xs text-secondary font-label">mg/dL</span>
                </div>
                <div className="h-1 w-full bg-slate-800">
                  <div className="h-full bg-secondary shadow-[0_0_8px_#00ffcc]" style={{ width: '30%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="col-span-12 lg:col-span-4 flex flex-col">
          <div className="surface-container p-6 h-full border border-[rgba(0,255,204,0.3)] shadow-[inset_0_0_12px_rgba(0,255,204,0.1)]">
            <h3 className="font-headline font-bold text-on-surface mb-8 tracking-tight">Recent Activity</h3>
            <div className="space-y-8 relative">
              <div className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-secondary/10"></div>
              
              <div className="relative pl-10">
                <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-background border-2 border-secondary flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_10px_#00ffcc]"></div>
                </div>
                <p className="text-xs font-label text-secondary mb-1">TODAY • 10:45 AM</p>
                <p className="text-sm font-bold text-on-surface">Blood Work Results Uploaded</p>
                <p className="text-xs text-slate-500 mt-1">Metabolic Panel from 10/20 is now ready.</p>
              </div>

              <div className="relative pl-10">
                <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-background border-2 border-primary flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_#ff2d78]"></div>
                </div>
                <p className="text-xs font-label text-primary mb-1">YESTERDAY</p>
                <p className="text-sm font-bold text-on-surface">Appointment Rescheduled</p>
                <p className="text-xs text-slate-500 mt-1">Dermatology screening moved to Nov 2nd.</p>
              </div>

              <div className="relative pl-10 opacity-60">
                <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-background border-2 border-slate-700 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                </div>
                <p className="text-xs font-label text-slate-500 mb-1">OCT 18</p>
                <p className="text-sm font-bold text-on-surface">Medication Refill Request</p>
                <p className="text-xs text-slate-500 mt-1">Lisinopril 10mg - Approved by Pharmacy.</p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-outline/10">
              <div className="bg-[#00ffcc]/5 p-4 border-l-2 border-secondary">
                <div className="flex items-center gap-2 text-secondary mb-1">
                  <Zap className="w-4 h-4 fill-secondary" />
                  <p className="text-[10px] font-label font-bold uppercase tracking-widest">Health Insight</p>
                </div>
                <p className="text-xs text-slate-300">Your average heart rate is down by 5% since starting the new routine. Keep it up!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
