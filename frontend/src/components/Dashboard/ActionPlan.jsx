import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, CheckCircle, Circle, ArrowUpRight, Copy, Check, ShieldCheck, Sparkles, BookOpen, MessageSquare, Scale, Bot, Wind } from 'lucide-react';

export default function ActionPlan({ recommendations = [], onOpenDialogueModal, onOpenRightsModal, onOpenMentorModal, onOpenZenModal }) {
  const [completed, setCompleted] = useState({});
  const [copied, setCopied] = useState(false);

  const toggleCheck = (idx) => {
    setCompleted(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCopy = () => {
    const text = recommendations.map((r, i) => `${i + 1}. [${r.tag}] ${r.title}\n   ${r.text}`).join('\n\n');
    navigator.clipboard.writeText(`=== PLANO DE AÇÃO NR1pro by Luciano (NR-1 GRO) ===\n\n${text}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 sm:mb-4">
        <div>
          <h4 className="text-sm font-bold text-white font-display flex items-center gap-2 whitespace-nowrap">
            <Target className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Plano de Ação Personalizado (3 Recomendações)</span>
          </h4>
          <p className="text-[11px] text-slate-400">
            Diretrizes práticas orientadas à NR-1 (GRO) e PDI Individual
          </p>
        </div>

        {/* Action Tools Bar with AI & Zen triggers */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          {onOpenMentorModal && (
            <button
              onClick={onOpenMentorModal}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/35 text-[11px] sm:text-xs font-bold text-purple-300 transition-all cursor-pointer whitespace-nowrap shadow-sm"
            >
              <Bot className="w-3.5 h-3.5 text-purple-400" />
              <span>Mentor IA</span>
            </button>
          )}

          {onOpenZenModal && (
            <button
              onClick={onOpenZenModal}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/35 text-[11px] sm:text-xs font-bold text-cyan-300 transition-all cursor-pointer whitespace-nowrap shadow-sm"
            >
              <Wind className="w-3.5 h-3.5 text-cyan-400" />
              <span>Descompressão Zen</span>
            </button>
          )}

          {onOpenDialogueModal && (
            <button
              onClick={onOpenDialogueModal}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] sm:text-xs font-bold text-slate-300 hover:text-white transition-all cursor-pointer whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
              <span>Roteiro 1-on-1</span>
            </button>
          )}

          {onOpenRightsModal && (
            <button
              onClick={onOpenRightsModal}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-[11px] sm:text-xs font-bold text-emerald-300 transition-all cursor-pointer whitespace-nowrap"
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Direitos NR-1</span>
            </button>
          )}

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] sm:text-xs text-slate-300 transition-all cursor-pointer whitespace-nowrap"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> : <Copy className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
            <span>{copied ? 'Copiado!' : 'Copiar'}</span>
          </button>
        </div>
      </div>

      {/* Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
        {recommendations.map((rec, idx) => {
          const isDone = !!completed[idx];
          
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx, duration: 0.35 }}
              className={`rounded-2xl backdrop-blur-xl border p-4 sm:p-5 transition-all duration-300 relative flex flex-col justify-between ${
                isDone
                  ? 'bg-emerald-950/20 border-emerald-500/30 shadow-[0_0_20px_-5px_rgba(16,185,129,0.2)]'
                  : 'bg-[#0c142c]/70 border-white/10 hover:border-cyan-500/40 shadow-lg'
              }`}
            >
              <div>
                {/* Header Tag */}
                <div className="flex items-center justify-between gap-2 mb-2 sm:mb-3">
                  <span className="text-[9.5px] sm:text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 whitespace-nowrap">
                    {rec.tag || `Ação 0${idx + 1}`}
                  </span>

                  <button
                    onClick={() => toggleCheck(idx)}
                    className="p-1 text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer shrink-0"
                    title={isDone ? 'Marcar como pendente' : 'Marcar como concluído'}
                  >
                    {isDone ? (
                      <CheckCircle className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-500 hover:text-slate-300" />
                    )}
                  </button>
                </div>

                {/* Title */}
                <h5 className={`text-xs sm:text-sm font-bold font-display leading-snug mb-1.5 text-balance ${isDone ? 'line-through text-slate-400' : 'text-white'}`}>
                  {rec.title}
                </h5>

                {/* Main Body */}
                <p className={`text-xs leading-relaxed text-pretty ${isDone ? 'text-slate-500' : 'text-slate-300'}`}>
                  {rec.text}
                </p>
              </div>

              {/* Footer NR-1 / PDI Reference */}
              <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-white/10 flex items-center justify-between text-[9.5px] sm:text-[10px] text-slate-400">
                <span className="font-mono flex items-center gap-1 whitespace-nowrap">
                  <ShieldCheck className="w-3 h-3 text-cyan-400 shrink-0" />
                  <span>{rec.category || 'GRO NR-1'}</span>
                </span>
                <span className="font-semibold text-cyan-300 whitespace-nowrap">
                  {rec.timeline || 'Semana 1'}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
