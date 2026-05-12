import { motion } from 'motion/react';
import { 
  Home, 
  LayoutDashboard, 
  BookOpen, 
  MessageSquare, 
  Users, 
  User,
  Trophy, 
  Settings, 
  LogOut,
  Zap,
  Layers
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';

export function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: BookOpen, label: 'Courses', path: '/courses' },
    { icon: Layers, label: 'Flashcards', path: '/flashcards' },
    { icon: MessageSquare, label: 'AI Tutor', path: '/tutor' },
    { icon: Users, label: 'Community', path: '/community' },
    { icon: Trophy, label: 'Leaderboard', path: '/leaderboard' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-20 md:w-64 bg-surface border-r border-border-dim flex flex-col z-50">
      <div className="p-8">
        <Link to="/" className="flex items-center gap-3">
          <span className="text-2xl font-display italic text-gradient-artistic hidden md:block">
            Study Fuse
          </span>
          <div className="w-8 h-8 md:hidden bg-gradient-to-br from-accent-blue to-accent-purple rounded-lg flex items-center justify-center">
             <Zap className="text-white w-4 h-4 fill-current" />
          </div>
        </Link>
      </div>

      <nav className="flex-1 px-4 py-8 space-y-4">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex items-center gap-3 p-3 rounded-lg transition-all duration-300 group relative text-sm",
              location.pathname === item.path 
                ? "bg-white/[0.03] text-white border border-white/[0.08]" 
                : "text-text-dim hover:text-white"
            )}
          >
            <item.icon className={cn(
              "w-5 h-5",
              location.pathname === item.path ? "text-accent-blue" : "group-hover:scale-110 transition-transform"
            )} />
            <span className="hidden md:block font-medium tracking-wide">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-border-dim">
        <Link to="/">
          <button className="w-full flex items-center gap-3 p-3 rounded-lg text-text-dim hover:text-red-400 hover:bg-red-400/5 transition-all text-sm">
            <LogOut className="w-5 h-5" />
            <span className="hidden md:block font-medium tracking-wide">Logout</span>
          </button>
        </Link>
      </div>
    </div>
  );
}
