import { motion } from 'motion/react';
import { 
  Trophy, 
  Flame, 
  Target, 
  Clock, 
  ArrowUpRight,
  Play,
  RotateCcw,
  TrendingUp
} from 'lucide-react';
import { useAppStore } from '../lib/store';
import { cn } from '../lib/utils';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { name: 'Mon', xp: 400 },
  { name: 'Tue', xp: 300 },
  { name: 'Wed', xp: 200 },
  { name: 'Thu', xp: 600 },
  { name: 'Fri', xp: 800 },
  { name: 'Sat', xp: 500 },
  { name: 'Sun', xp: 900 },
];

export default function Dashboard() {
  const { streak, level } = useAppStore();

  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 pb-20 relative">
      <div className="grid-bg-3d opacity-5 scale-150 rotate-12 pointer-events-none" />
      
      {/* Main Content Area */}
      <div className="xl:col-span-3 space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
               <span className="text-xs font-bold tracking-widest text-text-dim uppercase">Command Center</span>
               <span className="text-xs text-text-dim/50">/</span>
               <span className="text-xs font-bold tracking-widest text-text-dim uppercase">DR. AHMAD KHAN RAD</span>
            </div>
            <h1 className="text-4xl font-black tracking-tight">Hey Bilal, ready to fuse?</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 bg-orange-500/10 border border-orange-500/20 text-orange-500 rounded-full text-xs font-black uppercase tracking-widest animate-pulse">
              🔥 {streak} Day Streak
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-blue to-accent-purple border border-white/20" />
          </div>
        </header>

        {/* AI Analysis Panel */}
        <div className="p-8 rounded-2xl bg-gradient-to-br from-accent-blue/5 to-accent-purple/5 border border-border-dim relative overflow-hidden group">
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-accent-blue/10 blur-[80px] -z-10 group-hover:bg-accent-blue/20 transition-colors" />
          <h2 className="text-2xl font-bold mb-4">Adaptive Intelligence Report</h2>
          <p className="text-text-dim leading-relaxed mb-6 max-w-2xl">
            I've analyzed your MDCAT Biology performance. You're 12% away from the 'Top 100' rank bracket. 
            Shall we start with Mitochondrial Bioenergetics?
          </p>
          <div className="flex gap-4">
            <button className="px-8 py-3 bg-accent-blue text-black rounded-full font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform">
              Start AI Lab
            </button>
            <button className="px-8 py-3 bg-white/5 border border-border-dim text-white rounded-full font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-colors">
              Analyze Notes
            </button>
          </div>
        </div>

        {/* Heatmap Area */}
        <div className="p-8 rounded-2xl bg-surface border border-border-dim relative overflow-hidden group">
          <h3 className="text-xs font-bold text-text-dim uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-accent-blue" />
            Productivity Neural Map
          </h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D1FF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00D1FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="rgba(255,255,255,0.2)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  tick={{ fill: 'rgba(255,255,255,0.4)', fontWeight: 700 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#111', 
                    border: '1px solid rgba(255,255,255,0.1)', 
                    borderRadius: '12px',
                    fontSize: '12px'
                  }}
                  itemStyle={{ color: '#00D1FF' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="xp" 
                  stroke="#00D1FF" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorXp)" 
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Course Grid */}
        <section>
          <h3 className="text-xs font-bold text-text-dim uppercase tracking-[0.2em] mb-6">In-Progress Systems</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <ArtisticCourseCard title="Advanced Cell Biology" code="BIO" progress={78} />
             <ArtisticCourseCard title="Quantum Mechanics I" code="PHY" progress={32} color="purple" />
          </div>
        </section>
      </div>

      {/* Right Sidebar Stats */}
      <div className="space-y-8">
        <section>
           <h3 className="text-xs font-bold text-text-dim uppercase tracking-[0.2em] mb-4">Rank Prediction</h3>
           <div className="flex items-end gap-2">
              <span className="text-6xl font-black">99.8</span>
              <span className="text-accent-blue font-bold text-xl mb-3">th</span>
           </div>
           <p className="text-xs text-text-dim mt-2">Percentile probability based on recent mock tests.</p>
        </section>

        <section className="space-y-4">
           <h3 className="text-xs font-bold text-text-dim uppercase tracking-[0.2em]">Daily Missions</h3>
           <MissionCard label="Solve 20 MCQs" current={12} total={20} color="blue" />
           <MissionCard label="AI Voice Summary" current={0} total={1} color="purple" />
        </section>

        <section className="p-6 rounded-2xl bg-surface border border-border-dim">
           <h3 className="text-xs font-bold text-text-dim uppercase tracking-[0.2em] mb-6">Leaderboard</h3>
           <div className="space-y-4">
              <MiniLeaderItem rank={1} name="Zainab Ahmed" xp="4,820" />
              <MiniLeaderItem rank={2} name="Ali Raza" xp="4,750" isDim />
           </div>
        </section>
      </div>
    </div>
  );
}

function ArtisticCourseCard({ title, code, progress, color = 'blue' }: any) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2 }}
      style={{ perspective: 1000 }}
      className="aspect-[16/9] rounded-2xl bg-surface border border-border-dim overflow-hidden relative group cursor-pointer lg:h-60 preserve-3d shadow-2xl"
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none translate-z-[-20px]">
        <span className="text-8xl font-black font-display italic opacity-5 group-hover:opacity-10 transition-opacity">
          {code}
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black to-transparent">
        <div className="text-[10px] font-bold text-text-dim uppercase tracking-widest mb-1">In Progress</div>
        <h4 className="text-lg font-bold mb-4">{title}</h4>
        <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
           <div 
             className={cn("h-full rounded-full transition-all duration-1000", color === 'blue' ? "bg-accent-blue shadow-[0_0_10px_#00D1FF]" : "bg-accent-purple shadow-[0_0_10px_#9D00FF]")}
             style={{ width: `${progress}%` }}
           />
        </div>
      </div>
    </motion.div>
  );
}

function MissionCard({ label, current, total, color }: any) {
  const percent = (current / total) * 100;
  return (
    <div className="p-4 rounded-xl bg-white/[0.03] border border-border-dim space-y-3">
       <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider">
          <span className="text-text-dim">{label}</span>
          <span className={color === 'blue' ? "text-accent-blue" : "text-accent-purple"}>{current}/{total}</span>
       </div>
       <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
          <div 
            className={cn("h-full rounded-full", color === 'blue' ? "bg-accent-blue" : "bg-accent-purple")}
            style={{ width: `${percent}%` }}
          />
       </div>
    </div>
  );
}

function MiniLeaderItem({ rank, name, xp, isDim }: any) {
  return (
    <div className={cn("flex items-center justify-between transition-opacity", isDim && "opacity-40")}>
       <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded bg-white/10 flex items-center justify-center text-[10px] font-bold">
            {rank}
          </div>
          <span className="text-xs font-medium">{name}</span>
       </div>
       <span className="text-xs font-bold">{xp} XP</span>
    </div>
  );
}

function StatBadge({ icon: Icon, value, label, color }: any) {
  const colors: any = {
    orange: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
    blue: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  };

  return (
    <div className={cn("px-4 py-2 rounded-2xl border flex items-center gap-3 backdrop-blur-sm", colors[color])}>
      <Icon className="w-5 h-5" />
      <div>
        <div className="text-xs uppercase font-bold opacity-60 leading-none mb-0.5">{label}</div>
        <div className="text-lg font-black leading-none">{value}</div>
      </div>
    </div>
  );
}

function ProgressCard({ title, progress, category }: any) {
  return (
    <div className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer group">
      <div className="text-xs font-bold text-white/40 uppercase mb-2 tracking-wider">{category}</div>
      <h4 className="text-lg font-bold mb-6 group-hover:text-blue-400 transition-colors">{title}</h4>
      <div className="space-y-2">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-white/40">Completion</span>
          <span className="font-bold">{progress}%</span>
        </div>
        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-blue-600 rounded-full"
          />
        </div>
      </div>
    </div>
  );
}
