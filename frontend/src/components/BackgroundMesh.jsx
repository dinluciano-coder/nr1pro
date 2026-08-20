import React, { useMemo } from 'react';

export default function BackgroundMesh() {
  // 36 lightweight pseudo-random stars with pure CSS GPU animations
  const stars = useMemo(() => {
    return Array.from({ length: 36 }, (_, i) => ({
      id: i,
      x: (i * 37) % 100,
      y: (i * 59) % 100,
      size: (i % 3) + 1.2,
      duration: 2.8 + (i % 4) * 0.8,
      delay: (i % 5) * 0.6,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10 bg-[#070b19]">
      {/* 1. Dynamic Mesh Gradient Orbs (GPU Composite Layer) */}
      <div 
        className="absolute -top-[20%] -left-[10%] w-[65vw] h-[65vw] rounded-full bg-gradient-to-tr from-cyan-600/20 via-sky-500/15 to-transparent blur-[110px] opacity-70 animate-mesh-1 pointer-events-none"
      />

      <div 
        className="absolute top-[35%] -right-[15%] w-[70vw] h-[70vw] rounded-full bg-gradient-to-bl from-purple-700/25 via-indigo-600/15 to-pink-600/10 blur-[120px] opacity-70 animate-mesh-2 pointer-events-none"
      />

      <div 
        className="absolute -bottom-[20%] left-[20%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-t from-emerald-600/20 via-teal-500/15 to-transparent blur-[110px] opacity-60 animate-mesh-3 pointer-events-none"
      />

      {/* 2. Subtle Starfield Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />

      {/* 3. Ambient Particle Stars (100% GPU CSS Twinkle) */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-cyan-100 animate-star pointer-events-none"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            '--twinkle-dur': `${star.duration}s`,
            '--twinkle-delay': `${star.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
