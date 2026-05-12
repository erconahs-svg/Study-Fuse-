import { motion } from 'motion/react';
import { User, Settings, CreditCard, Share2, Award, Zap, ShieldCheck, Flame } from 'lucide-react';
import { useUserStore, useAppStore } from '../lib/store';
import { cn } from '../lib/utils';

export default function Profile() {
  const { streak } = useAppStore();
  
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <header className="flex flex-col md:flex-row items-center gap-8 p-10 rounded-2xl bg-surface border border-border-dim relative overflow-hidden">
        <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-accent-blue/10 blur-[100px] pointer-events-none" />
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center text-4xl font-display font-black italic border-4 border-white/5 shadow-2xl relative z-10">
          AK
        </div>
        <div className="flex-1 text-center md:text-left relative z-10">
          <h1 className="text-4xl font-black mb-2 font-display italic">Ahmad Khan</h1>
          <p className="text-text-dim/60 mb-6 font-bold uppercase tracking-widest text-[10px]">Medical Cadet | ID: SF-2026-X99</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <Badge label="Elite Student" icon={Zap} color="blue" />
            <Badge label="Verified Topper" icon={ShieldCheck} color="purple" />
          </div>
        </div>
        <button className="px-8 py-3 bg-white/[0.03] border border-border-dim rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-white/[0.08] transition-all flex items-center gap-2 relative z-10">
          <Settings className="w-4 h-4 text-text-dim" />
          Edit Identity
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Referral System */}
        <section className="p-10 rounded-2xl bg-accent-blue text-black relative overflow-hidden group shadow-[0_10px_30px_rgba(0,209,255,0.2)]">
          <div className="absolute -bottom-10 -right-10 opacity-10 group-hover:rotate-12 transition-transform">
            <Share2 size={240} />
          </div>
          <h3 className="text-3xl font-display italic font-black mb-4 flex items-center gap-2">
            Viral Loop Engine
          </h3>
          <p className="text-black/70 mb-8 font-bold leading-relaxed">Invite 5 friends to join the elite. Earn 5,000 XP and unlock "Founder" status.</p>
          <div className="flex gap-2">
            <div className="flex-1 bg-black/10 p-4 rounded-xl font-mono text-sm border border-black/10 text-black/80">
              SF-REF-AHMAD26
            </div>
            <button className="px-8 bg-black text-white font-black text-xs uppercase tracking-widest rounded-xl hover:bg-black/90 transition-colors">
              Copy
            </button>
          </div>
        </section>

        {/* Subscription */}
        <section className="p-10 rounded-2xl bg-surface border border-border-dim flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-text-dim mb-4">Account Status</h3>
            <div className="text-3xl font-display italic font-black mb-2">Elite Pro Tier</div>
            <p className="text-text-dim/50 text-xs font-medium mb-8">Next billing cycle: June 12th, 2026.</p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-white/[0.03] border border-border-dim rounded-xl">
              <div className="flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-text-dim" />
                <span className="font-mono text-xs opacity-80 uppercase tracking-widest">VISA **** 4242</span>
              </div>
              <button className="text-[10px] font-black text-accent-blue uppercase tracking-widest hover:underline">Update</button>
            </div>
            <button className="w-full py-4 bg-white/[0.03] border border-border-dim rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-red-500/10 hover:text-red-400 hover:border-red-400/20 transition-all">
              Terminate Protocol
            </button>
          </div>
        </section>
      </div>

      {/* Accomplishments */}
      <section className="p-10 rounded-2xl bg-surface border border-border-dim pb-16">
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-text-dim mb-10 flex items-center gap-2">
           Achievement Vault
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          <Achievement icon={Zap} title="Speed Demon" description="10 modules in 24h" />
          <Achievement icon={Flame} title="Unstoppable" description="30 day study streak" />
          <Achievement icon={User} title="Early Bird" description="Active before 6 AM" />
          <Achievement icon={ShieldCheck} title="Verified Rank" description="95% in simulation" />
        </div>
      </section>
    </div>
  );
}

function Badge({ label, icon: Icon, color }: any) {
  const colors: any = {
    blue: 'bg-accent-blue/10 text-accent-blue border-accent-blue/20',
    purple: 'bg-accent-purple/10 text-accent-purple border-accent-purple/20',
  };
  return (
    <div className={cn("flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border", colors[color])}>
      <Icon className="w-3.5 h-3.5" />
      {label}
    </div>
  );
}

function Achievement({ icon: Icon, title, description }: any) {
  return (
    <div className="flex flex-col items-center text-center group transition-transform hover:scale-105">
      <div className="w-20 h-20 rounded-2xl bg-white/[0.03] border border-border-dim flex items-center justify-center mb-4 group-hover:bg-accent-blue/10 group-hover:border-accent-blue/20 transition-all shadow-sm">
        <Icon className="w-8 h-8 text-text-dim group-hover:text-accent-blue transition-colors" />
      </div>
      <h4 className="font-bold text-xs uppercase tracking-widest mb-1">{title}</h4>
      <p className="text-[10px] text-text-dim/50 font-medium px-2">{description}</p>
    </div>
  );
}
