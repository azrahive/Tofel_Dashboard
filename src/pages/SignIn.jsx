import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Github } from 'lucide-react';

const SignIn = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f5fbff] flex items-center justify-center p-6 font-sans">
      <div className="max-w-md w-full bg-white rounded-[32px] shadow-xl shadow-teal-500/5 p-10 border border-slate-100">
        <div className="text-center mb-10">
          <div onClick={() => navigate('/')} className="inline-flex cursor-pointer items-center justify-center w-12 h-12 bg-teal-500 rounded-xl text-white font-bold text-2xl mb-4 shadow-lg shadow-teal-500/20 active:scale-90 transition-transform">T</div>
          <h2 className="text-3xl font-extrabold text-slate-900">Welcome Back</h2>
          <p className="text-slate-500 mt-2 font-medium">Log in to continue your TOEFL journey</p>
        </div>
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400"><Mail size={20} /></span>
              <input type="email" placeholder="siam@example.com" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400"><Lock size={20} /></span>
              <input type="password" placeholder="••••••••" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all" />
            </div>
          </div>
          <button className="w-full bg-teal-500 hover:bg-teal-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-teal-500/25 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
            Sign In <ArrowRight size={20} />
          </button>
        </form>
        <p className="mt-10 text-center text-slate-500 font-medium">Don't have an account? <span onClick={() => navigate('/signup')} className="text-teal-600 font-bold hover:underline cursor-pointer">Create Account</span></p>
      </div>
    </div>
  );
};

export default SignIn;