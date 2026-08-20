import React from 'react';
import { motion } from 'framer-motion';

export default function ScaleSlider({
  value,
  onChange,
  min = 1,
  max = 5,
  labels = {},
  emojis = [],
  pillarColor = '#06b6d4'
}) {
  const steps = [];
  for (let i = min; i <= max; i++) {
    steps.push(i);
  }

  return (
    <div className="w-full my-2.5 md:my-3.5 flex flex-col items-center">
      {/* Visual Dynamic Value Display */}
      <motion.div 
        key={value}
        initial={{ scale: 0.94, opacity: 0, y: -3 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.15 }}
        className="text-center mb-2.5 md:mb-3"
      >
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-xl bg-white/5 border border-white/15 backdrop-blur-md shadow-[0_0_15px_rgba(0,0,0,0.25)]">
          <span className="text-2xl filter drop-shadow-md">
            {emojis[value - 1] || '✨'}
          </span>
          <div className="text-left">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">
              Nível Selecionado: {value} / {max}
            </span>
            <span className="text-xs md:text-sm font-bold text-white leading-tight">
              {labels[value] || `Opção ${value}`}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Discrete Interactive Scale Buttons */}
      <div className="grid grid-cols-5 gap-2 md:gap-2.5 w-full mb-3 md:mb-3.5">
        {steps.map((num) => {
          const isSelected = value === num;
          const emoji = emojis[num - 1] || '';
          
          return (
            <motion.button
              key={num}
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onChange(num)}
              className={`relative flex flex-col items-center justify-center py-2 px-1.5 md:py-2.5 rounded-xl transition-all duration-150 border cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-b from-cyan-500/20 to-purple-500/20 border-cyan-400 text-white shadow-[0_0_16px_rgba(6,182,212,0.35)]'
                  : 'bg-white/[0.03] hover:bg-white/[0.08] border-white/10 text-slate-300 hover:border-white/25'
              }`}
            >
              {isSelected && (
                <motion.div
                  layoutId="selectedIndicator"
                  className="absolute inset-0 rounded-xl border-2 border-cyan-400 pointer-events-none"
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                />
              )}
              <span className="text-xl md:text-2xl mb-1 transform transition-transform">
                {emoji}
              </span>
              <span className="text-xs font-mono font-bold leading-none">
                {num}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Interactive Slider Track */}
      <div className="w-full relative px-1">
        <input
          type="range"
          min={min}
          max={max}
          step={1}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full cursor-pointer h-2"
        />

        {/* Labels under track */}
        <div className="flex justify-between text-[10px] text-slate-400 font-medium mt-1 px-1">
          <span>1: Mínimo</span>
          <span>3: Moderado</span>
          <span>5: Máximo</span>
        </div>
      </div>
    </div>
  );
}
