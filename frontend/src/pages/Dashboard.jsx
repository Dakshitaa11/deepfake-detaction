import React, { useState } from 'react';
import { Shield, Upload, CheckCircle, AlertTriangle, Loader2, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const handleDetect = async () => {
    if (!selectedImage) return alert("Pehle image upload karo bhai!");
    
    setLoading(true);
    const formData = new FormData();
    formData.append('image', selectedImage);

    try {
      // Backend (Flask) ko data bhej rahe hain
      const response = await axios.post('http://localhost:5000/api/predict', formData);
      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Detection fail ho gayi! Check karo Backend chal raha hai ya nahi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans flex flex-col">
      {/* Navbar */}
      <nav className="border-b border-white/10 px-8 py-4 flex justify-between items-center bg-[#0a0a0a]">
        <div className="flex items-center gap-2">
          <div className="bg-red-600 p-1.5 rounded-lg">
            <Shield size={20} fill="white" />
          </div>
          <span className="text-xl font-bold">DeepGuard</span>
        </div>
        <button 
          onClick={() => navigate('/login')} 
          className="text-gray-400 hover:text-white flex items-center gap-2 text-sm transition"
        >
          <LogOut size={18} /> Logout
        </button>
      </nav>

      <main className="flex-1 p-8 flex flex-col items-center">
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
          
          {/* Left Side: Upload Section */}
          <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center">
            <h2 className="text-lg font-semibold mb-6 text-gray-300">Upload Media for Analysis</h2>
            
            <div className="relative group w-full h-64 border-2 border-dashed border-white/10 rounded-xl overflow-hidden flex flex-col items-center justify-center hover:border-red-600/50 transition">
              {preview ? (
                <img src={preview} alt="Preview" className="w-full h-full object-contain" />
              ) : (
                <>
                  <Upload size={48} className="text-gray-600 mb-4 group-hover:text-red-600 transition" />
                  <p className="text-sm text-gray-500">Drag & drop or click to upload</p>
                </>
              )}
              <input 
                type="file" 
                accept="image/*" 
                className="absolute inset-0 opacity-0 cursor-pointer" 
                onChange={handleImageChange}
              />
            </div>

            <button 
              onClick={handleDetect}
              disabled={loading || !selectedImage}
              className="w-full mt-6 bg-red-600 hover:bg-red-700 disabled:bg-gray-800 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition shadow-lg shadow-red-600/10"
            >
              {loading ? (
                <><Loader2 className="animate-spin" size={20} /> Analyzing...</>
              ) : (
                "Run AI Detection"
              )}
            </button>
          </div>

          {/* Right Side: Result Section */}
          <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center text-center">
            {!result && !loading && (
              <div className="text-gray-600">
                <Shield size={64} className="mx-auto mb-4 opacity-20" />
                <p>Waiting for analysis result...</p>
              </div>
            )}

            {loading && (
              <div className="text-red-600 animate-pulse">
                <Loader2 size={64} className="mx-auto mb-4 animate-spin" />
                <p className="font-medium">Processing Pixels...</p>
              </div>
            )}

            {result && (
              <div className="animate-in zoom-in duration-300">
                {result.label === 'FAKE' ? (
                  <>
                    <AlertTriangle size={80} className="text-red-600 mx-auto mb-4" />
                    <h2 className="text-4xl font-black text-red-600 mb-2 underline tracking-tighter">FAKE DETECTED</h2>
                    <p className="text-gray-400 text-sm mb-4 italic">"{result.message}"</p>
                  </>
                ) : (
                  <>
                    <CheckCircle size={80} className="text-green-500 mx-auto mb-4" />
                    <h2 className="text-4xl font-black text-green-500 mb-2 tracking-tighter">IMAGE REAL</h2>
                    <p className="text-gray-400 text-sm mb-4 italic">"Authentication passed. No manipulation found."</p>
                  </>
                )}
                
                <div className="mt-6 p-4 bg-black rounded-lg border border-white/5">
                  <span className="text-xs text-gray-500 uppercase font-bold tracking-widest">Confidence Score</span>
                  <p className="text-2xl font-mono font-bold mt-1">{result.score}%</p>
                </div>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
};

export default Dashboard;