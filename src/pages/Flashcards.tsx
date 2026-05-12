import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Layers, 
  ChevronLeft, 
  ChevronRight, 
  RotateCcw, 
  CheckCircle2, 
  XCircle,
  Brain,
  Zap,
  Target
} from 'lucide-react';
import { cn } from '../lib/utils';

interface Flashcard {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const ALL_CARDS: Flashcard[] = [
  // Biochemistry
  { id: 'b1', category: 'Biochemistry', question: 'What is the primary function of ATP in cells?', answer: 'ATP (Adenosine Triphosphate) acts as the main energy currency of the cell, providing energy for many biochemical processes.' },
  { id: 'b2', category: 'Biochemistry', question: 'What are the building blocks of proteins?', answer: 'Amino acids are the building blocks of proteins, linked together by peptide bonds.' },
  
  // Computer
  { id: 'c1', category: 'Computer', question: 'What does RAM stand for?', answer: 'Random Access Memory. It is volatile memory used for short-term data storage while a computer is running.' },
  { id: 'c2', category: 'Computer', question: 'What is a "Logic Gate"?', answer: 'A physical device or idealized model that performs a Boolean function on one or more binary inputs.' },

  // Pakstudy
  { id: 'p1', category: 'Pakstudy', question: 'When did Pakistan gain independence?', answer: 'August 14, 1947.' },
  { id: 'p2', category: 'Pakstudy', question: 'Who was the first Governor-General of Pakistan?', answer: 'Quaid-e-Azam Muhammad Ali Jinnah.' },

  // Discipline
  { id: 'd1', category: 'Discipline', question: 'What is the "Pomodoro Technique"?', answer: 'A time management method using a timer to break work into intervals, traditionally 25 minutes in length, separated by short breaks.' },
  { id: 'd2', category: 'Discipline', question: 'Define "Deep Work".', answer: 'Professional activities performed in a state of distraction-free concentration that push your cognitive capabilities to their limit.' },

  // Biology
  { id: 'bio1', category: 'Biology', question: 'What is the "Powerhouse" of the cell?', answer: 'The Mitochondrion. It is responsible for generating most of the cell\'s supply of adenosine triphosphate (ATP).' },
  { id: 'bio2', category: 'Biology', question: 'What process do plants use to convert sunlight into energy?', answer: 'Photosynthesis.' },

  // Physiology
  { id: 'phy1', category: 'Physiology', question: 'What is Homeostasis?', answer: 'The tendency toward a relatively stable equilibrium between interdependent elements, especially as maintained by physiological processes.' },
  { id: 'phy2', category: 'Physiology', question: 'What is the role of hemoglobin in the blood?', answer: 'Hemoglobin is a protein in red blood cells that carries oxygen from the lungs to the rest of the body.' },
];

const CATEGORIES = ['All', 'Biochemistry', 'Computer', 'Pakstudy', 'Discipline', 'Biology', 'Physiology'];

export default function Flashcards() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [score, setScore] = useState({ correct: 0, incorrect: 0 });

  const filteredCards = useMemo(() => {
    return selectedCategory === 'All' 
      ? ALL_CARDS 
      : ALL_CARDS.filter(c => c.category === selectedCategory);
  }, [selectedCategory]);

  const currentCard = filteredCards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
    }, 150);
  };

  const handleScore = (type: 'correct' | 'incorrect') => {
    setScore(prev => ({ ...prev, [type]: prev[type] + 1 }));
    handleNext();
  };

  const resetProgress = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setScore({ correct: 0, incorrect: 0 });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 relative">
      <div className="grid-bg-3d opacity-5 -top-40 scale-125 pointer-events-none" />
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black font-display italic mb-2 tracking-tight flex items-center gap-3">
            <Layers className="text-accent-blue" />
            Neural Rewire
          </h1>
          <p className="text-text-dim text-sm font-bold uppercase tracking-[0.2em]">Active Recall Mission Protocol</p>
        </div>

        <div className="flex items-center gap-4 bg-surface p-2 rounded-2xl border border-border-dim backdrop-blur-sm">
          <div className="px-4 py-2 bg-green-500/10 rounded-xl border border-green-500/20 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-500" />
            <span className="text-xs font-black text-green-500">{score.correct}</span>
          </div>
          <div className="px-4 py-2 bg-red-500/10 rounded-xl border border-red-500/20 flex items-center gap-2">
            <XCircle className="w-4 h-4 text-red-500" />
            <span className="text-xs font-black text-red-500">{score.incorrect}</span>
          </div>
          <button 
            onClick={resetProgress}
            className="p-2 text-text-dim hover:text-white transition-colors"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className={cn(
              "px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border",
              selectedCategory === cat 
                ? "bg-accent-blue text-black border-accent-blue shadow-[0_0_15px_rgba(0,209,255,0.3)]" 
                : "bg-white/[0.03] text-text-dim border-border-dim hover:border-white/20"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Flashcard Area */}
      <div className="relative h-[450px] w-full perspective-1000">
        <AnimatePresence mode="wait">
          {currentCard && (
            <motion.div
              key={currentCard.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full h-full cursor-pointer"
              onClick={() => setIsFlipped(!isFlipped)}
            >
              <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="relative w-full h-full preserve-3d"
              >
                {/* Front */}
                <div className="absolute inset-0 backface-hidden bg-surface border-2 border-border-dim rounded-[32px] p-12 flex flex-col items-center justify-center text-center shadow-xl group overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-blue to-accent-purple opacity-50" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent-blue mb-8">
                    Querying Knowledge Base...
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold leading-tight">
                    {currentCard.question}
                  </h2>
                  <div className="mt-12 flex items-center gap-2 text-text-dim/40 text-[10px] font-bold uppercase tracking-widest animate-pulse">
                    Click to Reveal Data Node
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute bottom-8 right-8 text-white/5">
                    <Brain className="w-32 h-32" />
                  </div>
                </div>

                {/* Back */}
                <div 
                  className="absolute inset-0 backface-hidden bg-accent-blue/5 border-2 border-accent-blue/30 rounded-[32px] p-12 flex flex-col items-center justify-center text-center shadow-[inset_0_0_50px_rgba(0,209,255,0.05)] overflow-hidden"
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent-blue mb-8">
                    Data Decrypted
                  </span>
                  <p className="text-xl md:text-2xl font-medium leading-relaxed text-white">
                    {currentCard.answer}
                  </p>
                  
                  {/* Subject Badge */}
                  <div className="absolute top-8 right-8 px-3 py-1 bg-accent-blue/10 border border-accent-blue/20 rounded-full text-[8px] font-black uppercase tracking-widest text-accent-blue">
                    {currentCard.category}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-4">
        <button 
          onClick={handlePrev}
          className="p-4 bg-surface border border-border-dim rounded-2xl text-text-dim hover:text-white hover:border-white/20 transition-all flex items-center gap-2"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="hidden sm:block text-xs font-bold uppercase tracking-widest">Previous</span>
        </button>

        <div className="flex-1 flex gap-4 max-w-sm">
          <button 
            onClick={() => handleScore('incorrect')}
            className="flex-1 py-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-500/20 transition-all flex items-center justify-center gap-2"
          >
            <XCircle className="w-4 h-4" />
            Recalibrate
          </button>
          <button 
            onClick={() => handleScore('correct')}
            className="flex-1 py-4 bg-green-500/10 border border-green-500/20 text-green-500 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-green-500/20 transition-all flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(34,197,94,0.1)]"
          >
            <CheckCircle2 className="w-4 h-4" />
            Mastered
          </button>
        </div>

        <button 
          onClick={handleNext}
          className="p-4 bg-surface border border-border-dim rounded-2xl text-text-dim hover:text-white hover:border-white/20 transition-all flex items-center gap-2"
        >
          <span className="hidden sm:block text-xs font-bold uppercase tracking-widest">Next Node</span>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Stats Footnote */}
      <div className="flex items-center justify-center gap-6 pt-4 border-t border-border-dim">
        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-text-dim/60">
          <Target className="w-3 h-3 text-accent-blue" />
          Session Node: {currentIndex + 1} / {filteredCards.length}
        </div>
        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-text-dim/60">
          <Zap className="w-3 h-3 text-accent-purple" />
          Level Progress: {Math.round(((currentIndex + 1) / filteredCards.length) * 100)}%
        </div>
      </div>
    </div>
  );
}
