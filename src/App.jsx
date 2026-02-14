import React, { useState, useEffect } from 'react';
import LandingScreen from './components/LandingScreen';
import RoastProposalScreen from './components/RoastProposalScreen'; // Updated import name
import CelebrationScreen from './components/CelebrationScreen';
import BackgroundHearts from './components/BackgroundHearts';

const App = () => {
  const [step, setStep] = useState(0); // 0: Landing, 1: Proposal, 2: Celebration
  const [name, setName] = useState('');

  // Effect to handle Custom Shareable Links (?v=Name)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const valentineName = params.get('v');
    
    if (valentineName) {
      setName(decodeURIComponent(valentineName));
      setStep(1); 
    }
  }, []);

  const handleStart = (enteredName) => {
    setName(enteredName);
    setStep(1);
  };

  const handleGlobalShare = () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}${name ? `?v=${encodeURIComponent(name)}` : ''}`;
    
    if (navigator.share) {
      navigator.share({
        title: "Valentine's Roast 🔥",
        text: name ? `I just roasted ${name} with this card! 😂` : "Roast your friends this Valentine's! 💀",
        url: shareUrl,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(shareUrl);
      alert("Roast link copied! Go destroy their confidence. ❤️");
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#ffb1b1] to-[#ffcdb2] flex items-center justify-center overflow-hidden relative font-sans">
      
      {/* Top Right Share Icon */}
      <button 
        onClick={handleGlobalShare}
        title="Share the roast"
        className="absolute top-6 right-6 z-50 p-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white hover:bg-white/40 hover:scale-110 transition-all active:scale-95 shadow-lg group"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
        </svg>
      </button>

      <BackgroundHearts />
      
      <main className="relative z-10 w-full max-w-md p-4 flex justify-center items-center">
        {step === 0 && (
          <LandingScreen onStart={handleStart} />
        )}
        
        {step === 1 && (
          <div className="animate-fadeIn w-full">
            {/* The "No" button click now leads to the celebration/success screen */}
            <RoastProposalScreen name={name} onReject={() => setStep(2)} />
          </div>
        )}
        
        {step === 2 && (
          <div className="animate-bounceIn w-full">
            <CelebrationScreen name={name} />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;