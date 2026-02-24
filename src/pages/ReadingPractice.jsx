import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  CheckCircle, 
  Layout, 
  X, 
  Sparkles, 
  Send,
  MessageSquare,
  Highlighter
} from 'lucide-react';

// Hardcoded mock data as requested
const mockData = {
  passage: {
    title: "The Evolution of Marine Mammals",
    paragraphs: [
      "The transition of mammals from land to sea is one of the most remarkable evolutionary transformations in biological history. Approximately 50 million years ago, the ancestors of modern whales and dolphins were small, four-legged land dwellers. Over millions of years, these creatures underwent profound anatomical changes, including the elongation of the body, the transformation of limbs into flippers, and the migration of nostrils to the top of the head to form a blowhole.",
      "Fossil evidence, particularly from the Eocene epoch, has provided a clear picture of this transition. Species like Pakicetus showed intermediate features, with ear bones adapted for underwater hearing but limbs still capable of walking on land. Later, Ambulocetus, often called the 'walking whale,' demonstrated even more significant aquatic adaptations, suggesting it spent most of its time in shallow coastal waters, much like modern crocodiles do today.",
      "As these early cetaceans moved further into the open ocean, they developed specialized traits for efficient deep-sea diving and navigation. The evolution of echolocation allowed them to hunt in the dark depths of the sea, while the development of blubber provided essential insulation in cold waters. Today, marine mammals represent a successful and diverse group, ranging from the massive blue whale to the highly intelligent bottlenose dolphin."
    ]
  },
  questions: [
    {
      id: 1,
      text: "According to paragraph 1, what was a key anatomical change in the evolution of whales?",
      options: [
        "The development of gills for breathing",
        "The migration of nostrils to the top of the head",
        "The loss of all hearing capabilities",
        "The reduction in overall body size"
      ],
      correct: 1,
      explanation: "Paragraph 1 mentions that nostrils migrated to the top of the head to form a blowhole."
    },
    {
      id: 2,
      text: "Which species is described as an intermediate form capable of both land and water movement?",
      options: [
        "Blue whale",
        "Pakicetus",
        "Ambulocetus",
        "Bottlenose dolphin"
      ],
      correct: 1,
      explanation: "The text states Pakicetus had ear bones for underwater hearing but limbs capable of walking on land."
    },
    {
      id: 3,
      text: "The word 'profound' in paragraph 1 is closest in meaning to",
      options: [
        "Superficial",
        "Deep or significant",
        "Gradual",
        "Unnecessary"
      ],
      correct: 1,
      explanation: "'Profound' in this context means deep or significant changes."
    },
    {
      id: 4,
      text: "Based on paragraph 3, what trait allowed cetaceans to hunt in dark ocean depths?",
      options: [
        "The development of blubber",
        "Efficient deep-sea diving",
        "The evolution of echolocation",
        "Increased intelligence"
      ],
      correct: 2,
      explanation: "Paragraph 3 explicitly identifies echolocation as the trait for hunting in the dark depths."
    },
    {
      id: 5,
      text: "What can be inferred about the transition of cetaceans from land to sea?",
      options: [
        "It happened within a few thousand years.",
        "It was driven primarily by a change in diet.",
        "It involved a series of gradual anatomical adaptations over millions of years.",
        "It was only possible due to the loss of four limbs."
      ],
      correct: 2,
      explanation: "The text describes a process spanning millions of years with various intermediate species."
    }
  ]
};

const ReadingPractice = () => {
  const navigate = useNavigate();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(3600); // 60 minutes
  const [isAISidebarOpen, setIsAISidebarOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelect = (idx) => {
    setSelectedAnswers({ ...selectedAnswers, [currentIdx]: idx });
  };

  const progress = ((currentIdx + 1) / mockData.questions.length) * 100;

  return (
    <div className="flex flex-col h-screen bg-[#f5fbff] overflow-hidden font-sans">
      {/* Fixed Header */}
      <header className="h-16 bg-slate-900 text-white flex items-center justify-between px-8 shrink-0 z-50 shadow-2xl">
        <div className="flex items-center gap-6">
          <div onClick={() => navigate('/')} className="cursor-pointer p-2 hover:bg-slate-800 rounded-xl transition-all">
            <ChevronLeft size={24} className="text-teal-400" />
          </div>
          <div className="h-8 w-[2px] bg-slate-700 hidden md:block"></div>
          <h1 className="font-black text-sm uppercase tracking-widest text-slate-400">
            Reading Practice <span className="text-white ml-2">Session 01</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3 bg-slate-800 px-5 py-2 rounded-xl border border-white/5">
            <Clock size={18} className="text-orange-400" />
            <span className="font-mono text-xl font-bold text-orange-400">{formatTime(timeLeft)}</span>
          </div>
          <button className="bg-teal-500 hover:bg-teal-600 px-8 py-2.5 rounded-xl font-black text-sm uppercase transition-all shadow-lg active:scale-95">
            Submit
          </button>
        </div>
      </header>

      {/* Main Split-Screen Layout */}
      <main className="flex flex-1 overflow-hidden relative">
        
        {/* Left Pane: Passage (Scrollable) */}
        <div className="w-full lg:w-1/2 overflow-y-auto bg-white p-12 md:p-20 border-r border-slate-100 shadow-inner">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-5xl font-serif font-black text-slate-900 mb-16 leading-tight">
              {mockData.passage.title}
            </h2>
            {mockData.passage.paragraphs.map((para, i) => (
              <p key={i} className="mb-10 text-xl leading-relaxed font-serif text-slate-800">
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Right Pane: Questions */}
        <div className="hidden lg:flex flex-col lg:w-1/2 bg-slate-50 overflow-y-auto border-l border-slate-200 shadow-2xl">
          <div className="p-10 flex-1">
            <div className="flex items-center justify-between mb-10">
              <div className="space-y-1">
                <span className="text-xs font-black text-teal-600 uppercase tracking-widest">Question {currentIdx + 1} of {mockData.questions.length}</span>
                <div className="h-2 w-48 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-teal-500 transition-all duration-700" style={{ width: `${progress}%` }}></div>
                </div>
              </div>
              <button onClick={() => setIsSidebarOpen(true)} className="p-2 bg-white rounded-xl shadow-sm border border-slate-100 text-slate-400 hover:text-slate-900 transition-all">
                <Layout size={20} />
              </button>
            </div>

            <h3 className="text-2xl font-bold text-slate-800 mb-10 leading-snug">
              {mockData.questions[currentIdx].text}
            </h3>

            <div className="space-y-4">
              {mockData.questions[currentIdx].options.map((option, i) => (
                <label 
                  key={i}
                  className={`flex items-center p-6 rounded-3xl border-2 cursor-pointer transition-all ${
                    selectedAnswers[currentIdx] === i 
                      ? 'border-teal-500 bg-teal-50 shadow-md' 
                      : 'border-white bg-white hover:border-slate-200'
                  }`}
                >
                  <input 
                    type="radio" 
                    className="hidden" 
                    onChange={() => handleSelect(i)} 
                    checked={selectedAnswers[currentIdx] === i} 
                  />
                  <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-all ${
                    selectedAnswers[currentIdx] === i ? 'border-teal-500 bg-teal-500' : 'border-slate-300'
                  }`}>
                    {selectedAnswers[currentIdx] === i && <CheckCircle size={14} className="text-white" />}
                  </div>
                  <span className={`font-bold text-lg ${selectedAnswers[currentIdx] === i ? 'text-teal-900' : 'text-slate-600'}`}>{option}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Navigation Footer */}
          <div className="p-8 bg-white border-t border-slate-200 flex items-center justify-between shadow-inner">
            <button 
              onClick={() => setIsAISidebarOpen(true)}
              className="px-6 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:scale-105 transition-all flex items-center gap-2"
            >
              <Sparkles size={18} className="text-teal-400" /> Ask AI
            </button>
            <div className="flex gap-4">
              <button 
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx(currentIdx - 1)}
                className="px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-600 font-bold hover:bg-slate-100 disabled:opacity-30 transition-all"
              >
                Back
              </button>
              <button 
                disabled={currentIdx === mockData.questions.length - 1}
                onClick={() => setCurrentIdx(currentIdx + 1)}
                className="px-8 py-4 bg-teal-500 text-white rounded-2xl font-black shadow-lg hover:bg-teal-600 transition-all active:scale-95"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Sidebars (AI and Map) */}
      <div className={`fixed inset-y-0 right-0 w-96 bg-white shadow-2xl z-[100] transition-transform duration-500 ${isAISidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 bg-slate-900 text-white flex justify-between items-center">
          <h2 className="font-bold flex items-center gap-2"><Sparkles size={20} className="text-teal-400" /> SmartDoc AI</h2>
          <button onClick={() => setIsAISidebarOpen(false)}><X size={24} /></button>
        </div>
        <div className="p-6 h-[calc(100%-80px)] flex flex-col justify-end">
          <div className="bg-slate-50 p-4 rounded-2xl mb-4 text-sm font-medium text-slate-700">
            Hello! I am SmartDoc AI. I can help explain paragraph 2 or clarify the question. What's on your mind?
          </div>
          <div className="relative">
            <input className="w-full p-4 pr-12 bg-white border rounded-xl" placeholder="Describe your doubt..." />
            <button className="absolute right-3 top-3.5 text-teal-500"><Send size={20} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadingPractice;
