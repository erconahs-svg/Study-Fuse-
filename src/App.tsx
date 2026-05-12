import { Sidebar } from './components/Sidebar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import AITutor from './pages/AITutor';
import Community from './pages/Community';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Flashcards from './pages/Flashcards';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#050505] text-white selection:bg-blue-500/30">
        {/* Background Gradients */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
        </div>

        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/*" element={
            <div className="flex">
              <Sidebar />
              <main className="flex-1 ml-20 md:ml-64 p-4 md:p-8 min-h-screen">
                <Routes>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/courses" element={<Courses />} />
                  <Route path="/tutor" element={<AITutor />} />
                  <Route path="/community" element={<Community />} />
                  <Route path="/leaderboard" element={<Leaderboard />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/flashcards" element={<Flashcards />} />
                </Routes>
              </main>

              {/* Status Bar */}
              <footer className="fixed bottom-0 left-0 md:left-64 right-0 h-10 border-t border-border-dim bg-surface px-6 flex items-center gap-6 text-[10px] font-bold text-text-dim/50 uppercase tracking-widest z-40">
                <span className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]" />
                  Internal Systems: Online
                </span>
                <span>Latency: 14ms</span>
                <span className="ml-auto">© 2026 Study Fuse | Fuse Knowledge With Power</span>
              </footer>
            </div>
          } />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
