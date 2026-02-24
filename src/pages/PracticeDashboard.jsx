import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  BookOpen, 
  Clock, 
  Target, 
  Timer, 
  Sparkles, 
  Lock, 
  ArrowRight,
  Play
} from 'lucide-react';

const PracticeDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  // Fallback data if state is missing
  const { course = 'Reading Mastery', mastery = 65, isLoggedIn = false } = location.state || {};
  const [showPremiumModal, setShowPremiumModal] = React.useState(false);

  const stats = [
    { label: 'Total Lessons', value: '24 Modules', icon: <BookOpen size={20} /> },
    { label: 'Time Spent', value: '12h 30m', icon: <Clock size={20} /> },
  ];

  const modes = [
    {
      id: 'timed',
      title: 'Timed Simulation',
      desc: 'Full-length practice with a countdown timer. Official Exam Style.',
      icon: <Timer size={32} />,
      color: 'bg-orange-500',
      shadow: 'shadow-orange-500/20',
      premium: true
    },
    {
      id: 'drills',
      title: 'Topic-wise Drills',
      desc: 'Focused practice on specific question types (e.g., Vocabulary, Inference).',
      icon: <Target size={32} />,
      color: 'bg-teal-500',
      shadow: 'shadow-teal-500/20',
      premium: false
    },
    {
      id: 'ai',
      title: 'AI-Guided Session',
      desc: 'Interactive mode with SmartDoc AI giving hints and explanations during the test.',
      icon: <Sparkles size={32} />,
      color: 'bg-indigo-500',
      shadow: 'shadow-indigo-500/20',
      premium: false
    }
  ];

  return (
    <div className="min-h-screen bg-[#f5fbff] font-sans overflow-x-hidden">
      {/* Header */}
      <nav className="h-20 bg-white border-b border-slate-100 px-8 flex items-center justify-between sticky top-0 z-50">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold transition-all group"
        >
          <div className="p-2 group-hover:bg-slate-50 rounded-lg transition-colors">
            <ChevronLeft size={20} />
          </div>
          Back to Home
        </button>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-teal-500/20">T</div>
          <span className="font-black text-slate-900 uppercase tracking-widest text-sm hidden sm:block">Practice Gateway</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-2 w-2 rounded-full bg-teal-500 animate-pulse"></div>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Ready to Practice</span>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-12 lg:py-20 max-w-6xl">
        {/* Intro */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="px-4 py-1.5 bg-teal-50 text-teal-600 rounded-full text-xs font-black uppercase tracking-widest">Selected Skill</span>
            <div className="h-[1px] flex-1 bg-slate-100"></div>
          </div>
          <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">{course}</h1>
          <p className="text-slate-400 font-bold text-lg">Choose your preferred learning environment to accelerate your scores.</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-[32px] shadow-xl border border-white flex items-center gap-6 group hover:shadow-2xl transition-all duration-300"
            >
              <div className="p-5 bg-slate-50 text-slate-400 rounded-2xl group-hover:bg-teal-50 group-hover:text-teal-500 transition-colors">
                {stat.icon}
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="text-2xl font-black text-slate-900">{stat.value}</p>
              </div>
            </motion.div>
          ))}
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-8 rounded-[32px] shadow-xl border border-white flex items-center gap-6 group hover:shadow-2xl transition-all duration-300"
          >
            <div className="relative w-16 h-16 shrink-0 group-hover:scale-105 transition-transform duration-500">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-slate-50" />
                <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" fill="transparent" strokeDasharray={175.9} strokeDashoffset={175.9 * (1 - mastery / 100)} className="text-teal-500" strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-sm font-black text-slate-900">{mastery}%</div>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Skill Mastery</p>
              <p className="text-2xl font-black text-slate-900">Level 4.5</p>
            </div>
          </motion.div>
        </div>

        {/* Practice Modes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {modes.map((mode, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -12 }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 + 0.3 }}
              className="bg-white p-10 rounded-[40px] shadow-2xl border border-white flex flex-col relative group overflow-hidden"
            >
              {mode.premium && !isLoggedIn && (
                <div className="absolute top-8 right-8 p-2.5 bg-amber-50 text-amber-500 rounded-xl shadow-sm">
                  <Lock size={18} />
                </div>
              )}
              
              <div className={`w-16 h-16 ${mode.color} text-white rounded-3xl flex items-center justify-center mb-10 shadow-lg ${mode.shadow} group-hover:scale-110 transition-transform duration-500`}>
                {mode.icon}
              </div>

              <h3 className="text-2xl font-black text-slate-900 mb-4">{mode.title}</h3>
              <p className="text-slate-400 font-bold text-sm leading-relaxed mb-12 flex-1">{mode.desc}</p>

              <button 
                onClick={() => {
                  if (mode.premium && !isLoggedIn) {
                    setShowPremiumModal(true);
                  } else {
                    navigate('/reading-practice');
                  }
                }}
                className={`w-full py-5 rounded-2xl flex items-center justify-center gap-3 font-black text-xs uppercase tracking-[0.2em] transition-all relative z-10 ${
                  mode.id === 'timed' 
                  ? 'bg-slate-900 text-white hover:bg-teal-500 hover:shadow-2xl hover:shadow-teal-500/40' 
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                } group-hover:scale-[1.02] active:scale-95`}
              >
                Start Session <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              {/* Background Decoration */}
              <div className={`absolute -bottom-12 -right-12 w-32 h-32 rounded-full opacity-[0.03] transition-all duration-700 group-hover:scale-150 ${mode.color}`}></div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Premium Access Modal */}
      <AnimatePresence>
        {showPremiumModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" 
              onClick={() => setShowPremiumModal(false)}
            ></motion.div>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-md rounded-[48px] shadow-2xl overflow-hidden border border-white/20"
            >
              <div className="p-12 text-center">
                <div className="w-24 h-24 bg-amber-50 rounded-[40px] flex items-center justify-center mx-auto mb-10 shadow-inner">
                  <Lock size={48} className="text-amber-500" />
                </div>
                <h2 className="text-4xl font-black text-slate-900 mb-4">Premium Mode</h2>
                <p className="text-slate-400 font-bold mb-12 leading-relaxed">The Timed Simulation replicates the official iBT environment and requires a premium account.</p>
                
                <div className="space-y-4">
                  <button 
                    onClick={() => navigate('/signin')}
                    className="w-full py-5 bg-teal-500 text-white rounded-3xl font-black shadow-2xl shadow-teal-500/20 hover:scale-[1.03] transition-all active:scale-95 flex items-center justify-center gap-3 group"
                  >
                    <span>Sign In & Unlock</span>
                    <Play size={20} className="fill-white group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button 
                    onClick={() => setShowPremiumModal(false)}
                    className="w-full py-4 text-slate-400 font-bold hover:text-slate-600 transition-all text-sm uppercase tracking-widest"
                  >
                    Return to Dashboard
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(0.98); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s infinite ease-in-out;
        }
      `}} />
    </div>
  );
};

export default PracticeDashboard;
