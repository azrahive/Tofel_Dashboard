import React from 'react';

const Hero = () => {
  return (
    <section className="container mx-auto px-12 py-20 flex flex-col md:flex-row items-center">
      <div className="md:w-1/2 space-y-6">
        <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded text-xs font-semibold uppercase tracking-wider">
          More Resources
        </span>
        <h1 className="text-6xl font-extrabold text-slate-900 leading-[1.1]">
          Master TOEFL, <br />
          Achieve Your Dreams
        </h1>
        <p className="text-lg text-slate-500 max-w-md leading-relaxed">
          Comprehensive study materials, practice tests, and AI-powered feedback.
        </p>
      </div>
      <div className="md:w-1/2 flex justify-center mt-12 md:mt-0">
        <img 
          src="Gemini_Generated_Image_hvt8r6hvt8r6hvt8.png" 
          alt="Student Illustration" 
          className="w-full max-w-md transform transition-hover hover:scale-105 duration-300"
        />
      </div>
    </section>
  );
};

export default Hero;