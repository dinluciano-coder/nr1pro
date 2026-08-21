import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, History, Calendar, Award, Sparkles, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { getLocalAssessments } from '../../services/storage';

export default function EvolutionTrackerCard({ currentScores }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const records = getLocalAssessments();
    setHistory(records);
  }, [currentScores]);

  const hasMultiple = history && history.length >= 2;
  const previousEval = hasMultiple ? history[1] : null;

  // Calculate deltas if previous assessment exists
  const deltaSync = previousEval ? (currentScores.synchronyIndex - previousEval.scores.synchronyIndex) : 0;
  const deltaDemand = previousEval ? (currentScores.pilarA_pct - previousEval.scores.pilarA_pct) : 0;
  const deltaAutonomy = previousEval ? (currentScores.pilarB_pct - previousEval.scores.pilarB_pct) : 0;
  const deltaSupport = previousEval ? (currentScores.pilarC_pct - previousEval.scores.pilarC_pct) : 0;

  return (
    <div className="w-full rounded-2xl bg-[#0c142c]/75 backdrop-blur-2xl border border-cyan-500/25 p-4 sm:p-6 md:p-8 shadow-xl relative overflow-hidden">
      {/* Top light line */}
      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6 border-b border-white/10 pb-3 sm:pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-[9.5px] sm:text-[10px] font-mono uppercase font-bold mb-1 whitespace-nowrap">
            <History className="w-3 h-3 text-cyan-400" />
            <span>Linha do Tempo Pessoal • 100% Criptografia Local</span>
          </div>
          <h4 className="text-base sm:text-lg font-bold text-white font-display">
            Comparador Temporal ("Antes vs. Depois")
          </h4>
          <p className="text-xs text-slate-300 text-pretty">
            Acompanhe a evolução da sua saúde mental ao longo das semanas no seu aparelho.
          </p>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300 whitespace-nowrap self-start sm:self-auto">
          <Calendar className="w-3.5 h-3.5 text-cyan-400" />
          <span>{history.length} {history.length === 1 ? 'Avaliação Registrada' : 'Avaliações no Histórico'}</span>
        </div>
      </div>

      {/* CASE 1: MULTIPLE ASSESSMENTS (SHOW DELTA & EVOLUTION COMPARISON) */}
      {hasMultiple ? (
        <div className="space-y-4">
          {/* 4 Delta Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
            {/* Sincronia Delta */}
            <div className="p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/10">
              <span className="text-[10px] font-mono text-slate-400 block mb-1">Índice de Sincronia</span>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black text-white font-display">
                  {currentScores.synchronyIndex}%
                </span>
                <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded-full flex items-center gap-0.5 ${
                  deltaSync >= 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                }`}>
                  {deltaSync >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {deltaSync >= 0 ? `+${deltaSync}%` : `${deltaSync}%`}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 block mt-1">Anterior: {previousEval.scores.synchronyIndex}%</span>
            </div>

            {/* Carga Mental Delta (Menor é melhor) */}
            <div className="p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/10">
              <span className="text-[10px] font-mono text-slate-400 block mb-1">Carga Mental (Pilar A)</span>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black text-white font-display">
                  {currentScores.pilarA_pct}%
                </span>
                <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded-full flex items-center gap-0.5 ${
                  deltaDemand <= 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                }`}>
                  {deltaDemand <= 0 ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                  {deltaDemand <= 0 ? `${deltaDemand}%` : `+${deltaDemand}%`}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 block mt-1">Anterior: {previousEval.scores.pilarA_pct}%</span>
            </div>

            {/* Autonomia Delta (Maior é melhor) */}
            <div className="p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/10">
              <span className="text-[10px] font-mono text-slate-400 block mb-1">Autonomia (Pilar B)</span>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black text-white font-display">
                  {currentScores.pilarB_pct}%
                </span>
                <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded-full flex items-center gap-0.5 ${
                  deltaAutonomy >= 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                }`}>
                  {deltaAutonomy >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {deltaAutonomy >= 0 ? `+${deltaAutonomy}%` : `${deltaAutonomy}%`}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 block mt-1">Anterior: {previousEval.scores.pilarB_pct}%</span>
            </div>

            {/* Suporte Delta (Maior é melhor) */}
            <div className="p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/10">
              <span className="text-[10px] font-mono text-slate-400 block mb-1">Apoio Líder (Pilar C)</span>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black text-white font-display">
                  {currentScores.pilarC_pct}%
                </span>
                <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded-full flex items-center gap-0.5 ${
                  deltaSupport >= 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                }`}>
                  {deltaSupport >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {deltaSupport >= 0 ? `+${deltaSupport}%` : `${deltaSupport}%`}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 block mt-1">Anterior: {previousEval.scores.pilarC_pct}%</span>
            </div>
          </div>

          {/* Historical Timeline List */}
          <div className="bg-slate-900/60 p-3 sm:p-4 rounded-xl border border-white/10">
            <h5 className="text-xs font-bold text-white font-mono uppercase mb-2">
              Histórico de Avaliações Salvas
            </h5>
            <div className="space-y-2">
              {history.slice(0, 4).map((entry, idx) => (
                <div key={entry.id || idx} className="flex items-center justify-between text-xs p-2 rounded-lg bg-white/[0.02] border border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400">
                      {idx === 0 ? 'Atual' : `#${history.length - idx}`}
                    </span>
                    <strong className="text-white">{entry.dateFormatted || 'Data recente'}</strong>
                  </div>
                  <div className="flex items-center gap-3 font-mono">
                    <span className="text-cyan-300">Sincronia: <strong>{entry.scores.synchronyIndex}%</strong></span>
                    <span className="text-slate-400 hidden sm:inline">Carga: {entry.scores.pilarA_pct}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* CASE 2: FIRST ASSESSMENT (BASELINE ESTABLISHED) */
        <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-r from-cyan-950/30 via-purple-950/20 to-slate-900/60 border border-cyan-500/20 text-xs sm:text-sm text-slate-300 leading-relaxed space-y-2">
          <div className="flex items-center gap-2 text-cyan-300 font-bold">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Primeira Avaliação Registrada com Sucesso! (Linha de Base Criada)</span>
          </div>
          <p className="text-[11px] sm:text-xs text-slate-300 text-pretty">
            Seus resultados atuais foram salvos de forma 100% segura e anônima no seu aparelho. Quando você refizer a autoavaliação daqui a <strong>15 ou 30 dias</strong> (após aplicar os micro-hábitos do plano de ação), este módulo exibirá a sua curva completa de recuperação e ganhos de qualidade de vida!
          </p>
        </div>
      )}
    </div>
  );
}
