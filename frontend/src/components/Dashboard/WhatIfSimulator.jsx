import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sliders, Sparkles, TrendingUp, RefreshCw, ArrowRight, Zap, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function WhatIfSimulator({ userScores }) {
  const basePilarA = userScores.pilarA_pct;
  const basePilarB = userScores.pilarB_pct;
  const basePilarC = userScores.pilarC_pct;
  const basePilarD = userScores.pilarD_pct;
  const baseSynchrony = userScores.synchronyIndex;

  // Simulator adjustments (0 - 50%)
  const [demandReduction, setDemandReduction] = useState(25); // -25% de sobrecarga
  const [autonomyIncrease, setAutonomyIncrease] = useState(20); // +20% de autonomia
  const [supportIncrease, setSupportIncrease] = useState(20); // +20% de apoio
  const [purposeIncrease, setPurposeIncrease] = useState(20); // +20% de clareza de carreira

  // Calculate simulated values
  const simPilarA = Math.max(15, Math.round(basePilarA * (1 - demandReduction / 100)));
  const simPilarB = Math.min(100, Math.round(basePilarB + autonomyIncrease));
  const simPilarC = Math.min(100, Math.round(basePilarC + supportIncrease));
  const simPilarD = Math.min(100, Math.round(basePilarD + purposeIncrease));

  const simStrainProtection = 100 - simPilarA;
  const simSynchrony = Math.min(100, Math.max(0, Math.round(
    (simStrainProtection * 0.30) + (simPilarB * 0.25) + (simPilarC * 0.20) + (simPilarD * 0.25)
  )));

  const synchronyDelta = simSynchrony - baseSynchrony;

  const handleReset = () => {
    setDemandReduction(25);
    setAutonomyIncrease(20);
    setSupportIncrease(20);
    setPurposeIncrease(20);
  };

  return (
    <div className="w-full rounded-2xl bg-[#0c142c]/75 backdrop-blur-2xl border border-purple-500/25 p-4 sm:p-6 md:p-8 shadow-xl relative overflow-hidden">
      {/* Top glow line */}
      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-purple-400 to-transparent pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6 border-b border-white/10 pb-3 sm:pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20 text-[9.5px] sm:text-[10px] font-mono uppercase font-bold mb-1 whitespace-nowrap">
            <Sparkles className="w-3 h-3 text-purple-400" />
            <span>Simulador Prático • Veja o Poder das Escolhas</span>
          </div>
          <h4 className="text-base sm:text-lg font-bold text-white font-display">
            Simulador de Alavancas de Mudança ("E se eu ajustar?")
          </h4>
          <p className="text-xs text-slate-300 text-pretty">
            Arraste os controles para simular como pequenas mudanças práticas aumentam sua saúde mental e reduzem o estresse.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-all cursor-pointer whitespace-nowrap self-start sm:self-auto shrink-0"
        >
          <RefreshCw className="w-3.5 h-3.5 text-purple-400" />
          <span>Restaurar Padrão</span>
        </button>
      </div>

      {/* Main Grid: Controls + Live Simulation Result */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
        {/* Left: 4 Interactive Sliders with Simple, Jargon-Free Explanations */}
        <div className="lg:col-span-8 space-y-3 sm:space-y-4">
          
          {/* Lever 1: Redução de Sobrecarga e Desconexão */}
          <div className="p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between text-xs gap-1">
              <span className="font-semibold text-rose-300 flex items-center gap-1">
                <span>1. Reduzir interrupções e desligar mensagens fora do horário</span>
              </span>
              <span className="font-mono font-bold text-rose-400 whitespace-nowrap">-{demandReduction}% Carga</span>
            </div>
            <p className="text-[10.5px] sm:text-[11px] text-slate-300">
              Desativar notificações à noite e ter momentos de foco sem mensagens.
            </p>
            <input
              type="range"
              min="0"
              max="50"
              step="5"
              value={demandReduction}
              onChange={(e) => setDemandReduction(Number(e.target.value))}
              className="w-full h-2 cursor-pointer"
            />
            <div className="flex justify-between text-[9.5px] sm:text-[10px] text-slate-400">
              <span>Sem mudanças (0%)</span>
              <span>Desconexão total (-50%)</span>
            </div>
          </div>

          {/* Lever 2: Autonomia e Pausas */}
          <div className="p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between text-xs gap-1">
              <span className="font-semibold text-cyan-300 flex items-center gap-1">
                <span>2. Ter mais liberdade para organizar tarefas e pausas</span>
              </span>
              <span className="font-mono font-bold text-cyan-400 whitespace-nowrap">+{autonomyIncrease}% Controle</span>
            </div>
            <p className="text-[10.5px] sm:text-[11px] text-slate-300">
              Escolher a melhor ordem das atividades e fazer pequenas pausas para respirar.
            </p>
            <input
              type="range"
              min="0"
              max="40"
              step="5"
              value={autonomyIncrease}
              onChange={(e) => setAutonomyIncrease(Number(e.target.value))}
              className="w-full h-2 cursor-pointer"
            />
            <div className="flex justify-between text-[9.5px] sm:text-[10px] text-slate-400">
              <span>Sem liberdade (0%)</span>
              <span>Total liberdade no plano (+40%)</span>
            </div>
          </div>

          {/* Lever 3: Apoio do Líder */}
          <div className="p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between text-xs gap-1">
              <span className="font-semibold text-purple-300 flex items-center gap-1">
                <span>3. Ter conversas regulares e apoio do líder</span>
              </span>
              <span className="font-mono font-bold text-purple-400 whitespace-nowrap">+{supportIncrease}% Apoio</span>
            </div>
            <p className="text-[10.5px] sm:text-[11px] text-slate-300">
              Conversas individuais para tirar dúvidas, receber orientações e alinhar prioridades.
            </p>
            <input
              type="range"
              min="0"
              max="40"
              step="5"
              value={supportIncrease}
              onChange={(e) => setSupportIncrease(Number(e.target.value))}
              className="w-full h-2 cursor-pointer"
            />
            <div className="flex justify-between text-[9.5px] sm:text-[10px] text-slate-400">
              <span>Sem conversas (0%)</span>
              <span>Alinhamento semanal (+40%)</span>
            </div>
          </div>

          {/* Lever 4: PDI / Plano de Carreira */}
          <div className="p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between text-xs gap-1">
              <span className="font-semibold text-emerald-300 flex items-center gap-1">
                <span>4. Ter um Plano de Carreira Claro (PDI)</span>
              </span>
              <span className="font-mono font-bold text-emerald-400 whitespace-nowrap">+{purposeIncrease}% Metas</span>
            </div>
            <p className="text-[10.5px] sm:text-[11px] text-slate-300">
              <strong className="text-slate-200">PDI (Plano de Desenvolvimento Individual):</strong> Metas claras de crescimento e promoção.
            </p>
            <input
              type="range"
              min="0"
              max="40"
              step="5"
              value={purposeIncrease}
              onChange={(e) => setPurposeIncrease(Number(e.target.value))}
              className="w-full h-2 cursor-pointer"
            />
            <div className="flex justify-between text-[9.5px] sm:text-[10px] text-slate-400">
              <span>Sem metas (0%)</span>
              <span>Plano claro e estruturado (+40%)</span>
            </div>
          </div>
        </div>

        {/* Right: Live Projected Synchrony Gauge Card */}
        <div className="lg:col-span-4 flex">
          <div className="w-full rounded-2xl bg-gradient-to-b from-purple-950/40 via-slate-900/80 to-[#091026] border border-purple-500/30 p-4 sm:p-5 flex flex-col justify-between items-center text-center shadow-lg">
            <span className="text-[10px] font-mono font-bold text-purple-300 uppercase tracking-wider">
              Resultado Projetado
            </span>

            <div className="my-2 sm:my-3 flex flex-col items-center">
              <span className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-white tracking-tight">
                {simSynchrony}%
              </span>
              <span className="text-[9.5px] sm:text-[10px] uppercase font-bold text-slate-400 mt-0.5">
                Nova Nota Estimada
              </span>

              <div className="mt-2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] sm:text-xs font-bold font-mono">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Melhora de +{synchronyDelta}%</span>
              </div>
            </div>

            {/* Pillar Simulation Summary pills */}
            <div className="w-full space-y-1.5 text-[10.5px] sm:text-[11px] pt-2.5 border-t border-white/10 text-left">
              <div className="flex justify-between text-slate-300">
                <span>Carga de Trabalho:</span>
                <span className="font-mono text-rose-300 font-bold">{simPilarA}% <span className="text-[9.5px] text-slate-400 font-normal">(Antes: {basePilarA}%)</span></span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Autonomia / Liberdade:</span>
                <span className="font-mono text-cyan-300 font-bold">{simPilarB}% <span className="text-[9.5px] text-slate-400 font-normal">(Antes: {basePilarB}%)</span></span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Apoio do Líder & Equipe:</span>
                <span className="font-mono text-purple-300 font-bold">{simPilarC}% <span className="text-[9.5px] text-slate-400 font-normal">(Antes: {basePilarC}%)</span></span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Carreira & Metas (PDI):</span>
                <span className="font-mono text-emerald-300 font-bold">{simPilarD}% <span className="text-[9.5px] text-slate-400 font-normal">(Antes: {basePilarD}%)</span></span>
              </div>
            </div>

            <p className="text-[10px] text-slate-300 mt-2.5 border-t border-white/5 pt-2 text-pretty text-left">
              💡 <strong>Na prática:</strong> Mais autonomia e apoio reduzem expressivamente o estresse!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
