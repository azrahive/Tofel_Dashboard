import React from 'react';
import { Star, Clock, ArrowRight } from 'lucide-react';

const CourseCard = ({ title, description, image, rating, duration }) => {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col h-full">
      <div className="relative h-56 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 flex gap-2">
          <div className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-teal-600 shadow-sm">
            Best Seller
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1 text-yellow-500">
            <Star size={14} fill="currentColor" />
            <span className="text-xs font-bold text-slate-700">{rating}</span>
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <Clock size={14} />
            <span className="text-xs font-medium">{duration}</span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-teal-600 transition-colors">
          {title}
        </h3>
        
        <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow">
          {description}
        </p>

        <button className="w-full py-4 rounded-xl border-2 border-teal-500/20 text-teal-600 font-bold hover:bg-teal-600 hover:text-white hover:border-teal-600 transition-all active:scale-95 flex items-center justify-center gap-2 group/btn">
          Learn More <ArrowRight size={18} className="translate-x-0 group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
