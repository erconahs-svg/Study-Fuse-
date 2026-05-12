import { motion } from 'motion/react';
import { ArrowRight, Zap, Shield, Sparkles, Brain, Code, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function LandingPage() {
  return (
    <div className="relative pt-20 pb-20 overflow-hidden min-h-screen">
      {/* 30 Grid Background */}
      <div className="grid-bg-3d opacity-20" />
      
      {/* Hero Section */}
      <section className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8"
        >
          <Sparkles className="w-4 h-4" />
          <span>Pakistan's First AI Academic Command Center</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-7xl md:text-[120px] font-display italic tracking-tighter leading-[0.8] mb-12 text-gradient-artistic"
        >
          Fuse Knowledge <br /> With Power.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          The elite education platform for MDCAT, medical, and professional students. 
          Powered by hyper-adaptive AI to ensure you rank among the top 1%.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link to="/login">
            <button className="px-10 py-5 bg-accent-blue text-black rounded-full font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform shadow-[0_0_20px_rgba(0,209,255,0.3)]">
              Start Academic Mission
            </button>
          </Link>
          <button className="px-10 py-5 bg-white/5 border border-white/10 text-white rounded-full font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-colors">
            Watch Presentation
          </button>
        </motion.div>
      </section>

      {/* Feature Grids */}
      <section className="container mx-auto px-6 py-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard 
            icon={Brain}
            title="AI Study Tutor"
            description="24/7 hyper-intelligent tutor that explains complex medical concepts in seconds."
            color="blue"
          />
          <FeatureCard 
            icon={Zap}
            title="Smart Rankings"
            description="Gamified leaderboard systems calibrated for MDCAT competition standards."
            color="purple"
          />
          <FeatureCard 
            icon={Shield}
            title="Secure Labs"
            description="Data-driven test simulations that predict your actual exam performance with 98% accuracy."
            color="orange"
          />
        </div>
      </section>

      {/* Pricing */}
      <section className="container mx-auto px-6 py-32 border-t border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black mb-4">Elite Plans for Elite Students.</h2>
          <p className="text-white/50">Choose your path to excellence.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <PricingCard tier="Basic" price="Free" features={['AI Study Basics', 'Public Forums', 'Basic Dashboard']} />
          <PricingCard tier="Premium" price="$19/mo" features={['Full AI Tutor Access', 'MDCAT Mock Tests', 'Study Groups', 'Streak Protection']} popular />
          <PricingCard tier="Institutional" price="Custom" features={['University Wide', 'Bulk Licensing', 'Admin Analytics', 'Dedicated Coach']} />
        </div>
      </section>

      {/* FAQ */}
      <section className="container mx-auto px-6 py-32 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-black mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <FAQItem question="How accurate is the AI Tutor?" answer="Our AI is trained on medical journals and official MDCAT/FSC curricula with a 99% accuracy rate on core concepts." />
            <FAQItem question="Is this only for Pakistani students?" answer="While optimized for the Pakistani curriculum (MDCAT/FSC), our AI and courses cover global medical standards." />
            <FAQItem question="Can I use it offline?" answer="Premium users can download high-quality lecture videos for offline viewing on mobile devices." />
          </div>
        </div>
      </section>
    </div>
  );
}

function PricingCard({ tier, price, features, popular }: any) {
  return (
    <div className={cn(
      "p-8 rounded-3xl border flex flex-col gap-6 backdrop-blur-md transition-all group perspective-1000",
      popular ? "bg-accent-blue/5 border-accent-blue/30 shadow-2xl shadow-accent-blue/10 z-10" : "bg-white/[0.02] border-white/5"
    )}>
      <motion.div 
        whileHover={{ rotateX: 10, rotateY: -10, translateZ: 20 }}
        className="preserve-3d flex flex-col gap-6 h-full"
      >
        <div>
          <h4 className="text-xs font-bold mb-2 uppercase tracking-widest text-text-dim">{tier}</h4>
          <div className="text-5xl font-black font-display italic">{price}</div>
        </div>
        <ul className="space-y-4 flex-1">
          {features.map((f: string) => (
            <li key={f} className="flex items-center gap-3 text-sm text-text-dim">
              <Sparkles className="w-4 h-4 text-accent-blue" />
              {f}
            </li>
          ))}
        </ul>
        <button className={cn(
          "w-full py-4 rounded-full font-black text-[10px] uppercase tracking-widest transition-all",
          popular ? "bg-accent-blue text-black hover:shadow-lg shadow-accent-blue/20" : "bg-white/5 border border-white/10 text-white hover:bg-white/10"
        )}>
          Select Blueprint
        </button>
      </motion.div>
    </div>
  );
}

function FAQItem({ question, answer }: any) {
  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
      <h4 className="font-bold mb-2">{question}</h4>
      <p className="text-white/50 text-sm">{answer}</p>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description, color }: any) {
  const colors: any = {
    blue: 'text-accent-blue bg-accent-blue/10 border-accent-blue/20 shadow-[0_0_15px_rgba(0,209,255,0.1)]',
    purple: 'text-accent-purple bg-accent-purple/10 border-accent-purple/20 shadow-[0_0_15px_rgba(157,0,255,0.1)]',
    orange: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  };

  return (
    <motion.div 
      whileHover={{ y: -5, rotateX: 5, rotateY: -5 }}
      style={{ perspective: 1000 }}
      className="p-10 rounded-2xl bg-surface border border-border-dim backdrop-blur-sm group hover:border-white/20 transition-all preserve-3d shadow-xl"
    >
      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-8 shadow-inner", colors[color])}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-2xl font-display italic font-black mb-4">{title}</h3>
      <p className="text-text-dim leading-relaxed text-sm">{description}</p>
    </motion.div>
  );
}
