import { Download, RefreshCw, MoreVertical } from "lucide-react";
import Image from "next/image";

export default function AdminDashboard() {
  return (
    <main className="flex-1 p-8 min-h-screen relative overflow-x-hidden">
      <div className="absolute inset-0 -z-10 opacity-5" style={{
        backgroundImage: "radial-gradient(#00ffcc 1px, transparent 0)",
        backgroundSize: "40px 40px"
      }}></div>
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
        <div>
          <h1 className="text-4xl font-headline font-bold neon-text-secondary text-on-surface mb-2 tracking-tighter">System Analytics</h1>
          <p className="text-slate-400 font-body">Global operations monitoring and node health status.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-surface-container border border-outline-variant px-4 py-2 text-sm flex items-center gap-2 hover:bg-surface-variant transition-colors font-label uppercase tracking-widest rounded-lg">
            <Download className="w-4 h-4" /> Export
          </button>
          <button className="bg-primary/20 border border-primary/50 px-4 py-2 text-sm text-primary flex items-center gap-2 hover:bg-primary/30 transition-all shadow-[0_0_12px_rgba(255,45,120,0.2)] font-label uppercase tracking-widest rounded-lg">
            <RefreshCw className="w-4 h-4" /> Re-Sync
          </button>
        </div>
      </div>

      {/* Bento Grid Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="col-span-1 p-6 bg-surface-container/50 border border-primary/20 backdrop-blur-sm rounded-xl">
          <p className="font-label text-xs text-slate-500 uppercase tracking-widest mb-1">Total Bookings</p>
          <div className="flex items-baseline gap-2">
            <h2 className="text-3xl font-headline font-bold text-primary neon-text-primary">12.4k</h2>
            <span className="text-secondary text-xs font-label">+18%</span>
          </div>
          <div className="mt-4 h-1 bg-surface-container-highest overflow-hidden rounded-full">
            <div className="w-3/4 h-full bg-primary shadow-[0_0_8px_#ff2d78]"></div>
          </div>
        </div>
        
        <div className="col-span-1 p-6 bg-surface-container/50 border border-secondary/20 backdrop-blur-sm rounded-xl">
          <p className="font-label text-xs text-slate-500 uppercase tracking-widest mb-1">Total Revenue</p>
          <div className="flex items-baseline gap-2">
            <h2 className="text-3xl font-headline font-bold text-secondary neon-text-secondary">$248k</h2>
            <span className="text-secondary text-xs font-label">+5.2%</span>
          </div>
          <div className="mt-4 flex gap-1 h-8 items-end">
            <div className="w-full bg-secondary/40 h-1/2 rounded-t-sm"></div>
            <div className="w-full bg-secondary/40 h-2/3 rounded-t-sm"></div>
            <div className="w-full bg-secondary/40 h-1/3 rounded-t-sm"></div>
            <div className="w-full bg-secondary h-full shadow-[0_0_8px_#00ffcc] rounded-t-sm"></div>
            <div className="w-full bg-secondary/40 h-2/3 rounded-t-sm"></div>
          </div>
        </div>
        
        <div className="col-span-1 p-6 bg-surface-container/50 border border-tertiary/20 backdrop-blur-sm rounded-xl">
          <p className="font-label text-xs text-slate-500 uppercase tracking-widest mb-1">Active Users</p>
          <div className="flex items-baseline gap-2">
            <h2 className="text-3xl font-headline font-bold text-tertiary neon-text-tertiary">4,892</h2>
            <span className="text-slate-500 text-xs font-label">Stable</span>
          </div>
           <div className="mt-4 flex -space-x-2">
            <Image width={24} height={24} className="rounded-full border border-background object-cover" alt="user" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSyM1Jt0rinuhPLPxSpG9t7wb4v75KsAYrNn9DzzuNTfBjNUGcvqx2BywjUL3EcosPm21IYYyOlHMjcJ-1jQXnFbnWNifwjlJRuTVyAE-RI1CmoiLoDvUNHqGadA1yO6KscDTkBabGl5iSt6CuEzDh5g4-wrTnhqc8r-_YXMFJScjwCRgE3YbhACaD83VN3Gx2aNkVDHOAhn2TsQ5x-NwIxI9GLUEBx7T3WjHh7JMmWQQ3RFpGTGZtdnk04goPXuXAouEvu8GgtglP"/>
            <Image width={24} height={24} className="rounded-full border border-background object-cover" alt="user" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzWHd4C4eUSkj2MnlWvGH4zaDLMlJNnyNQV3vSrRWDtZ0Me5-GusMvIVXIr0Yr4CCCh7nIxfJkfVGmahWwCtc0J1CanRUAfnmCP2KXl1sO_9RgAatVO25sYxvQPBO7K1WMjlhSeAOmOk09VmX0tnv4Dj0yJgURUEnUgq1N5cyW8z5JMhMkMGBMTlPGadnWm5wUTTLN-cpISBc06Sz8l6EJXizNcjzHGBShauXty3PJFrTHRCTHRSQaDgmLUPc4XTlpYJ8F7UwgQsl9"/>
            <Image width={24} height={24} className="rounded-full border border-background object-cover" alt="user" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe1oY0CkUqJvJxu8HDcpfqDCu30xmJhLwNsCFjb-AeVdDTOb_cQZ3PrPPF8Pox3hHRvKIFpH0YfuqsAAVvGDpQq40iHFJcvI8Bj2zFQ-R2sVCiH_Q8K3DUfsp4SuUhliWauuLPi1VMMZiXwuN_SMaiHVDv6cJFVAgK8RwuGsujKZic5RzTRGYOMLNAL98mhOnkA-Y7-RwtcikZK49yX_1JtW4hhg7uBQCJyN6e0rOYVBvqOdaPva9LRx83VJB2Y-xZoZt-Z-IcNQxn"/>
            <div className="w-6 h-6 rounded-full border border-background bg-surface-container-highest flex items-center justify-center text-[8px] font-bold">+4k</div>
          </div>
        </div>

        <div className="col-span-1 p-6 bg-surface-container/50 border border-outline-variant backdrop-blur-sm flex items-center justify-between rounded-xl">
          <div>
            <p className="font-label text-xs text-slate-500 uppercase tracking-widest mb-1">System Load</p>
            <h2 className="text-3xl font-headline font-bold text-on-surface">32%</h2>
          </div>
          <div className="w-16 h-16 rounded-full border-4 border-secondary/20 border-t-secondary shadow-[0_0_12px_rgba(0,255,204,0.3)] animate-[spin_3s_linear_infinite]"></div>
        </div>
      </div>

      {/* Main Layout: Table + Terminal */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-10">
        
        {/* Management Table */}
        <div className="xl:col-span-2 bg-surface-container/30 border border-outline-variant backdrop-blur-md overflow-hidden rounded-xl">
          <div className="p-6 border-b border-outline-variant flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h3 className="font-headline font-bold text-lg text-on-surface tracking-tight">Staff & Patient Directory</h3>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-secondary/10 text-secondary border border-secondary/30 text-xs font-label rounded">DOCTORS</button>
              <button className="px-3 py-1 bg-surface-variant text-slate-400 border border-outline-variant text-xs font-label rounded">PATIENTS</button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-surface-variant/50 text-[10px] font-label uppercase tracking-widest text-slate-400 border-b border-outline-variant/30">
                  <th className="px-6 py-4">Identity</th>
                  <th className="px-6 py-4">Specialization</th>
                  <th className="px-6 py-4">Current Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm font-body">
                <tr className="border-b border-outline-variant/30 hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center font-bold text-secondary">DT</div>
                      <div>
                        <p className="font-bold text-on-surface">Dr. Tanaka</p>
                        <p className="text-xs text-slate-500">Node ID: #TX-402</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-300">Neuro-Cybernetics</td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-2 text-secondary text-xs font-label">
                       <span className="w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_5px_#00ffcc]"></span> ON CALL
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-slate-500 hover:text-primary transition-colors hover:bg-white/5 p-1 rounded-full"><MoreVertical className="w-5 h-5"/></button>
                  </td>
                </tr>
                <tr className="border-b border-outline-variant/30 hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                     <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">SL</div>
                      <div>
                        <p className="font-bold text-on-surface">Sarah Lopez</p>
                        <p className="text-xs text-slate-500">Node ID: #PX-912</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-300">General Medicine</td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-2 text-slate-500 text-xs font-label">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span> OFFLINE
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-slate-500 hover:text-primary transition-colors hover:bg-white/5 p-1 rounded-full"><MoreVertical className="w-5 h-5"/></button>
                  </td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                     <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-tertiary/20 flex items-center justify-center font-bold text-tertiary">AK</div>
                      <div>
                        <p className="font-bold text-on-surface">Alex Kim</p>
                        <p className="text-xs text-slate-500">Node ID: #TX-105</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-300">Surgical Systems</td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-2 text-secondary text-xs font-label">
                       <span className="w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_5px_#00ffcc]"></span> ACTIVE
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-slate-500 hover:text-primary transition-colors hover:bg-white/5 p-1 rounded-full"><MoreVertical className="w-5 h-5"/></button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Terminal-style Logs */}
        <div className="bg-[#05050a] border border-secondary/30 rounded-xl shadow-[inset_0_0_20px_rgba(0,255,204,0.05)] flex flex-col h-[450px] relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-[0.4]" style={{background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', backgroundSize: '100% 4px, 3px 100%'}}></div>
          
          <div className="bg-secondary/10 px-4 py-3 flex justify-between items-center border-b border-secondary/20 relative z-10">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-error/80"></div>
              <div className="w-3 h-3 rounded-full bg-tertiary/80"></div>
              <div className="w-3 h-3 rounded-full bg-secondary/80"></div>
            </div>
            <span className="text-[10px] font-mono text-secondary/70 tracking-widest">root@clinicease:~/logs</span>
          </div>
          
          <div className="p-5 font-mono text-xs leading-relaxed text-secondary/80 overflow-y-auto space-y-2 relative z-10">
            <p className="opacity-50">[{new Date().toLocaleTimeString('en-US', { hour12: false })}-INITIALIZING] SYNC_CORE...</p>
            <p className="text-secondary"><span className="text-tertiary font-bold">[OK]</span> DB_CLUSTER_TOKYO connected</p>
            <p className="opacity-50">[{new Date().toLocaleTimeString('en-US', { hour12: false })}-NET] Request from 192.168.1.1: GET /api/v1/auth/login</p>
            <p className="text-primary"><span className="font-bold">ALERT:</span> Multiple failed login attempts on User_902</p>
            <p className="opacity-50">[{new Date().toLocaleTimeString('en-US', { hour12: false })}-SEC] Firewall blocking IP 185.22.41.xx</p>
            <p className="opacity-50">[{new Date().toLocaleTimeString('en-US', { hour12: false })}-SYS] Transaction completed: BOOKING_ID_0029</p>
            <p className="opacity-50">[{new Date().toLocaleTimeString('en-US', { hour12: false })}-SYS] System snapshot stored in S3_VAULT</p>
            <p className="text-secondary animate-pulse mt-4 text-lg">_</p>
          </div>
          
          <div className="mt-auto p-4 border-t border-secondary/10 flex items-center gap-3 relative z-10 bg-[#05050a]/90">
            <span className="text-secondary font-mono text-sm font-bold">$</span>
            <input className="bg-transparent border-none focus:ring-0 text-xs font-mono text-secondary w-full outline-none placeholder:text-secondary/30 p-0" placeholder="enter command..." type="text"/>
          </div>
        </div>
      </div>
    </main>
  );
}
