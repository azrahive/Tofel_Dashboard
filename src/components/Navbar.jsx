import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <nav className="flex items-center justify-between px-12 py-5 bg-white shadow-sm sticky top-0 z-50">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
        <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">T</div>
        <span className="text-2xl font-bold tracking-tight text-slate-800">Logo</span>
      </div>
      <div className="hidden md:flex items-center gap-10 font-medium text-slate-600">
        <span className="text-teal-600 border-b-2 border-teal-600 pb-1 cursor-pointer">Home</span>
        <span onClick={() => navigate('/courses')} className="hover:text-teal-600 transition cursor-pointer">Courses</span>
        <span onClick={() => navigate('/mock-tests')} className="hover:text-teal-600 transition cursor-pointer">Mock Tests</span>
      </div>
      <button onClick={() => navigate('/signin')} className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-lg font-semibold transition">Login / Signup</button>
    </nav>
  );
};

export default Navbar;