import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BookOpen, 
  Headphones, 
  Mic2, 
  PenTool, 
  Clock, 
  HelpCircle, 
  Play,
  Filter,
  ChevronRight
} from 'lucide-react';
import Navbar from '../components/Navbar';

const mockTestsData = [
  {
    id: 1,
    title: 'Full Mock Test 1',
    category: 'Full Test',
    duration: '120 mins',
    questions: 80,
    difficulty: 'Intermediate'
  },
  {
    id: 2,
    title: 'Reading Section Alpha',
    category: 'Reading',
    duration: '35 mins',
    questions: 24,
    difficulty: 'Advanced'
  },
  {
    id: 3,
    title: 'Listening Drill - Campus Life',
    category: 'Listening',
    duration: '25 mins',
    questions: 18,
    difficulty: 'Beginner'
  },
  {
    id: 4,
    title: 'Speaking Practice 1',
    category: 'Speaking',
    duration: '15 mins',
    questions: 4,
    difficulty: 'Intermediate'
  },
  {
    id: 5,
    title: 'Writing Task: Integrated',
    category: 'Writing',
    duration: '20 mins',
    questions: 1,
    difficulty: 'Advanced'
  },
  {
    id: 6,
    title: 'Reading Section Beta',
    category: 'Reading',
    duration: '35 mins',
    questions: 28,
    difficulty: 'Intermediate'
  },
  {
    id: 7,
    title: 'Speaking Mastery',
    category: 'Speaking',
    duration: '20 mins',
    questions: 6,
    difficulty: 'Advanced'
  },
  {
    id: 8,
    title: 'Listening Practice 2',
    category: 'Listening',
    duration: '30 mins',
    questions: 22,
    difficulty: 'Intermediate'
  }
];

const MockTests = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Reading', 'Listening', 'Speaking', 'Writing', 'Full Test'];

  const filteredTests = activeFilter === 'All' 
    ? mockTestsData 
    : mockTestsData.filter(test => test.category === activeFilter);

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Reading': return <BookOpen size={20} />;
      case 'Listening': return <Headphones size={20} />;
      case 'Speaking': return <Mic2 size={20} />;
      case 'Writing': return <PenTool size={20} />;
      default: return <BookOpen size={20} />;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Reading': return 'text-blue-500 bg-blue-50';
      case 'Listening': return 'text-purple-500 bg-purple-50';
      case 'Speaking': return 'text-orange-500 bg-orange-50';
      case 'Writing': return 'text-green-500 bg-green-50';
      default: return 'text-teal-500 bg-teal-50';
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar Filter */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 sticky top-28">
              <div className="flex items-center gap-2 mb-6 text-slate-900">
                <Filter size={20} className="text-teal-500" />
                <h2 className="font-bold text-lg">Filters</h2>
              </div>
              
              <div className="space-y-2">
                {filters.map(filter => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all font-medium ${
                      activeFilter === filter 
                        ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/20' 
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>{filter}</span>
                    <ChevronRight size={16} className={activeFilter === filter ? 'opacity-100' : 'opacity-0'} />
                  </button>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-slate-100">
                <div className="bg-teal-50 p-4 rounded-xl">
                  <p className="text-xs font-bold text-teal-600 uppercase tracking-wider mb-2">Pro Tip</p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Try starting with a **Full Mock Test** to identify your weak areas!
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Test Grid */}
          <section className="flex-1">
            <div className="mb-8">
              <h1 className="text-3xl font-extrabold text-slate-900">Mock Tests</h1>
              <p className="text-slate-500 mt-2">Choose a practice session to improve your skills.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredTests.map(test => (
                <div 
                  key={test.id} 
                  className="bg-white rounded-[24px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group"
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className={`p-3 rounded-2xl ${getCategoryColor(test.category)}`}>
                        {getCategoryIcon(test.category)}
                      </div>
                      <span className="px-3 py-1 bg-slate-100 text-slate-500 text-xs font-bold rounded-full uppercase tracking-tighter">
                        {test.difficulty}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-teal-600 transition-colors">
                      {test.title}
                    </h3>
                    <p className="text-slate-400 text-sm mb-6 flex items-center gap-1">
                      {test.category} Practice
                    </p>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                      <div className="flex items-center gap-2 text-slate-600 bg-slate-50 p-3 rounded-xl">
                        <Clock size={16} className="text-slate-400" />
                        <span className="text-sm font-semibold">{test.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600 bg-slate-50 p-3 rounded-xl">
                        <HelpCircle size={16} className="text-slate-400" />
                        <span className="text-sm font-semibold">{test.questions} Qs</span>
                      </div>
                    </div>

                    <button className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-teal-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-900/10 hover:shadow-teal-500/20 active:scale-[0.98]">
                      Start Test <Play size={16} fill="currentColor" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredTests.length === 0 && (
              <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                <p className="text-slate-400 font-medium italic">No tests found for this category.</p>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default MockTests;
