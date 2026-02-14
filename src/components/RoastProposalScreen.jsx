import React, { useState, useRef } from 'react';

const RoastProposalScreen = ({ name, onReject }) => {
  const [yesBtnPos, setYesBtnPos] = useState({ top: '0px', left: '0px' });
  const [hasMoved, setHasMoved] = useState(false);
  const [roastIndex, setRoastIndex] = useState(0); // Tracks how many roast lines to show
  const yesBtnRef = useRef(null);

  // Define the roast lines in an array
  const roasts = [
    "But don't are single...",
    "You don't even have friends...",
    "You also need to socialise that that...",
    `Man your GITHUB has more commits than love life `
  ];

  const moveButton = () => {
    // Reveal the next line of text if available
    if (roastIndex < roasts.length) {
      setRoastIndex(prev => prev + 1);
    }

    // Distance from edges
    const padding = 20;
    const btnWidth = yesBtnRef.current?.offsetWidth || 120;
    const btnHeight = yesBtnRef.current?.offsetHeight || 50;

    // Calculate random position within the viewport
    const randomX = Math.random() * (window.innerWidth - btnWidth - padding * 2) + padding;
    const randomY = Math.random() * (window.innerHeight - btnHeight - padding * 2) + padding;

    setYesBtnPos({ top: `${randomY}px`, left: `${randomX}px` });
    setHasMoved(true);
  };

  return (
    <div className="flex justify-center items-center min-h-[400px]">
      <div className="bg-white/20 backdrop-blur-xl border border-white/30 p-10 rounded-[2.5rem] shadow-2xl text-center max-w-lg w-full animate-fadeIn">
        
        {/* Roast Header */}
        <h2 className="text-[#ff3377] text-3xl font-bold mb-8 px-4 leading-tight">
          {name}, will you be anyone's Valentine? 
        </h2>
        
        {/* The Roast List: Revealed one by one */}
        <div className="text-white/90 text-left space-y-2 mb-10 px-6 font-medium leading-relaxed min-h-[120px]">
          {roasts.slice(0, roastIndex).map((line, index) => (
            <p 
              key={index} 
              className={`animate-fadeIn ${index === roasts.length - 1 ? "text-white font-bold" : ""}`}
            >
              {line}
            </p>
          ))}
          
          {/* Subtle placeholder so the card height doesn't jump too much */}
          {roastIndex === 0 && (
            <p className="text-white/20 italic text-center">Try to click "Yes" to find out...</p>
          )}
        </div>

        {/* Buttons Container */}
        <div className="flex flex-row items-center justify-center gap-6 min-h-[60px] relative">
          
          {/* The RUNAWAY YES Button */}
          <button
            ref={yesBtnRef}
            onMouseEnter={moveButton}
            onClick={moveButton}
            style={hasMoved ? { 
              position: 'fixed', 
              top: yesBtnPos.top, 
              left: yesBtnPos.left, 
              transition: 'all 0.15s ease-out',
              zIndex: 999 
            } : {}}
            className="bg-[#7ed36b] hover:bg-[#6ab35a] text-white font-bold py-4 px-10 rounded-2xl shadow-lg flex items-center gap-2 text-lg whitespace-nowrap"
          >
            Yes 
          </button>

          {/* The CLICKABLE NO Button */}
          <button
            onClick={onReject}
            className="bg-[#ff3377] hover:bg-[#ff1a66] text-white font-bold py-4 px-10 rounded-2xl shadow-lg transition-all active:scale-95 flex items-center gap-2 text-lg z-10"
          >
            No 
          </button>

        </div>
      </div>
    </div>
  );
};

export default RoastProposalScreen;