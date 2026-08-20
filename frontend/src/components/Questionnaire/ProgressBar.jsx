import React from 'react';
import { motion } from 'framer-motion';
import { PILLARS_INFO } from '../../data/questions';

export default function ProgressBar({ currentStep, totalSteps, currentPillar }) {
  const progressPercent = Math.min(100, Math.round((currentStep / totalSteps) * 100));
  const pillar = PILLARS_INFO[currentPillar] || PILLARS_INFO['A'];

  return (
    <div className="w-full max-w-xl mx-auto mb-2.5 md:mb-3 px-1">
      <div className="flex items-center justify-between text-xs mb-1.5 flex-wrap gap-1">
        <div className="flex items-center gap-1.5">
          <span 
            className="w-2 h-2 rounded-full animate-ping shrink-0"
            style={{ backgroundColor: pillar.color }}
          />
          <span className="font-semibold uppercase tracking-wider text-slate-300 text-[11px] whitespace-nowrap">
            Pilar {currentPillar}: {pillar.name}
          </span>
        </div>
        <span className="font-mono text-cyan-400 font-semibold text-[11px] whitespace-nowrap">
          Etapa {currentStep} de {totalSteps} ({progressPercent}%)
        </span>
      </div>

      {/* Outer track */}
      <div className="relative h-1.5 w-full bg-slate-900/80 rounded-full overflow-hidden border border-white/10 p-[1px]">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-purple-500 to-emerald-400"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          style={{
            boxShadow: '0 0 12px rgba(6, 182, 212, 0.7)'
          }}
        />
      </div>

      {/* NR-1 Reference hint */}
      <p className="text-[10px] text-slate-400 mt-1 text-center font-mono opacity-80 text-pretty">
        📌 {pillar.nr1Ref}
      </p>
    </div>
  );
}
