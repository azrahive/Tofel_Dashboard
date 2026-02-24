import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Clock, Star, User, ArrowRight, Sparkles } from 'lucide-react';

const featuredCourses = [
  {
    id: 'reading-mastery-pro',
    title: 'TOEFL iBT Reading Mastery: 28+ Score Strategy',
    category: 'Reading Mastery',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
    lessons: 18,
    hours: 6.5,
    instructor: 'Dr. Sarah Jenkins',
    instructorImg: 'https://i.pravatar.cc/150?u=sarah',
    badge: 'Bestseller',
    price: '$49.99'
  },
  {
    id: 'listening-expert',
    title: 'Advanced Listening & Note-Taking for Academic Success',
    category: 'Listening Skills',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
    lessons: 12,
    hours: 4.2,
    instructor: 'Michael Chen',
    instructorImg: 'https://i.pravatar.cc/150?u=michael',
    badge: 'TOEFL Focus',
    price: '$39.99'
  },
  {
    id: 'writing-acceleration',
    title: 'Independent & Integrated Writing: The 30-Point Framework',
    category: 'Writing Strategy',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80',
    lessons: 22,
    hours: 10.5,
    instructor: 'Emma Thompson',
    instructorImg: 'https://i.pravatar.cc/150?u=emma',
    badge: 'Trending',
    price: '$59.99'
  }
];

const CourseSection = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-[#f5fbff] py-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="text-teal-500" size={20} />
              <span className="text-xs font-black uppercase tracking-[0.2em] text-teal-600">Curated Learning</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Featured Courses</h2>
            <p className="text-slate-400 font-bold text-lg">Master the TOEFL with our expert-led, structured curriculum designed for high-scoring results.</p>
          </div>
          <button 
            onClick={() => navigate('/courses')}
            className="flex items-center gap-2 font-black text-sm uppercase tracking-widest text-slate-400 hover:text-teal-500 transition-colors group"
          >
            View All Courses <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featuredCourses.map((course) => (
            <div 
              key={course.id} 
              className="group bg-white rounded-[32px] overflow-hidden shadow-xl shadow-slate-200/50 border border-white hover:shadow-2xl hover:shadow-slate-300 transition-all duration-500 hover:-translate-y-2 flex flex-col"
            >
              {/* Course Image */}
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" 
                />
                
                {/* Badge Overlay */}
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-1.5 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg">
                    {course.badge}
                  </span>
                </div>

                {/* Price Tag Overlay */}
                <div className="absolute bottom-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="px-4 py-2 bg-teal-500 text-white font-black rounded-xl shadow-xl shadow-teal-500/20">
                    {course.price}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-8 flex-1 flex flex-col">
                <div className="mb-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-teal-500 bg-teal-50 px-3 py-1 rounded-full">
                    {course.category}
                  </span>
                </div>
                
                <h3 className="text-xl font-black text-slate-900 mb-6 leading-tight group-hover:text-teal-600 transition-colors">
                  {course.title}
                </h3>

                {/* Stats Row */}
                <div className="flex items-center gap-4 text-slate-400 font-bold text-xs mb-8 border-b border-slate-50 pb-6">
                  <div className="flex items-center gap-1.5">
                    <BookOpen size={14} className="text-slate-300" />
                    <span>{course.lessons} Lessons</span>
                  </div>
                  <div className="w-1 h-1 rounded-full bg-slate-200"></div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={14} className="text-slate-300" />
                    <span>{course.hours} Hours</span>
                  </div>
                </div>

                {/* Footer: Instructor & Button */}
                <div className="flex items-center justify-between mt-auto gap-4">
                  <div className="flex items-center gap-3">
                    <img 
                      src={course.instructorImg} 
                      alt={course.instructor} 
                      className="w-8 h-8 rounded-full border-2 border-slate-50 shadow-sm"
                    />
                    <span className="text-xs font-bold text-slate-500">{course.instructor}</span>
                  </div>
                  
                  <div className="relative group/btn">
                    <button 
                      onClick={() => navigate(`/course/${course.id}`)}
                      className="p-4 bg-teal-500 text-white rounded-2xl shadow-lg shadow-teal-500/20 hover:bg-teal-600 transition-all active:scale-90"
                    >
                      <ArrowRight size={18} />
                    </button>
                    
                    {/* Quick Preview Tooltip */}
                    <div className="absolute bottom-full right-0 mb-3 whitespace-nowrap px-4 py-2 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-xl opacity-0 invisible group-hover/btn:opacity-100 group-hover/btn:visible translate-y-2 group-hover/btn:translate-y-0 transition-all duration-300 shadow-xl">
                      Quick Preview
                      <div className="absolute top-full right-5 w-2 h-2 bg-slate-900 rotate-45 -translate-y-1"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseSection;