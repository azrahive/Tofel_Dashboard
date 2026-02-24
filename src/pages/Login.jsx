import React from 'react';

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#2d2e83]"> {/* ETS Blue Background */}
      <div className="bg-white p-10 rounded-lg shadow-xl w-full max-w-md text-center">
        <h1 className="text-4xl font-bold mb-2 italic">∗toefl.</h1>
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Welcome back to TOEFL!</h2>
        <p className="text-sm text-gray-500 mb-8">If you have an existing account, sign in using your credentials below.</p>
        
        <form className="space-y-4">
          <input 
            type="text" 
            placeholder="Username or Email Address*" 
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-indigo-500"
          />
          <input 
            type="password" 
            placeholder="Password*" 
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-indigo-500"
          />
          <button className="w-full bg-[#cbd4ed] text-gray-600 font-bold py-3 rounded transition hover:bg-indigo-100">
            Sign In
          </button>
        </form>
        
        <p className="mt-6 text-sm">
          Don't have an account? <a href="#" className="text-indigo-800 font-bold underline">Create account</a>
        </p>
      </div>
    </div>
  );
};

export default Login;