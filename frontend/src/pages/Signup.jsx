import React, { useState } from 'react';
import { Shield, EyeOff, Eye } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const navigate = useNavigate();

  const isStrongPassword = (pw) => {
  
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(pw);
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    // 1. Check match
    if (password !== confirmPassword) {
      alert("Passwords match nahi ho rahe bhai!");
      return;
    }

    // 2. Check strength (Frontend Validation)
    if (!isStrongPassword(password)) {
      alert("Password weak hai! Kam se kam 8 chars, ek Uppercase, ek Number aur ek Special character (@$!%*?&) zaroori hai.");
      return;
    }

    try {
      const response = await axios.post('http://localhost:5000/api/signup', {
        name,
        email,
        password
      });

      if (response.status === 201) {
        alert("Account Successfully Ban Gaya! Ab Login Karo.");
        navigate('/login');
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Something went wrong!";
      alert(errorMsg);
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 font-sans selection:bg-red-500/30">
      
      <div className="flex items-center gap-2 mb-8">
        <div className="bg-red-600 p-2 rounded-lg shadow-[0_0_15px_rgba(220,38,38,0.3)]">
          <Shield size={26} className="text-white fill-current" />
        </div>
        <span className="text-xl font-bold text-white tracking-tight">DeepGuard</span>
      </div>

      <div className="w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">Create an account</h1>
          <p className="text-gray-500 text-sm">Start detecting deepfakes in minutes</p>
        </div>

        <form className="space-y-5" onSubmit={handleSignup}>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
            <input 
              type="text" required value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-700 focus:outline-none focus:border-red-600 transition text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
            <input 
              type="email" required value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-700 focus:outline-none focus:border-red-600 transition text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} required value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-700 focus:outline-none focus:border-red-600 transition text-sm"
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-red-500"
              >
                {showPassword ? <Eye size={16} /> : <EyeOff size={16} />}
              </button>
            </div>
            {/* Chota sa help text */}
            <p className="text-[10px] text-gray-600 mt-1">Min 8 chars: A-z, 0-9 & @$!%</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Confirm Password</label>
            <input 
              type="password" required value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-700 focus:outline-none focus:border-red-600 transition text-sm"
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-xl mt-4 transition-all active:scale-95 shadow-lg shadow-red-600/10"
          >
            Create Account
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-500 font-medium">
          Already have an account? <Link to="/login" className="text-red-600 hover:text-red-500 transition ml-1">Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;