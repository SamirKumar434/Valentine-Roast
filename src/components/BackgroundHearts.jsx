import React from 'react';

const BackgroundHearts = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute animate-float opacity-20 text-red-400"
          style={{
            left: `${Math.random() * 100}%`,
            top: '110%',
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${5 + Math.random() * 5}s`,
            fontSize: `${Math.random() * 24 + 16}px`
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
};

export default BackgroundHearts;