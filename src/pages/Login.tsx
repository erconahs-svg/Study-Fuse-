import { useState } from 'react';
import { motion } from 'motion/react';
import { Zap, Mail, Lock, ArrowRight, Github, Chrome } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useUserStore } from '../lib/store';
import { cn } from '../lib/utils';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const setUser = useUserStore((state) => state.setUser);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call and Google Sheets Data Store sync
    console.log('Syncing data to session and proposed Google Sheet engine...');
    
    setTimeout(() => {
      setUser({ name: 'Ahmad Khan', email, role: 'student' });
      setLoading(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Blurs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent-blue/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-purple/10 blur-[120px] rounded-full" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md p-10 rounded-3xl bg-surface border border-border-dim backdrop-blur-xl relative z-10"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-accent-blue to-accent-purple rounded-2xl shadow-xl shadow-accent-blue/20 mb-6">
            <Zap className="w-8 h-8 text-white fill-current" />
          </div>
          <h1 className="text-4xl font-black font-display italic mb-2">Initialize Pulse</h1>
          <p className="text-text-dim text-sm tracking-widest font-bold uppercase">Enter the Study Fuse Portal</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-[0.2em] text-text-dim ml-1">Access Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-dim/50" />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="cadet@studyfuse.com"
                className="w-full bg-white/[0.03] border border-border-dim rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 transition-all font-medium text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-[0.2em] text-text-dim ml-1">Neural Key</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-dim/50" />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/[0.03] border border-border-dim rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 transition-all font-medium text-sm"
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-accent-blue text-black rounded-full font-black text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_10px_20px_rgba(0,209,255,0.2)] flex items-center justify-center gap-2"
          >
            {loading ? 'Authenticating...' : (
              <>
                Ignite Portal
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </form>

        <div className="my-8 flex items-center gap-4">
          <div className="h-px flex-1 bg-border-dim" />
          <span className="text-[10px] font-black uppercase tracking-widest text-text-dim/50">Neural Sync</span>
          <div className="h-px flex-1 bg-border-dim" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="py-3 px-4 bg-white/[0.03] border border-border-dim rounded-xl flex items-center justify-center gap-3 hover:bg-white/5 transition-all">
            <Chrome className="w-5 h-5 text-accent-blue" />
            <span className="text-xs font-bold">Google</span>
          </button>
          <button className="py-3 px-4 bg-white/[0.03] border border-border-dim rounded-xl flex items-center justify-center gap-3 hover:bg-white/5 transition-all">
            <Github className="w-5 h-5 text-white" />
            <span className="text-xs font-bold">Github</span>
          </button>
        </div>

        <p className="mt-10 text-center text-xs text-text-dim font-medium">
          New cadet? <Link to="/" className="text-accent-blue hover:underline">Apply for commission</Link>
        </p>
      </motion.div>
    </div>
  );
}
