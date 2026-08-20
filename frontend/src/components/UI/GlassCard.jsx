import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export default function GlassCard({
  children,
  className = '',
  glow = 'cyan', // 'cyan', 'purple', 'emerald', 'rose', 'none'
  interactive = false,
  onClick,
  ...props
}) {
  const glowStyles = {
    cyan: 'border-cyan-500/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.4),0_0_25px_-5px_rgba(6,182,212,0.15)]',
    purple: 'border-purple-500/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.4),0_0_25px_-5px_rgba(139,92,246,0.15)]',
    emerald: 'border-emerald-500/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.4),0_0_25px_-5px_rgba(16,185,129,0.15)]',
    rose: 'border-rose-500/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.4),0_0_25px_-5px_rgba(244,63,94,0.15)]',
    none: 'border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.4)]',
  };

  const interactiveStyles = interactive
    ? 'hover:border-white/30 hover:shadow-[0_12px_40px_0_rgba(0,0,0,0.5),0_0_35px_-5px_rgba(6,182,212,0.25)] hover:-translate-y-1 cursor-pointer transition-all duration-300'
    : '';

  return (
    <div
      onClick={onClick}
      className={twMerge(
        clsx(
          'relative rounded-2xl bg-[#0c142c]/65 backdrop-blur-xl border p-6 md:p-8',
          glowStyles[glow] || glowStyles.none,
          interactiveStyles,
          className
        )
      )}
      {...props}
    >
      {/* Top subtle highlight rim */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-t-2xl pointer-events-none" />
      {children}
    </div>
  );
}
