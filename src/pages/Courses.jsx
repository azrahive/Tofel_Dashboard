import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Clock, 
  BookOpen, 
  Star, 
  Filter, 
  ChevronRight,
  TrendingUp,
  Zap
} from 'lucide-react';
import Navbar from '../components/Navbar';

const coursesData = [
  {
    id: 1,
    title: 'TOEFL iBT Full Mastery: The Ultimate Prep',
    instructor: 'Dr. Sarah Mitchell',
    rating: 4.9,
    reviews: 1250,
    duration: '24 hours',
    lessons: 32,
    price: 49.99,
    category: 'All Courses',
    badge: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Reading Section: Advanced Strategies',
    instructor: 'Michael Thompson',
    rating: 4.8,
    reviews: 850,
    duration: '8 hours',
    lessons: 12,
    price: 29.99,
    category: 'Reading Mastery',
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1973&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'Listening Drills: Campus & Academic',
    instructor: 'Emily Davis',
    rating: 4.7,
    reviews: 620,
    duration: '6 hours',
    lessons: 15,
    price: 24.99,
    category: 'Listening Drills',
    badge: '',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 4,
    title: 'Speaking Intensive: Master the 4 Tasks',
    instructor: 'James Wilson',
    rating: 5.0,
    reviews: 430,
    duration: '10 hours',
    lessons: 20,
    price: 39.99,
    category: 'Speaking Intensive',
    badge: 'Trending',
    image: 'https://images.unsplash.com/photo-1475721027187-402ad2989a38?q=80&w=2073&auto=format&fit=crop'
  },
  {
    id: 5,
    title: 'Writing Workshop: Perfect Your Essays',
    instructor: 'Sophie Clark',
    rating: 4.9,
    reviews: 310,
    duration: '5 hours',
    lessons: 8,
    price: 19.99,
    category: 'Writing Workshop',
    badge: '',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1973&auto=format&fit=crop'
  },
  {
    id: 6,
    title: 'Reading Mastery: Speed & Accuracy',
    instructor: 'Dr. Sarah Mitchell',
    rating: 4.6,
    reviews: 210,
    duration: '4 hours',
    lessons: 10,
    price: 14.99,
    category: 'Reading Mastery',
    badge: '',
    image: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?q=80&w=1974&auto=format&fit=crop'
  }
];

const Courses = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All Courses');
  const [searchQuery, setSearchQuery] = useState('');

  const filters = [
    'All Courses', 
    'Reading Mastery', 
    'Listening Drills', 
    'Speaking Intensive', 
    'Writing Workshop'
  ];

  const filteredCourses = coursesData.filter(course => {
    const matchesFilter = activeFilter === 'All Courses' || course.category === activeFilter;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#f5fbff]">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
              Master Every Section of the <span className="text-teal-500">TOEFL</span>
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed font-medium">
              Curated learning paths designed by experts to help you achieve your target score. Choose the perfect course for your needs.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
              <Search size={20} />
            </span>
            <input 
              type="text" 
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-teal-500/10 shadow-sm transition-all"
            />
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-10 no-scrollbar">
          <div className="flex items-center gap-2 px-4 py-3 bg-white border border-slate-100 rounded-2xl text-slate-500 mr-2 shadow-sm">
            <Filter size={18} />
            <span className="font-bold text-sm">Sort</span>
          </div>
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`whitespace-nowrap px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 border ${
                activeFilter === filter 
                  ? 'bg-teal-500 text-white border-teal-500 shadow-lg shadow-teal-500/20' 
                  : 'bg-white text-slate-600 border-slate-100 hover:border-teal-200 hover:bg-teal-50/30'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map(course => (
            <div 
              key={course.id}
              className="bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group"
            >
              {/* Image Section */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                
                {course.badge && (
                  <div className="absolute top-4 left-4 flex items-center gap-1 px-3 py-1.5 bg-white/90 backdrop-blur-md rounded-full shadow-lg">
                    {course.badge === 'Bestseller' ? <Zap size={14} className="text-orange-500 fill-orange-500" /> : <TrendingUp size={14} className="text-teal-500" />}
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-800">{course.badge}</span>
                  </div>
                )}
                
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                   <div className="flex items-center gap-1 bg-teal-500 text-white px-2 py-1 rounded-lg text-xs font-bold">
                    <Star size={12} fill="currentColor" />
                    {course.rating}
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-8">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-teal-600">{course.category}</span>
                </div>
                
                <h3 
                  onClick={() => navigate('/course-overview')}
                  className="text-xl font-bold text-slate-900 mb-2 line-clamp-2 min-h-[3.5rem] cursor-pointer hover:text-teal-600 transition-colors"
                >
                  {course.title}
                </h3>
                
                <p className="text-slate-400 text-sm mb-6 flex items-center gap-2">
                  by <span className="font-semibold text-slate-600">{course.instructor}</span>
                </p>

                {/* Metadata */}
                <div className="flex items-center gap-6 mb-8 text-slate-500 border-t border-slate-50 pt-6">
                  <div className="flex items-center gap-1.5">
                    <Clock size={16} className="text-slate-400" />
                    <span className="text-xs font-bold">{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BookOpen size={16} className="text-slate-400" />
                    <span className="text-xs font-bold">{course.lessons} Lessons</span>
                  </div>
                </div>

                {/* Pricing & Button */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Price</span>
                    <span className="text-2xl font-black text-slate-900">${course.price}</span>
                  </div>
                  <button 
                    onClick={() => navigate('/course-overview')}
                    className="flex-1 bg-teal-500 hover:bg-teal-600 text-white py-4 rounded-2xl font-bold text-sm shadow-lg shadow-teal-500/20 active:scale-95 transition-all flex items-center justify-center gap-2 group/btn"
                  >
                    View Course
                    <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredCourses.length === 0 && (
          <div className="text-center py-20 bg-white rounded-[40px] border border-dashed border-slate-200 shadow-sm mt-10">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={32} className="text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">No courses found</h3>
            <p className="text-slate-500">We couldn't find any courses matching "{searchQuery}"</p>
            <button 
              onClick={() => {setSearchQuery(''); setActiveFilter('All Courses');}}
              className="mt-6 text-teal-600 font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Courses;
