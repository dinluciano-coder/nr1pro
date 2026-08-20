import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle, Info } from 'lucide-react';
import { PILLARS_INFO } from '../../data/questions';
import ScaleSlider from './ScaleSlider';

export default function QuestionCard({
  question,
  value,
  onChange,
  onNext,
  onPrev,
  isFirst,
  isLast,
  submitting = false
}) {
  const pillar = PILLARS_INFO[question.pillar] || PILLARS_INFO['A'];

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key >= '1' && e.key <= '5') {
        onChange(Number(e.key));
      } else if (e.key === 'Enter') {
        onNext();
      } else if (e.key === 'ArrowLeft' && value > 1) {
        onChange(value - 1);
      } else if (e.key === 'ArrowRight' && value < 5) {
        onChange(value + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [value, onChange, onNext]);

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 30, scale: 0.97 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -30, scale: 0.97 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-xl mx-auto"
    >
      <div 
        className="relative rounded-3xl bg-[#0c142c]/85 backdrop-blur-2xl border p-4 sm:p-5 md:p-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] transition-all duration-300"
        style={{
          borderColor: pillar.glowColor || 'rgba(255, 255, 255, 0.15)',
          boxShadow: `0 8px 32px 0 rgba(0, 0, 0, 0.5), 0 0 30px -5px ${pillar.glowColor}`
        }}
      >
        {/* Top Rim Glow */}
        <div 
          className="absolute inset-x-0 top-0 h-[2px] rounded-t-3xl pointer-events-none"
          style={{
            background: `linear-gradient(90deg, transparent, ${pillar.color}, transparent)`
          }}
        />

        {/* Pillar Header Badge */}
        <div className="flex items-center justify-between gap-2 mb-2 md:mb-3 flex-wrap">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap"
            style={{
              backgroundColor: `${pillar.color}15`,
              color: pillar.color,
              border: `1px solid ${pillar.color}40`
            }}
          >
            <span>Pilar {question.pillar}</span>
            <span className="text-white/40">•</span>
            <span>{pillar.name}</span>
          </div>

          <span className="text-[10.5px] text-slate-400 font-mono whitespace-nowrap">
            {question.title}
          </span>
        </div>

        {/* Main Question Text (Justified from Edge to Edge) */}
        <h3 className="text-base md:text-lg font-bold font-display text-white tracking-tight leading-snug text-justify">
          {question.question}
        </h3>

        {/* Subtitle / Context (Justified) */}
        <p className="text-[11px] md:text-xs text-slate-300 mt-1 mb-2 leading-normal text-justify">
          {question.subtitle}
        </p>

        {/* Interactive Scale */}
        <ScaleSlider
          value={value}
          onChange={onChange}
          min={question.min}
          max={question.max}
          labels={question.labels}
          emojis={question.emojis}
          pillarColor={pillar.color}
        />

        {/* NR-1 GRO Guideline Box */}
        <div className="mb-3.5 p-2 rounded-xl bg-white/[0.02] border border-white/10 flex items-start gap-2 text-[10px] text-slate-400 text-pretty">
          <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-slate-300 whitespace-nowrap">Diretriz GRO: </strong>
            <span>{question.nr1Annotation}</span>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between gap-2.5 pt-1">
          {!isFirst ? (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onPrev}
              type="button"
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 transition-all hover:border-white/25 cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span>Anterior</span>
            </motion.button>
          ) : (
            <div />
          )}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNext}
            disabled={submitting}
            type="button"
            className="flex-1 max-w-[200px] flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold text-xs md:text-sm shadow-[0_0_16px_rgba(6,182,212,0.35)] transition-all ml-auto disabled:opacity-50 cursor-pointer whitespace-nowrap"
          >
            {submitting ? (
              <span>Calculando...</span>
            ) : isLast ? (
              <>
                <span>Ver Resultados</span>
                <CheckCircle className="w-4 h-4 text-emerald-300 shrink-0" />
              </>
            ) : (
              <>
                <span>Próxima</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </>
            )}
          </motion.button>
        </div>

        {/* Keyboard shortcut tip */}
        <div className="text-center mt-2">
          <span className="text-[9.5px] text-slate-400 font-mono whitespace-nowrap">
            Dica: Teclas <kbd className="px-1 py-0.5 rounded bg-white/10 text-slate-200">1</kbd> a <kbd className="px-1 py-0.5 rounded bg-white/10 text-slate-200">5</kbd> para selecionar, <kbd className="px-1 py-0.5 rounded bg-white/10 text-slate-200">Enter</kbd> para avançar
          </span>
        </div>
      </div>
    </motion.div>
  );
}
