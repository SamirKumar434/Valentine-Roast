import React, { useState } from 'react';

const LandingScreen = ({ onStart }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) onStart(inputValue);
  };

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-12 rounded-[3rem] shadow-xl text-center animate-fadeIn w-[90%] max-w-[400px]">
      {/* Upper Label - Slightly darker pink for visibility */}
      <h3 className="text-[#ff4d8d] font-bold text-sm mb-4 tracking-wide drop-shadow-sm">
        Create Your Valentine
      </h3>
      
      {/* Main Subtext - Added drop-shadow and font-medium for better visibility */}
      <p className="text-white text-lg font-medium mb-10 leading-snug drop-shadow-[0_2px_2px_rgba(0,0,0,0.1)]">
        Craft a magical experience for your special <br /> someone ✨
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="relative">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Your Valentine's name"
            className="w-full px-6 py-4 rounded-2xl border border-white/30 focus:ring-1 focus:ring-white/50 outline-none text-red-500 placeholder-red-400/70 bg-white/30 text-center text-lg shadow-inner"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#ff3377] hover:bg-[#ff1a66] text-white font-semibold py-4 rounded-2xl shadow-lg transition-all hover:brightness-110 active:scale-[0.98] flex items-center justify-center gap-2 text-lg"
        >
          Create Magic <span className="text-2xl font-light">♡</span>
        </button>
      </form>
    </div>
  );
};

export default LandingScreen;