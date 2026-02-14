import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';

const CelebrationScreen = ({ name }) => {
  
  useEffect(() => {
    // High-intensity confetti for the roast "victory"
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // Confetti coming from both sides
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  }, []);

  const handleShare = () => {
    // Link includes the name so they can roast others
    const shareUrl = `${window.location.origin}${window.location.pathname}?v=${encodeURIComponent(name)}`;
    
    if (navigator.share) {
      navigator.share({
        title: "Valentine's Roast 🔥",
        text: `I just survived the roast! Now it's ${name}'s turn. 😂`,
        url: shareUrl,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(shareUrl);
      alert("Roast link copied! Send it to your next victim. 💀");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center text-center animate-bounceIn px-4">
      {/* Celebration Header */}
      <div className="flex items-center justify-center gap-3 mb-4">
        <h1 className="text-6xl font-bold text-[#ff3377]">Ouch!</h1>
        <span className="text-5xl animate-bounce">💀</span>
      </div>

      <p className="text-[#ff4d8d] text-2xl font-medium mb-4 drop-shadow-sm">
        At least you're honest, {name}! ❤️
      </p>
      
      <p className="text-white/80 text-lg italic mb-10">
        (Mostly because you couldn't catch the other button...)
      </p>

      {/* Share the Love/Roast Button */}
      <button
        onClick={handleShare}
        className="group relative bg-gradient-to-r from-[#ff3377] to-[#ff5c8d] hover:scale-110 hover:shadow-[0_0_20px_rgba(255,51,119,0.5)] text-white font-semibold py-4 px-10 rounded-2xl shadow-lg transition-all flex items-center gap-2 text-lg active:scale-95 overflow-hidden"
      >
        <span className="relative z-10 flex items-center gap-2">
          Share the Roast 💌
        </span>
        {/* Shine effect */}
        <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
      </button>
    </div>
  );
};

export default CelebrationScreen;