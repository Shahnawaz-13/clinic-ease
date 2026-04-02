import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Star, FileText, Globe, CheckCircle2, User, Calendar, CreditCard, HeadsetIcon, Users } from "lucide-react";
import Image from "next/image";

export default function AppointmentBooking() {
  return (
    <div className="min-h-screen bg-background text-on-surface font-body grid-lines">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        {/* Progress Stepper */}
        <div className="mb-12 flex justify-center items-center gap-4 md:gap-8 overflow-x-auto pb-4">
          <div className="flex items-center gap-3 shrink-0">
            <span className="w-10 h-10 rounded-full flex items-center justify-center bg-primary text-on-primary font-headline font-bold shadow-[0_0_16px_rgba(255,45,120,0.4)]">1</span>
            <span className="font-label uppercase text-sm tracking-widest text-primary neon-text-primary">Specialist</span>
          </div>
          <div className="w-12 h-px bg-outline-variant"></div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="w-10 h-10 rounded-full flex items-center justify-center border border-outline text-on-surface-variant font-headline font-bold">2</span>
            <span className="font-label uppercase text-sm tracking-widest text-on-surface-variant">Schedule</span>
          </div>
          <div className="w-12 h-px bg-outline-variant"></div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="w-10 h-10 rounded-full flex items-center justify-center border border-outline text-on-surface-variant font-headline font-bold">3</span>
            <span className="font-label uppercase text-sm tracking-widest text-on-surface-variant">Confirm</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Doctor Selection UI */}
          <div className="lg:col-span-8 space-y-8">
            <header>
              <h1 className="text-4xl md:text-5xl font-headline font-extrabold text-on-surface mb-2">Book Your <span className="text-secondary neon-text-secondary">Appointment</span></h1>
              <p className="text-on-surface-variant font-body">Select your preferred medical expert to proceed with the booking.</p>
            </header>

            {/* Bento Grid Layout for Specialists */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Featured Doctor Card */}
              <div className="surface-container rounded-xl p-6 border-2 border-secondary/40 shadow-[0_0_20px_rgba(0,255,204,0.1)] relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4">
                  <span className="bg-tertiary/20 text-tertiary px-3 py-1 rounded-full text-xs font-label font-bold border border-tertiary/30">TOP RATED</span>
                </div>
                <div className="flex gap-4 items-start mb-6">
                  <div className="relative w-20 h-20 shrink-0">
                    <Image fill sizes="80px" alt="Doctor" className="rounded-lg object-cover border border-outline" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWalVwiU6grN5Qb8Odlwv73agV0ATA6lLIrwGXxkZIhgaMeRyuzpVwhoOsZeh3tqFnlgf0GQ9F4IPobr-pzbbdsBtbBBHQtT0e3nG9rIL2sbHi5hoMHENYmhhT90mMFpcXXoVWKFaj3gJsWDOy16zWebFtSD9Vp_nGFeJPG5aWznFLzA7X9_REp-Bk4YIIQFCdodnvCQf1mH8ISGX933RbHJZrwxlNPYO29R7R9iMqiJSovuagwO1BIxreHvj9K_St84jRY9PzIq2T"/>
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-secondary rounded-full border-2 border-surface"></div>
                  </div>
                  <div>
                    <h3 className="font-headline font-bold text-xl text-on-surface group-hover:text-secondary transition-colors">Dr. Sarah Vance</h3>
                    <p className="font-label text-xs tracking-wider text-on-surface-variant uppercase">Neurology Specialist</p>
                    <div className="flex items-center gap-1 mt-1 text-tertiary">
                      <Star className="w-3.5 h-3.5 fill-tertiary" />
                      <span className="font-headline text-sm font-bold">4.9</span>
                      <span className="text-on-surface-variant text-xs font-body ml-1">(1.2k Reviews)</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-on-surface-variant text-sm">
                    <FileText className="text-secondary w-4 h-4" />
                    <span>15+ Years Experience</span>
                  </div>
                  <div className="flex items-center gap-2 text-on-surface-variant text-sm">
                    <Globe className="text-secondary w-4 h-4" />
                    <span>English, Japanese, French</span>
                  </div>
                </div>
                <button className="w-full py-3 rounded-lg border-2 border-secondary text-secondary font-headline font-bold hover:bg-secondary/10 transition-all active:scale-95 group-hover:shadow-[0_0_12px_rgba(0,255,204,0.2)]">Select Specialist</button>
              </div>

              {/* Other Doctor 1 */}
              <div className="surface-container rounded-xl p-6 border border-outline-variant hover:border-primary/50 transition-all group shrink-0">
                <div className="flex gap-4 items-start mb-6">
                  <div className="relative w-16 h-16 shrink-0">
                     <Image fill sizes="64px" alt="Doctor" className="rounded-lg object-cover border border-outline" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcaMc2J4edv-C2gBOpAEYK9KHQ1FDilufxAUgKGAVA4Qrg0mYDCn28mEDCNgfcvVe4VxnWviBFbfJ7Re-eNBE7N4SJQ2qw6fQWKpshczzJ_ubuxe1-B2EtHRUnxn9gpr5qGQYOCsuypRv2enlrduQMKH5DTb10Ocr8kH3SSDB_23wxQPVjJysJmP_Fk55TmQ-j2VamlSKA7UKHvzOyV7BBFwWSCeqNwufpVJH6MQFfcQtLNUYBwxMfdtBii14SFJUjYTplNGZvSn14"/>
                  </div>
                  <div>
                    <h3 className="font-headline font-bold text-lg text-on-surface">Dr. Kenji Sato</h3>
                    <p className="font-label text-xs tracking-wider text-on-surface-variant uppercase">Cardiovascular Surgery</p>
                    <div className="flex items-center gap-1 mt-1 text-tertiary">
                      <Star className="w-3.5 h-3.5 fill-tertiary" />
                      <span className="font-headline text-sm font-bold">4.8</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-on-surface-variant mb-6 line-clamp-2">Leading expert in robotic-assisted heart procedures and futuristic valve repair techniques.</p>
                <button className="w-full py-3 rounded-lg border border-outline-variant text-on-surface font-headline font-bold hover:border-primary hover:text-primary transition-all">Select Specialist</button>
              </div>
              
              {/* Other Doctor 2 */}
              <div className="surface-container rounded-xl p-6 border border-outline-variant hover:border-primary/50 transition-all group mt-[-100px] md:mt-0 xl:mt-0 col-span-1 md:col-span-2 lg:col-span-1"> {/* Layout fix for span */}
                 <div className="flex gap-4 items-start mb-6">
                  <div className="relative w-16 h-16 shrink-0">
                     <Image fill sizes="64px" alt="Doctor" className="rounded-lg object-cover border border-outline" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuI91n_uPJXt6pigicQS_yeCFF4kEdFDK1ouEksfp3NofESFhIqVyo2wp2jW78V8CR8BAPXJBl1v-jq8ahpfrkUI1QzJF8uapq2k5XIZVzBeFFBQ9973Iz2eukpsJojFGdfRLtsd9Qm8anWdx30jf1WGFxH-Enh6-3zBfJdb7J9Oxmn5yKeCgjTlgOy3SFx49g1N_PRC7K8yJ74SsIP8RipP5vXE9ZIh2_w_J-Ow6hJd53Ngn4YrPyxK2RT9aKbliXnZsGxj8GuAsN"/>
                  </div>
                  <div>
                    <h3 className="font-headline font-bold text-lg text-on-surface">Dr. Elena Rossi</h3>
                    <p className="font-label text-xs tracking-wider text-on-surface-variant uppercase">Geneticist</p>
                    <div className="flex items-center gap-1 mt-1 text-tertiary">
                      <Star className="w-3.5 h-3.5 fill-tertiary" />
                      <span className="font-headline text-sm font-bold">4.7</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-on-surface-variant mb-6 line-clamp-2">Specializing in personalized medicine and high-fidelity genetic profiling.</p>
                <button className="w-full py-3 rounded-lg border border-outline-variant text-on-surface font-headline font-bold hover:border-primary hover:text-primary transition-all">Select Specialist</button>
              </div>

               {/* View All Doctors Link */}
              <div className="surface-container border border-dashed border-outline-variant rounded-xl p-6 flex flex-col items-center justify-center gap-2 group cursor-pointer hover:bg-surface-variant transition-colors min-h-[220px]">
                <Users className="w-8 h-8 text-on-surface-variant group-hover:text-primary transition-colors" />
                <span className="font-headline font-bold text-on-surface-variant group-hover:text-on-surface">View All 42 Specialists</span>
              </div>
            </div>

            {/* Schedule Section (Step 2 Preview) */}
            <section className="mt-12 space-y-6">
              <div className="flex justify-between items-end">
                <h2 className="text-2xl font-headline font-bold text-on-surface">Choose Date & <span className="text-primary neon-text-primary">Time</span></h2>
                <div className="font-label text-xs text-on-surface-variant flex gap-4">
                  <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-secondary"></span> Selected</span>
                  <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-surface-container-highest"></span> Available</span>
                </div>
              </div>
              <div className="surface-container-high rounded-xl p-6 border border-outline-variant/60">
                <div className="flex gap-4 overflow-x-auto pb-4 mb-8">
                  <button className="flex-1 min-w-[80px] py-4 rounded-lg border-2 border-secondary bg-secondary/5 text-center transition-all shadow-[0_0_15px_rgba(0,255,204,0.1)]">
                    <span className="block font-label text-xs uppercase text-secondary">Mon</span>
                    <span className="block font-headline font-bold text-xl text-secondary">14</span>
                  </button>
                  <button className="flex-1 min-w-[80px] py-4 rounded-lg border border-outline-variant hover:border-secondary/50 text-center transition-all group">
                    <span className="block font-label text-xs uppercase text-on-surface-variant group-hover:text-secondary">Tue</span>
                    <span className="block font-headline font-bold text-xl text-on-surface group-hover:text-secondary">15</span>
                  </button>
                  <button className="flex-1 min-w-[80px] py-4 rounded-lg border border-outline-variant hover:border-secondary/50 text-center transition-all group">
                    <span className="block font-label text-xs uppercase text-on-surface-variant group-hover:text-secondary">Wed</span>
                    <span className="block font-headline font-bold text-xl text-on-surface group-hover:text-secondary">16</span>
                  </button>
                  <button className="flex-1 min-w-[80px] py-4 rounded-lg border border-outline-variant hover:border-secondary/50 text-center transition-all group">
                    <span className="block font-label text-xs uppercase text-on-surface-variant group-hover:text-secondary">Thu</span>
                    <span className="block font-headline font-bold text-xl text-on-surface group-hover:text-secondary">17</span>
                  </button>
                  <button className="flex-1 min-w-[80px] py-4 rounded-lg border border-outline-variant hover:border-secondary/50 text-center transition-all group">
                    <span className="block font-label text-xs uppercase text-on-surface-variant group-hover:text-secondary">Fri</span>
                    <span className="block font-headline font-bold text-xl text-on-surface group-hover:text-secondary">18</span>
                  </button>
                </div>
                
                <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                  <button className="py-3 rounded-lg border border-outline-variant text-sm font-label hover:border-primary hover:text-primary hover:shadow-[0_0_10px_rgba(255,45,120,0.2)] transition-all">09:00 AM</button>
                  <button className="py-3 rounded-lg border border-outline-variant text-sm font-label hover:border-primary hover:text-primary hover:shadow-[0_0_10px_rgba(255,45,120,0.2)] transition-all">10:30 AM</button>
                  <button className="py-3 rounded-lg border-2 border-primary bg-primary/10 text-primary text-sm font-label shadow-[0_0_15px_rgba(255,45,120,0.2)]">11:15 AM</button>
                  <button className="py-3 rounded-lg border border-outline-variant text-sm font-label hover:border-primary hover:text-primary hover:shadow-[0_0_10px_rgba(255,45,120,0.2)] transition-all">01:45 PM</button>
                  <button className="py-3 rounded-lg border border-outline-variant text-sm font-label hover:border-primary hover:text-primary hover:shadow-[0_0_10px_rgba(255,45,120,0.2)] transition-all">02:30 PM</button>
                  <button className="py-3 rounded-lg border border-outline-variant text-sm font-label opacity-30 cursor-not-allowed">03:15 PM</button>
                  <button className="py-3 rounded-lg border border-outline-variant text-sm font-label hover:border-primary hover:text-primary hover:shadow-[0_0_10px_rgba(255,45,120,0.2)] transition-all">04:00 PM</button>
                  <button className="py-3 rounded-lg border border-outline-variant text-sm font-label hover:border-primary hover:text-primary hover:shadow-[0_0_10px_rgba(255,45,120,0.2)] transition-all">05:30 PM</button>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Confirmation Summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="surface-container-highest rounded-2xl p-8 border border-outline-variant relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{background: 'repeating-linear-gradient(0deg, #fff, #fff 1px, transparent 1px, transparent 4px)'}}></div>
                <h3 className="text-xl font-headline font-bold text-on-surface mb-6 border-b border-outline-variant pb-4 relative z-10">Booking <span className="text-primary neon-text-primary">Summary</span></h3>
                
                <div className="space-y-6 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-surface-variant flex items-center justify-center border border-outline-variant shrink-0">
                      <User className="text-secondary w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-label text-on-surface-variant uppercase tracking-tighter">Doctor</span>
                      <span className="block font-headline font-bold text-on-surface">Dr. Sarah Vance</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-lg bg-surface-variant flex items-center justify-center border border-outline-variant shrink-0">
                      <Calendar className="text-secondary w-5 h-5" />
                    </div>
                    <div>
                         <span className="block text-xs font-label text-on-surface-variant uppercase tracking-tighter">Schedule</span>
                      <span className="block font-headline font-bold text-on-surface">Oct 14, 2024 • 11:15 AM</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-surface-variant flex items-center justify-center border border-outline-variant shrink-0">
                      <CreditCard className="text-secondary w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-label text-on-surface-variant uppercase tracking-tighter">Session Fee</span>
                      <span className="block font-headline font-bold text-on-surface">$145.00</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-outline-variant relative z-10">
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-headline font-bold text-lg text-on-surface">Total Due</span>
                    <span className="text-2xl font-headline font-extrabold text-secondary neon-text-secondary">$145.00</span>
                  </div>
                  <div className="space-y-4">
                    <button className="w-full py-4 rounded-xl bg-primary text-on-primary font-headline font-extrabold text-lg shadow-[0_0_20px_rgba(255,45,120,0.4)] hover:shadow-[0_0_30px_rgba(255,45,120,0.6)] transition-all active:scale-95">Confirm & Pay</button>
                    <p className="text-center text-xs text-on-surface-variant font-body px-4">By confirming, you agree to our <a className="text-secondary hover:underline" href="#">Telehealth Terms of Service</a>.</p>
                  </div>
                </div>
              </div>

              {/* Help Card */}
              <div className="surface-container rounded-xl p-6 border border-tertiary/20 flex gap-4 items-center">
                <div className="w-10 h-10 rounded-full bg-tertiary/10 flex items-center justify-center border border-tertiary/30 shrink-0">
                  <HeadsetIcon className="text-tertiary w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-headline font-bold text-sm text-on-surface">Need Assistance?</h4>
                  <p className="text-xs text-on-surface-variant">Our coordinators are available 24/7</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
