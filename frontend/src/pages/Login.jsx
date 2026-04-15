import React, { useState } from 'react';
import { Shield, EyeOff, Eye } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  // --- States to store input values ---
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault(); // Page refresh hone se rokne ke liye

    try {
      // Flask API ko request bhej rahe hain
      const response = await axios.post('http://localhost:5000/api/login', {
        email: email,
        password: password
      });

      if (response.status === 200) {
        // User ka naam ya token store kar lo taaki dashboard par use kar sako
        localStorage.setItem('userName', response.data.user);
        
        alert("Login Successful! Welcome back.");
        navigate('/dashboard'); // Dashboard page par redirect karein
      }
    } catch (err) {
      // Agar backend se error aaye (Galat credentials)
      const errorMsg = err.response?.data?.message || "Login failed! Email ya Password check karo.";
      alert(errorMsg);
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 font-sans">
      
      {/* Logo Header */}
      <div className="flex items-center gap-2 mb-10">
        <div className="bg-red-600 p-2 rounded-lg shadow-[0_0_15px_rgba(220,38,38,0.3)]">
          <Shield size={28} className="text-white fill-current" />
        </div>
        <span className="text-2xl font-bold text-white tracking-tight">DeepGuard</span>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">Welcome back</h1>
          <p className="text-gray-500 text-sm">Sign in to your account to continue</p>
        </div>

        {/* Form pe onSubmit lagaya hai */}
        <form className="space-y-6" onSubmit={handleLogin}>
          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-700 focus:outline-none focus:border-red-600 transition"
            />
          </div>

          {/* Password Input */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-gray-400">Password</label>
              <a href="#" className="text-sm text-red-600 hover:text-red-500 transition">Forgot password?</a>
            </div>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-700 focus:outline-none focus:border-red-600 transition"
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-red-600 transition"
              >
                {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            </div>
          </div>

          {/* Sign In Button */}
          <button 
            type="submit" 
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-xl transition-all active:scale-[0.98] shadow-lg shadow-red-600/20"
          >
            Sign In
          </button>
        </form>

        {/* Footer Link */}
        <div className="mt-8 text-center text-sm text-gray-500">
          Don't have an account? <Link to="/signup" className="text-red-600 font-semibold hover:underline">Sign up</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;