import { motion } from 'motion/react';
import { Trophy, Medal, Crown, TrendingUp, Search } from 'lucide-react';
import { cn } from '../lib/utils';

const LEADERS = [
  { id: '1', name: 'Ahmad Khan', level: 45, xp: 45200, avatar: 'AK', isTop: true },
  { id: '2', name: 'Sara Ali', level: 42, xp: 42100, avatar: 'SA', isTop: true },
  { id: '3', name: 'Zainab Rashid', level: 39, xp: 39800, avatar: 'ZR', isTop: true },
  { id: '4', name: 'Umar Farooq', level: 35, xp: 35600, avatar: 'UF' },
  { id: '5', name: 'Hina Malik', level: 33, xp: 33200, avatar: 'HM' },
  { id: '6', name: 'Bilal Shahid', level: 30, xp: 30500, avatar: 'BS' },
];

export default function Leaderboard() {
  return (
    <div className="space-y-8 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black mb-2 font-display italic text-gradient-artistic">Hall of Fuses</h1>
          <p className="text-text-dim">The legends of Study Fuse. Compete for the ultimate rank.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim" />
          <input 
            type="text"
            placeholder="Search students..."
            className="bg-white/[0.03] border border-border-dim rounded-full py-3 pl-12 pr-6 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 w-full md:w-64 transition-all text-sm"
          />
        </div>
      </header>

      {/* Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end max-w-5xl mx-auto py-12">
        <PodiumCard leader={LEADERS[1]} position={2} />
        <PodiumCard leader={LEADERS[0]} position={1} />
        <PodiumCard leader={LEADERS[2]} position={3} />
      </div>

      {/* List */}
      <div className="rounded-2xl bg-surface border border-border-dim overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/[0.02] text-[10px] text-text-dim uppercase tracking-[0.2em]">
            <tr>
              <th className="px-8 py-4">Rank</th>
              <th className="px-8 py-4">Student</th>
              <th className="px-8 py-4">Power Level</th>
              <th className="px-8 py-4">Total XP</th>
              <th className="px-8 py-4 text-right">Trend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-dim">
            {LEADERS.map((leader, index) => (
              <motion.tr 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                key={leader.id} 
                className="hover:bg-white/[0.02] transition-colors group"
              >
                <td className="px-8 py-6 font-bold text-text-dim/50">#0{index + 1}</td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-blue/10 to-accent-purple/10 border border-border-dim text-accent-blue flex items-center justify-center font-bold text-xs">
                      {leader.avatar}
                    </div>
                    <span className="font-bold group-hover:text-accent-blue transition-colors">{leader.name}</span>
                  </div>
                </td>
                <td className="px-8 py-6 font-medium text-sm">Level {leader.level}</td>
                <td className="px-8 py-6 font-mono text-xs text-text-dim">{leader.xp.toLocaleString()} XP</td>
                <td className="px-8 py-6 text-right font-bold text-green-400 text-xs">
                  <TrendingUp className="w-4 h-4 inline mr-1" />
                  +12%
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PodiumCard({ leader, position }: any) {
  const isFirst = position === 1;
  
  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={cn(
        "relative p-8 rounded-3xl flex flex-col items-center gap-4 text-center overflow-hidden",
        isFirst ? "bg-blue-600 h-[320px] shadow-2xl shadow-blue-500/30 ring-4 ring-blue-400/20" : "bg-white/5 border border-white/10 h-[280px]"
      )}
    >
      <div className={cn(
        "w-16 h-16 rounded-2xl flex items-center justify-center font-black text-2xl shadow-xl mb-2",
        isFirst ? "bg-white text-blue-600 shadow-white/20" : "bg-white/10 text-white shadow-black/20"
      )}>
        {leader.avatar}
      </div>
      <div>
        <h3 className="text-xl font-bold mb-1">{leader.name}</h3>
        <span className={cn("text-xs font-bold uppercase", isFirst ? "text-white/60" : "text-white/40")}>Level {leader.level}</span>
      </div>
      <div className="mt-auto flex flex-col items-center">
        {isFirst ? <Crown className="w-8 h-8 text-yellow-400 mb-2 fill-current" /> : <Medal className={cn("w-8 h-8 mb-2", position === 2 ? "text-slate-400" : "text-orange-600")} />}
        <span className="text-3xl font-black">{position === 1 ? '1st' : position === 2 ? '2nd' : '3rd'}</span>
      </div>
    </motion.div>
  );
}
