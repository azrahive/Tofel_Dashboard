import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CategoryGrid from '../components/CategoryGrid';
import CourseSection from '../components/CourseSection';

const Home = () => {
  return (
    <div className="bg-[#f5fbff] min-h-screen font-sans">
      <Navbar />
      <main>
        <Hero />
        <CategoryGrid /> 
        <CourseSection />
      </main>
      <footer className="py-20 text-center text-slate-400 text-sm border-t border-slate-100">
        © 2026 TOEFL Platform by Proyash. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;