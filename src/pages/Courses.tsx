import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Star, Clock, User, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

const CATEGORIES = ['All', 'Medical', 'MDCAT', 'FSC', 'University', 'Biochemistry', 'Computer', 'Pakstudy', 'Discipline', 'Biology', 'Physiology'];

const COURSES = [
  { id: '1', title: 'Neuro-Anatomy Mastery', instructor: 'Dr. Ahmad Khan', category: 'Medical', rating: 4.9, students: 2400, duration: '12h 40m', image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800' },
  { id: '2', title: 'MDCAT Bio-Hacks', instructor: 'Dr. Sara Ali', category: 'MDCAT', rating: 5.0, students: 8900, duration: '45h 15m', image: 'https://images.unsplash.com/photo-1532187875605-2fe35f744044?auto=format&fit=crop&q=80&w=800' },
  { id: '3', title: 'Physics for Toppers', instructor: 'Prof. Usman', category: 'FSC', rating: 4.8, students: 1200, duration: '22h 10m', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?auto=format&fit=crop&q=80&w=800' },
  { id: '4', title: 'Clinical Psychology 101', instructor: 'Dr. Zainab', category: 'University', rating: 4.7, students: 3500, duration: '18h 50m', image: 'https://images.unsplash.com/photo-1576091160550-217359f4ecf8?auto=format&fit=crop&q=80&w=800' },
  { id: '5', title: 'Biochemistry Foundations', instructor: 'Dr. Ahmad Khan', category: 'Biochemistry', rating: 4.9, students: 3200, duration: '15h 20m', image: 'https://images.unsplash.com/photo-1532187643603-ba119ca4109e?auto=format&fit=crop&q=80&w=800' },
  { id: '6', title: 'Computer Science Logic', instructor: 'Engr. Haris', category: 'Computer', rating: 4.8, students: 4500, duration: '20h 00m', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800' },
  { id: '7', title: 'Pakstudy: Heritage & History', instructor: 'Prof. Ahmed', category: 'Pakstudy', rating: 4.7, students: 1800, duration: '10h 30m', image: 'https://images.unsplash.com/photo-1587560699334-cc4ff634909a?auto=format&fit=crop&q=80&w=800' },
  { id: '8', title: 'The Discipline Protocol', instructor: 'Dr. Ahmad Khan', category: 'Discipline', rating: 5.0, students: 12000, duration: '5h 00m', image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800' },
  { id: '9', title: 'Advanced Molecular Biology', instructor: 'Dr. Fatima', category: 'Biology', rating: 4.9, students: 5120, duration: '28h 15m', image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=800' },
  { id: '10', title: 'Applied Human Physiology', instructor: 'Dr. Ahmad Khan', category: 'Physiology', rating: 5.0, students: 7800, duration: '35h 20m', image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800' },
];

export default function Courses() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = COURSES.filter(c => 
    (activeCategory === 'All' || c.category === activeCategory) &&
    (c.title.toLowerCase().includes(search.toLowerCase()) || 
     c.instructor.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-8 pb-20">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black mb-2 font-display italic">Knowledge Vault</h1>
          <p className="text-text-dim">Unlock premium courses designed for high-performance learning.</p>
        </div>
        <div className="flex gap-4 flex-col sm:flex-row">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim" />
            <input 
              type="text"
              placeholder="Search databases..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-white/[0.03] border border-border-dim rounded-full py-3 pl-12 pr-6 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 w-full sm:w-80 transition-all font-medium text-sm"
            />
          </div>
        </div>
      </header>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all shrink-0 border",
              activeCategory === cat 
                ? "bg-accent-blue text-black border-accent-blue shadow-[0_0_15px_rgba(0,209,255,0.4)]" 
                : "bg-white/[0.03] border-border-dim text-text-dim hover:text-white"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured Banner */}
      <section className="relative h-64 rounded-3xl overflow-hidden group cursor-pointer">
        <img 
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1600" 
          alt="Featured" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent flex items-center p-12">
          <div className="max-w-md space-y-4">
            <div className="inline-block px-3 py-1 bg-yellow-500 text-black text-xs font-black uppercase rounded">Top Rated</div>
            <h2 className="text-4xl font-black">Surgery Prep: The Masterclass</h2>
            <p className="text-white/70">Join Dr. Ahmad Khan in the most comprehensive surgery preparation course in Pakistan.</p>
            <button className="px-6 py-3 bg-white text-black font-bold rounded-xl flex items-center gap-2 group-hover:gap-4 transition-all">
              Enroll Now <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((course) => (
          <motion.div
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            key={course.id}
            className="group cursor-pointer"
          >
            <div className="relative aspect-video rounded-3xl overflow-hidden mb-4">
              <img 
                src={course.image} 
                alt={course.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 px-3 py-1 bg-black/40 backdrop-blur-md rounded-lg text-xs font-bold ring-1 ring-white/20">
                {course.category}
              </div>
              <div className="absolute bottom-4 right-4 px-2 py-1 bg-blue-600 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                <Star className="w-3 h-3 fill-current" />
                {course.rating}
              </div>
            </div>
            <div className="space-y-3 px-2">
              <h3 className="text-xl font-bold group-hover:text-blue-400 transition-colors leading-tight line-clamp-1">{course.title}</h3>
              <div className="flex items-center gap-4 text-sm text-white/40">
                <span className="flex items-center gap-1.5 font-medium"><User className="w-4 h-4" /> {course.instructor}</span>
                <span className="flex items-center gap-1.5 font-medium"><Clock className="w-4 h-4" /> {course.duration}</span>
              </div>
              <div className="flex items-center justify-between pt-2">
                <div className="text-lg font-black text-white">$49.99</div>
                <div className="text-xs font-bold text-white/30 uppercase tracking-tighter">{course.students.toLocaleString()} Students</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
