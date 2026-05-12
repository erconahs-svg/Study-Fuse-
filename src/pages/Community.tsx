import { motion } from 'motion/react';
import { Users, Hash, Circle, Plus, MessageSquare, Video } from 'lucide-react';
import { cn } from '../lib/utils';

const ROOMS = [
  { id: '1', name: 'MDCAT Intensive 2026', type: 'Study Group', members: 450, active: 12 },
  { id: '2', name: 'Bio-Chem Logic Lab', type: 'Discussion', members: 120, active: 5 },
  { id: '3', name: 'Dr. Khan Live Q&A', type: 'Live Room', members: 1200, active: 89, isLive: true },
  { id: '4', name: 'Medical Ethics Lounge', type: 'Social', members: 89, active: 2 },
];

export default function Community() {
  return (
    <div className="space-y-8 pb-20">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black mb-2 font-display italic">Student Union</h1>
          <p className="text-text-dim">Collaborate with the top 1% across Pakistan.</p>
        </div>
        <button className="px-8 py-3 bg-accent-blue text-black rounded-full font-black text-xs uppercase tracking-widest hover:scale-[1.02] transition-transform shadow-[0_0_15px_rgba(0,209,255,0.3)]">
          Create Room
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Rooms List */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
          {ROOMS.map((room) => (
            <motion.div
              layout
              key={room.id}
              className="p-8 rounded-2xl bg-surface border border-border-dim hover:border-white/20 transition-all cursor-pointer relative group overflow-hidden"
            >
              <div className="absolute top-[-50px] right-[-50px] w-32 h-32 bg-accent-blue/5 blur-[50px] group-hover:bg-accent-blue/10 transition-colors" />
              {room.isLive && (
                <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 bg-red-600 rounded-lg text-[10px] font-black uppercase ring-1 ring-red-400/50 animate-pulse">
                  <div className="w-1.5 h-1.5 bg-white rounded-full" />
                  Live Lab
                </div>
              )}
              <div className="flex gap-5 mb-8 relative z-10">
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-lg transition-transform group-hover:scale-110",
                  room.isLive ? "bg-red-500 shadow-red-500/20" : "bg-accent-blue/10 border border-accent-blue/20 text-accent-blue"
                )}>
                  {room.isLive ? <Video className="w-7 h-7 text-white" /> : <Hash className="w-7 h-7" />}
                </div>
                <div>
                  <h3 className="text-xl font-bold group-hover:text-accent-blue transition-colors">{room.name}</h3>
                  <span className="text-[10px] font-black text-text-dim uppercase tracking-widest">{room.type}</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs relative z-10">
                <div className="flex items-center gap-1.5 text-text-dim font-bold uppercase tracking-wider">
                  <Users className="w-4 h-4" />
                  {room.members}
                </div>
                <div className="flex items-center gap-1.5 text-green-400 font-bold uppercase tracking-wider">
                  <Circle className="w-1.5 h-1.5 fill-current animate-pulse" />
                  {room.active} online
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Sidebar Interactions */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
            <h4 className="font-bold flex items-center gap-2 mb-4">
              <MessageSquare className="w-4 h-4 text-blue-400" />
              Recent Activities
            </h4>
            <div className="space-y-4">
              <ActivityItem user="Ahmad" action="joined" target="MDCAT 2026" />
              <ActivityItem user="Sara" action="posted in" target="Logic Lab" />
              <ActivityItem user="Zain" action="reached" target="Level 25" />
            </div>
          </div>
          <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
            <h4 className="font-black text-xl mb-2">Weekly Spotlight</h4>
            <p className="text-sm opacity-80 mb-4">Top contributors this week earn 2x AI credits and exclusive badges.</p>
            <button className="w-full py-3 bg-white text-blue-600 font-bold rounded-xl text-sm">
              View Spotlight
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActivityItem({ user, action, target }: any) {
  return (
    <div className="text-xs">
      <span className="font-bold text-white">{user}</span>
      <span className="text-white/40"> {action} </span>
      <span className="font-bold text-blue-400">{target}</span>
    </div>
  );
}
