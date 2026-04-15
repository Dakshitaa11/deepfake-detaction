import React from 'react';
import { Shield, ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-red-500/30">
      
      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 border-b border-white/10 backdrop-blur-md sticky top-0 z-50 bg-black/50">
        <div className="flex items-center gap-2">
          <div className="bg-red-600 p-1.5 rounded-lg">
            <Shield size={24} fill="white" />
          </div>
          <span className="text-xl font-bold tracking-tight">DeepGuard</span>
        </div>
        <div className="flex items-center gap-8 text-sm font-medium text-gray-400">
          <Link href="/" className="hover:text-white transition">Home</Link>
          <Link to="/login" className="hover:text-white transition">Login</Link>
          <Link to="/signup">
            <button className="bg-red-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-red-700 transition">
              Sign Up
            </button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center text-center pt-32 pb-20 px-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-red-500 mb-8 animate-pulse">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          AI-Powered Detection
        </div>

        {/* Wahi Bold Font jo aapko pasand tha */}
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-6">
          Detect Deepfakes <span className="text-red-600">Instantly</span>
        </h1>

        <p className="max-w-2xl text-gray-400 text-lg md:text-xl leading-relaxed mb-10">
          AI-powered verification for images and videos. Protect yourself from 
          misinformation with our state-of-the-art deepfake detection technology.
        </p>

        <div className="flex flex-col md:flex-row gap-4">
          <Link to="/signup">
            <button className="flex items-center gap-2 bg-red-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-red-700 hover:scale-105 transition-all shadow-[0_0_30px_rgba(220,38,38,0.3)]">
              Get Started <ArrowRight size={20} />
            </button>
          </Link>
          <button className="flex items-center gap-2 bg-white/5 border border-white/10 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition">
            Try Demo <Play size={18} fill="white" />
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-32 w-full max-w-6xl border-t border-white/5 pt-16">
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold mb-2">99.7%</span>
            <span className="text-gray-500 text-sm uppercase tracking-widest font-semibold">Detection Accuracy</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold mb-2">2M+</span>
            <span className="text-gray-500 text-sm uppercase tracking-widest font-semibold">Files Analyzed</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold mb-2">&lt;3s</span>
            <span className="text-gray-500 text-sm uppercase tracking-widest font-semibold">Avg. Processing Time</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold mb-2">50K+</span>
            <span className="text-gray-500 text-sm uppercase tracking-widest font-semibold">Active Users</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;