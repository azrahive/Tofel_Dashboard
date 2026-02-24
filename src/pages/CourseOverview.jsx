import React, { useState, useEffect } from 'react';
import { 
  Play, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle, 
  Clock, 
  BookOpen, 
  Video,
  FileText,
  Star,
  X,
  CreditCard,
  CreditCard as Mastercard,
  Smartphone,
  ShieldCheck,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';

const CourseOverview = () => {
  const [openModule, setOpenModule] = useState(0);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const modules = [
    {
      title: 'Introduction',
      duration: '45 mins',
      lessons: [
        { title: 'Welcome to the TOEFL Masterclass', type: 'video', duration: '10:00' },
        { title: 'TOEFL Exam Structure Overview', type: 'video', duration: '20:00' },
        { title: 'Setting Your Target Score', type: 'reading', duration: '15:00' },
      ]
    },
    {
      title: 'Reading Strategies',
      duration: '3 hours',
      lessons: [
        { title: 'Navigating Academic Passages', type: 'video', duration: '25:00' },
        { title: 'Identifying Main Ideas quickly', type: 'video', duration: '30:00' },
        { title: 'Vocabulary in Context Techniques', type: 'reading', duration: '20:00' },
        { title: 'Reading Quick Quiz', type: 'practice', duration: '15:00' },
      ]
    },
    {
      title: 'Practice Drills',
      duration: '5 hours',
      lessons: [
        { title: 'Full Reading Simulation 1', type: 'practice', duration: '54:00' },
        { title: 'Listening Comprehension Drill', type: 'practice', duration: '45:00' },
        { title: 'Analyzing Your Performance', type: 'video', duration: '15:00' },
      ]
    }
  ];

  const handleEnrollClick = () => {
    if (isEnrolled) {
      // Navigate to dashboard logic here
      console.log('Navigating to dashboard...');
      return;
    }
    setShowCheckout(true);
  };

  const handleConfirmPayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setShowCheckout(false);
      setShowSuccess(true);
      setIsEnrolled(true);
      
      // Auto-hide success after 3 seconds
      setTimeout(() => setShowSuccess(false), 3500);
    }, 2000);
  };

  const toggleModule = (index) => {
    setOpenModule(openModule === index ? -1 : index);
  };

  const getIcon = (type) => {
    switch (type) {
      case 'video': return <Video size={16} className="text-teal-500" />;
      case 'reading': return <FileText size={16} className="text-blue-500" />;
      case 'practice': return <CheckCircle size={16} className="text-orange-500" />;
      default: return <BookOpen size={16} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Top Section */}
        <div className="bg-white rounded-[32px] p-8 md:p-12 shadow-sm border border-slate-100 flex flex-col lg:flex-row gap-12 mb-12 items-center">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 text-teal-600 rounded-full text-sm font-bold uppercase tracking-wider">
              <Star size={16} fill="currentColor" /> Best Seller
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight">
              TOEFL iBT® Full Mastery: <span className="text-teal-500 text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-blue-500">The Ultimate Prep</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-xl leading-relaxed font-medium">
              Master every section of the TOEFL exam with our comprehensive guide. From reading strategies to speaking drills, we've got you covered.
            </p>
            <div className="flex flex-wrap items-center gap-6 text-slate-600">
              <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl">
                <Clock size={20} className="text-teal-500" />
                <span className="font-bold text-sm text-slate-700">24+ Hours of Content</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl">
                <BookOpen size={20} className="text-blue-500" />
                <span className="font-bold text-sm text-slate-700">32 Lessons</span>
              </div>
            </div>
            <button 
              onClick={handleEnrollClick}
              className={`w-full md:w-auto px-10 py-5 rounded-2xl font-black text-xl shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-3 ${
                isEnrolled 
                ? 'bg-teal-500 text-white shadow-teal-500/20' 
                : 'bg-slate-900 text-white shadow-slate-900/20 hover:bg-slate-800'
              }`}
            >
              {isEnrolled ? (
                <>Go to Dashboard <ArrowRight size={24} /></>
              ) : (
                <>Enroll Now — $49.99</>
              )}
            </button>
          </div>

          {/* Video Placeholder */}
          <div className="flex-1 w-full max-w-xl aspect-video bg-slate-900 rounded-[32px] relative overflow-hidden group border-8 border-slate-50 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
              alt="Course Thumbnail" 
              className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-teal-500 rounded-full flex items-center justify-center text-white shadow-2xl group-hover:scale-125 transition-transform cursor-pointer overflow-hidden relative">
                <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                <Play size={32} fill="currentColor" className="relative z-10" />
              </div>
            </div>
          </div>
        </div>

        {/* Course Content Accordion */}
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Course Content</h2>
              <p className="text-slate-500 mt-1 font-bold">12 Sections • 32 Lectures • 24h 45m total length</p>
            </div>
          </div>

          <div className="space-y-4">
            {modules.map((module, idx) => (
              <div 
                key={idx} 
                className={`bg-white rounded-[24px] border border-slate-100 overflow-hidden transition-all duration-300 ${openModule === idx ? 'shadow-xl border-teal-100' : 'hover:bg-slate-50/50'}`}
              >
                <button 
                  onClick={() => toggleModule(idx)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg transition-colors ${openModule === idx ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/20' : 'bg-slate-100 text-slate-400'}`}>
                      {idx + 1}
                    </div>
                    <div>
                      <h3 className="font-black text-lg text-slate-800 tracking-tight">{module.title}</h3>
                      <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">{module.duration} • {module.lessons.length} lessons</p>
                    </div>
                  </div>
                  <div className={`p-2 rounded-xl transition-colors ${openModule === idx ? 'bg-teal-50 text-teal-500' : 'bg-slate-50'}`}>
                    {openModule === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </button>

                <AnimatePresence>
                  {openModule === idx && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-slate-50 bg-slate-50/20 p-3 space-y-1">
                        {module.lessons.map((lesson, lIdx) => (
                          <div key={lIdx} className="flex items-center justify-between p-4 hover:bg-white rounded-2xl transition-all cursor-pointer group shadow-sm hover:shadow-md border border-transparent hover:border-slate-100">
                            <div className="flex items-center gap-4">
                              <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-50 group-hover:scale-110 transition-transform">
                                {getIcon(lesson.type)}
                              </div>
                              <span className="font-bold text-slate-700 group-hover:text-teal-600 transition-colors tracking-tight">{lesson.title}</span>
                            </div>
                            <span className="text-xs font-black text-slate-400 uppercase tracking-widest bg-white px-3 py-1.5 rounded-lg border border-slate-50">{lesson.duration}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Enroll Bar (Mobile/Bottom) */}
        <div className="mt-20 p-10 md:p-16 bg-slate-900 rounded-[48px] text-center text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Start your TOEFL journey today.</h2>
            <p className="text-slate-400 mb-10 max-w-xl mx-auto font-bold text-lg">Join 10,000+ students who achieved their target score with our methodology.</p>
            <button 
              onClick={handleEnrollClick}
              className={`px-12 py-5 rounded-2xl font-black text-xl transition-all hover:scale-105 active:scale-95 shadow-2xl flex items-center justify-center gap-3 mx-auto ${
                isEnrolled 
                ? 'bg-teal-500 text-white shadow-teal-500/30' 
                : 'bg-white text-slate-900 shadow-white/10 hover:bg-slate-100'
              }`}
            >
              {isEnrolled ? (
                <>Explore Dashboard <Sparkles size={24} /></>
              ) : (
                <>Get Started Now <ArrowRight size={24} /></>
              )}
            </button>
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-[100px]"></div>
        </div>
      </main>

      {/* Checkout Modal Overlay */}
      <AnimatePresence>
        {showCheckout && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isProcessing && setShowCheckout(false)}
              className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
            ></motion.div>
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden border border-white/20"
            >
              <div className="p-8 md:p-12">
                <div className="flex justify-between items-center mb-10">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-teal-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-teal-500/20">
                      <CreditCard size={24} />
                    </div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">Checkout</h2>
                  </div>
                  {!isProcessing && (
                    <button onClick={() => setShowCheckout(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                      <X size={24} className="text-slate-400" />
                    </button>
                  )}
                </div>

                <div className="bg-slate-50 p-6 rounded-[28px] mb-10 border border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Order Summary</p>
                  <div className="flex justify-between items-center">
                    <h3 className="font-black text-slate-900">TOEFL iBT® Mastery</h3>
                    <span className="text-xl font-black text-teal-600">$49.99</span>
                  </div>
                </div>

                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 px-1">Choose Payment Method</p>
                <div className="grid grid-cols-3 gap-4 mb-12">
                  {[
                    { name: 'Visa', icon: <CreditCard size={24} /> },
                    { name: 'Mastercard', icon: <Mastercard size={24} /> },
                    { name: 'Bkash', icon: <Smartphone size={24} /> },
                  ].map((method) => (
                    <button key={method.name} className="flex flex-col items-center gap-3 p-6 rounded-3xl border-2 border-slate-50 hover:border-teal-500 hover:bg-teal-50/50 transition-all group active:scale-95">
                      <div className="text-slate-400 group-hover:text-teal-500 transition-colors">
                        {method.icon}
                      </div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-teal-600 font-sans transition-colors">{method.name}</span>
                    </button>
                  ))};
                </div>

                <button 
                  onClick={handleConfirmPayment}
                  disabled={isProcessing}
                  className="w-full py-5 bg-teal-500 text-white rounded-[24px] font-black text-lg shadow-2xl shadow-teal-500/20 transition-all active:scale-95 hover:bg-teal-600 disabled:opacity-70 flex items-center justify-center gap-3"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>Confirm Payment <ShieldCheck size={24} /></>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Success Animation Overlay */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-teal-500 p-6"
          >
            <div className="text-center">
              <motion.div 
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.2 }}
                className="w-48 h-48 bg-white rounded-full flex items-center justify-center mx-auto mb-10 shadow-3xl overflow-hidden relative"
              >
                 <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="absolute inset-0 bg-gradient-to-tr from-teal-50 to-white"
                 />
                 <CheckCircle size={96} className="text-teal-500 relative z-10" />
              </motion.div>
              <motion.h2 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight"
              >
                Enrollment Successful!
              </motion.h2>
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-2xl md:text-3xl font-bold text-teal-50/80"
              >
                Welcome to the Course, <span className="text-white underline decoration-white/30 decoration-4 underline-offset-8">Proyash!</span>
              </motion.p>
            </div>
            
            {/* Particles/Confetti Simulation */}
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  x: 0, 
                  y: 0, 
                  scale: Math.random() * 0.5 + 0.5,
                  opacity: 1
                }}
                animate={{ 
                  x: (Math.random() - 0.5) * 1000, 
                  y: (Math.random() - 0.5) * 1000,
                  opacity: 0
                }}
                transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
                className="absolute w-4 h-4 rounded-full bg-white/40 pointer-events-none"
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CourseOverview;
