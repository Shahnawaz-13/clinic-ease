import { CheckSquare, UploadCloud, Pill } from "lucide-react";
import Link from "next/link";

export default function PatientPrescriptions() {
  return (
    <main className="md:ml-64 p-8 pt-24 min-h-screen relative z-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
        <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tighter">
          Active <span className="text-primary neon-text-primary">Prescriptions</span>
        </h2>
      </header>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
          {/* Prescriptions List */}
          <div className="surface-container p-6 border border-white/5 hover:border-primary/20 transition-all">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-headline text-xl font-bold tracking-tight text-on-surface flex items-center gap-2">
                <CheckSquare className="text-primary w-6 h-6" />
                Active Prescriptions
              </h3>
            </div>
            
            <div className="space-y-4">
              {/* Prescription Item 1 */}
              <div className="flex items-center justify-between p-4 bg-white/5 border-l-2 border-primary group hover:bg-white/10 transition-all cursor-pointer">
                <div>
                  <p className="font-headline font-bold text-on-surface">Lisinopril 10mg</p>
                  <p className="text-xs text-slate-500">Dr. Arisaka • Refills: 2 left</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-label text-primary border border-primary/30 px-2 py-0.5 uppercase tracking-tighter">Active</span>
                  <p className="text-[10px] text-slate-500 mt-1">Issued: Oct 12, 2024</p>
                </div>
              </div>
              
              {/* Prescription Item 2 */}
              <div className="flex items-center justify-between p-4 bg-white/5 border-l-2 border-secondary group hover:bg-white/10 transition-all cursor-pointer">
                <div>
                  <p className="font-headline font-bold text-on-surface">Amoxicillin 500mg</p>
                  <p className="text-xs text-slate-500">Dr. Sarah Vance • Completed</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-label text-slate-500 border border-slate-700 px-2 py-0.5 uppercase tracking-tighter">Expired</span>
                  <p className="text-[10px] text-slate-500 mt-1">Issued: Sep 20, 2024</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Upload Area */}
          <div className="surface-container p-6 border-2 border-dashed border-secondary/30 flex flex-col items-center justify-center text-center group hover:border-secondary transition-all cursor-pointer py-12">
            <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <UploadCloud className="text-secondary w-8 h-8" />
            </div>
            <h4 className="font-headline font-bold text-on-surface mb-2">Upload New</h4>
            <p className="text-xs text-slate-500 mb-6 px-4">Drag & drop your digital prescription here or click to browse files</p>
            <button className="text-[10px] font-label font-bold text-secondary border border-secondary px-6 py-2 uppercase tracking-widest hover:bg-secondary/10 transition-all hover:shadow-[0_0_12px_rgba(0,255,204,0.3)]">
              Select File
            </button>
          </div>
        </div>

        {/* Quick Links */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
           <div className="surface-container p-6 h-full border border-[rgba(255,45,120,0.3)] shadow-[inset_0_0_12px_rgba(255,45,120,0.1)]">
            <h3 className="font-headline font-bold text-on-surface mb-6 tracking-tight flex items-center gap-2">
              <Pill className="text-primary w-5 h-5" />
              Pharmacy Connect
            </h3>
            <p className="text-sm text-slate-400 mb-6">Connect to your local neural-pharmacy API to automate refills.</p>
            <button className="w-full text-center bg-primary text-on-primary font-headline font-bold uppercase tracking-widest py-3 text-sm hover:opacity-90 transition-all shadow-[0_0_16px_rgba(255,45,120,0.4)]">
               LINK PHARMACY
            </button>
           </div>
        </div>
      </div>
    </main>
  );
}
