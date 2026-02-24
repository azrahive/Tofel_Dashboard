import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Headphones, PenTool, CheckCircle2, ArrowRight, X, Mail, Lock, Sparkles, User } from 'lucide-react';

const categories = [
  { 
    title: 'Reading', 
    icon: <BookOpen size={28} />, 
    mastery: 65,
    color: 'blue',
    features: ['Academic Passages', 'Vocabulary Builder', 'Timed Simulations'],
    bg: 'bg-blue-50',
    iconColor: 'bg-blue-600',
    hoverColor: 'hover:bg-blue-700',
    accent: 'text-blue-600'
  },
  { 
    title: 'Listening', 
    icon: <Headphones size={28} />, 
    mastery: 42,
    color: 'teal',
    features: ['Lecture Audio Drills', 'Note-taking Practice', 'Accent Variety'],
    bg: 'bg-teal-50',
    iconColor: 'bg-teal-500',
    hoverColor: 'hover:bg-teal-500',
    accent: 'text-teal-500'
  },
  { 
    title: 'Writing', 
    icon: <PenTool size={28} />, 
    mastery: 80,
    color: 'indigo',
    features: ['AI Grammar Feedback', 'Essay Templates', 'Coherence Analysis'],
    bg: 'bg-indigo-50',
    iconColor: 'bg-indigo-500',
    hoverColor: 'hover:bg-indigo-500',
    accent: 'text-indigo-500'
  }
];

const CategoryGrid = () => {
  const navigate = useNavigate();
  const { isLoggedIn, login } = useAuth();
  const [loading, setLoading] = React.useState(null); 
  const [showLoginModal, setShowLoginModal] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  const handlePracticeClick = (idx, cat) => {
    if (!isLoggedIn) {
      setShowLoginModal(idx);
      return;
    }

    setLoading(idx);
    setTimeout(() => {
      setLoading(null);
      navigate(`/practice/${cat.title.toLowerCase()}`, { 
        state: { 
          course: `${cat.title} Mastery`, 
          mastery: cat.mastery,
          isLoggedIn: isLoggedIn 
        } 
      });
    }, 1200);
  };

  const handleModalLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      login(email);
      setShowLoginModal(false);
    }
  };

  return (
    <div className="container mx-auto px-6 md:px-12 -mt-16 mb-24 relative z-10 font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {categories.map((cat, idx) => (
          <div 
            key={idx} 
            className="group relative bg-white/80 backdrop-blur-sm border border-white/50 p-10 rounded-[32px] shadow-xl hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 ease-out"
          >
            {/* Header Area */}
            <div className="flex items-start justify-between mb-8">
              <div className={`${cat.iconColor} text-white p-4 rounded-3xl shadow-lg shadow-${cat.color}-500/20 group-hover:scale-110 transition-transform duration-500`}>
                {cat.icon}
              </div>
              <div className="text-right">
                <span className={`text-xs font-black uppercase tracking-widest ${cat.accent}`}>TOEFL Prep</span>
                <p className="text-slate-400 text-xs font-bold mt-1">Skill Course</p>
              </div>
            </div>

            {/* Title & Mastery */}
            <div className="mb-8">
              <h3 className="text-2xl font-black text-slate-900 mb-4">{cat.title}</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-slate-500">
                  <span>Course Progress</span>
                  <span className={cat.accent}>{cat.mastery}% Mastered</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${cat.iconColor} rounded-full group-hover:animate-pulse`}
                    style={{ width: `${cat.mastery}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Feature List */}
            <div className="space-y-4 mb-10">
              {cat.features.map((feature, fIdx) => (
                <div key={fIdx} className="flex items-center gap-3 group/item">
                  <div className={`p-1 rounded-full ${cat.bg} ${cat.accent}`}>
                    <CheckCircle2 size={14} fill="currentColor" className="text-white" />
                  </div>
                  <span className="text-sm font-semibold text-slate-600 transition-colors group-hover/item:text-slate-900">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Button */}
            <button 
              onClick={() => handlePracticeClick(idx, cat)}
              disabled={loading === idx}
              className={`w-full py-4 rounded-2xl flex items-center justify-center gap-2 font-bold text-sm bg-slate-50 text-slate-600 border border-slate-100 transition-all duration-300 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed ${
                cat.title === 'Reading' 
                ? 'hover:bg-blue-600 hover:text-white hover:border-transparent hover:shadow-lg hover:shadow-blue-500/30' 
                : `${cat.hoverColor} hover:text-white hover:border-transparent hover:shadow-lg hover:shadow-${cat.color}-500/20`
              } group-hover:scale-[1.02]`}
            >
              {loading === idx ? (
                <>
                  <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                  <span>Initializing...</span>
                </>
              ) : (
                <>
                  Practice Now
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>
        ))}
      </div>

      {/* Refined Premium Access Modal Overlay */}
      {showLoginModal !== false && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300" 
            onClick={() => setShowLoginModal(false)}
          ></div>
          <div className="relative bg-white w-full max-w-md rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-white/20">
            {/* Modal Header - Professional Blue Header */}
            <div className="p-10 bg-blue-600 text-white relative overflow-hidden">
               <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-white/20 backdrop-blur-lg rounded-2xl">
                    <Lock size={28} />
                  </div>
                  <button 
                    onClick={() => setShowLoginModal(false)}
                    className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>
                <h2 className="text-3xl font-black mb-2 tracking-tight">Premium Access</h2>
                <p className="text-blue-100 font-medium">Please sign in to your TOEFL account to unlock practice sessions.</p>
               </div>
               {/* Abstract Background Decoration */}
               <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
               <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-blue-400/20 rounded-full blur-xl"></div>
            </div>

            {/* Modal Content - White Card with Blue Accents */}
            <form onSubmit={handleModalLogin} className="p-10 space-y-6 bg-white">
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-100 rounded-2xl focus-within:ring-4 focus-within:ring-blue-500/10 focus-within:border-blue-500/50 transition-all">
                    <Mail size={20} className="text-slate-400" />
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com" 
                      className="bg-transparent outline-none flex-1 text-slate-800 font-bold placeholder:text-slate-300" 
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-100 rounded-2xl focus-within:ring-4 focus-within:ring-blue-500/10 focus-within:border-blue-500/50 transition-all">
                    <Lock size={20} className="text-slate-400" />
                    <input 
                      type="password" 
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••" 
                      className="bg-transparent outline-none flex-1 text-slate-800 font-bold placeholder:text-slate-300" 
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-bold px-1">
                <label className="flex items-center gap-2 text-slate-500 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-200 text-blue-600 focus:ring-blue-500/20 transition-all" />
                  Remember me
                </label>
                <span className="text-blue-600 hover:underline cursor-pointer">Forgot password?</span>
              </div>

              <button 
                type="submit"
                className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2 transition-all hover:bg-blue-700 hover:scale-[1.02] active:scale-95 group"
              >
                Sign In & Unlock <Sparkles size={18} className="group-hover:rotate-12 transition-transform" />
              </button>

              <div className="relative py-2">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
                <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-slate-400 font-bold tracking-widest">New to TOEFL?</span></div>
              </div>

              <button 
                type="button"
                onClick={() => navigate('/signup')}
                className="w-full py-4 border-2 border-slate-100 text-slate-600 rounded-2xl font-black hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
              >
                 <User size={18} /> Create Practice Account
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryGrid;