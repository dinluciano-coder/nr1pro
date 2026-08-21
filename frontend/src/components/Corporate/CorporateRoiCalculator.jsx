import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, ShieldCheck, Scale, Sparkles, Sliders, AlertCircle } from 'lucide-react';

export default function CorporateRoiCalculator({ evaluatedCount = 0 }) {
  // If real evaluations exist, calibrate initial headcount to real count, otherwise default to a clean base 30
  const initialHeadcount = evaluatedCount > 0 ? evaluatedCount : 30;
  const [headcount, setHeadcount] = useState(initialHeadcount);
  const [avgSalary, setAvgSalary] = useState(4500);
  const [turnoverRate, setTurnoverRate] = useState(25); // 25% ao ano

  useEffect(() => {
    if (evaluatedCount > 0) {
      setHeadcount(evaluatedCount);
    }
  }, [evaluatedCount]);

  // Calculations:
  // 1. Turnover Cost = (Headcount * (TurnoverRate / 100)) * (AvgSalary * 1.5) [Custo médio de substituição é 1.5x o salário]
  // Estimativa de redução de 25% no turnover com NR-1/GRO
  const annualTurnovers = Math.round(headcount * (turnoverRate / 100));
  const totalTurnoverCost = annualTurnovers * (avgSalary * 1.5);
  const turnoverSavings = totalTurnoverCost * 0.25;

  // 2. Absenteísmo & Afastamentos B91 = ~2.0% da folha anual. Redução de 35% com NR-1
  const annualPayroll = headcount * avgSalary * 13.3; // Com 13º e encargos básicos
  const absenteeismCost = annualPayroll * 0.02;
  const absenteeismSavings = absenteeismCost * 0.35;

  // 3. Prevenção de Passivos Trabalhistas & Multas NR-1
  const legalLiabilitiesAvoided = Math.round(headcount * 180);

  // Total Anual Economizado
  const totalSavings = Math.round(turnoverSavings + absenteeismSavings + legalLiabilitiesAvoided);

  // ROI Múltiplo (Custo estimado do programa NR-1 = R$ 15/colaborador/mês)
  const programCost = Math.max(1, headcount * 15 * 12);
  const roiMultiple = (totalSavings / programCost).toFixed(1);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="w-full rounded-2xl bg-[#0c142c]/75 backdrop-blur-2xl border border-emerald-500/30 p-4 sm:p-6 md:p-8 shadow-xl relative overflow-hidden">
      {/* Top light line */}
      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6 border-b border-white/10 pb-3 sm:pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[9.5px] sm:text-[10px] font-mono uppercase font-bold mb-1 whitespace-nowrap">
            <Sliders className="w-3 h-3 text-emerald-400" />
            <span>Simulador Financeiro de Cenários (Arraste para o tamanho da sua empresa)</span>
          </div>
          <h4 className="text-base sm:text-lg font-bold text-white font-display">
            Calculadora de ROI do Bem-Estar & Prejuízos Evitados
          </h4>
          <p className="text-xs text-slate-300 text-pretty">
            {evaluatedCount > 0 
              ? `Calibrado dinamicamente com os ${evaluatedCount} colaboradores avaliados na sua empresa. Arraste para simular projeções de expansão.`
              : 'Arraste as barras abaixo para simular o número de funcionários, salários e rotatividade histórica da sua empresa.'}
          </p>
        </div>

        <div className="bg-emerald-500/15 border border-emerald-500/30 px-3 py-1.5 rounded-xl text-emerald-300 font-mono font-bold text-xs whitespace-nowrap flex items-center gap-1.5 self-start sm:self-auto">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Retorno Estimado: {roiMultiple}x</span>
        </div>
      </div>

      {/* Controls + Result Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        {/* Left: 3 Sliders */}
        <div className="lg:col-span-7 space-y-4">
          {/* Slider 1: Headcount */}
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-200">Número de Colaboradores (Quadro Total):</span>
              <strong className="font-mono text-cyan-300">{headcount} pessoas</strong>
            </div>
            <input
              type="range"
              min="5"
              max="1000"
              step="5"
              value={headcount}
              onChange={(e) => setHeadcount(Number(e.target.value))}
              className="w-full h-2 cursor-pointer"
            />
            <div className="flex justify-between text-[9.5px] text-slate-400">
              <span>5</span>
              <span>30 (PME)</span>
              <span>250</span>
              <span>500</span>
              <span>1.000</span>
            </div>
          </div>

          {/* Slider 2: Average Salary */}
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-200">Salário Médio Bruto:</span>
              <strong className="font-mono text-emerald-300">{formatCurrency(avgSalary)}/mês</strong>
            </div>
            <input
              type="range"
              min="1500"
              max="25000"
              step="250"
              value={avgSalary}
              onChange={(e) => setAvgSalary(Number(e.target.value))}
              className="w-full h-2 cursor-pointer"
            />
            <div className="flex justify-between text-[9.5px] text-slate-400">
              <span>R$ 1.500</span>
              <span>R$ 4.500</span>
              <span>R$ 10.000</span>
              <span>R$ 25.000</span>
            </div>
          </div>

          {/* Slider 3: Turnover Rate (Now up to 150%) */}
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-200">Taxa Anual de Turnover (Rotatividade):</span>
              <strong className={`font-mono ${turnoverRate >= 80 ? 'text-rose-400 font-extrabold' : turnoverRate >= 40 ? 'text-amber-400' : 'text-slate-200'}`}>
                {turnoverRate}% ao ano {turnoverRate >= 100 ? '⚠️ (Troca total da equipe)' : ''}
              </strong>
            </div>
            <input
              type="range"
              min="5"
              max="150"
              step="1"
              value={turnoverRate}
              onChange={(e) => setTurnoverRate(Number(e.target.value))}
              className="w-full h-2 cursor-pointer"
            />
            <div className="flex justify-between text-[9.5px] text-slate-400">
              <span>5% (Baixo)</span>
              <span>25% (Mercado)</span>
              <span>50% (Alto)</span>
              <span className="text-rose-400 font-bold">100% (Troca Total)</span>
              <span>150%</span>
            </div>
            <span className="text-[10px] text-slate-400 block pt-0.5">
              💡 Representa aproximadamente <strong>{annualTurnovers} substituições/demissões</strong> por ano para um quadro de {headcount} pessoas.
            </span>
          </div>
        </div>

        {/* Right: Big Impact Card */}
        <div className="lg:col-span-5 flex">
          <div className="w-full rounded-2xl bg-gradient-to-b from-emerald-950/40 via-slate-900/90 to-[#07131e] border border-emerald-500/30 p-4 sm:p-5 flex flex-col justify-between shadow-lg text-center">
            <span className="text-[10px] font-mono uppercase font-bold text-emerald-300 tracking-wider">
              Economia Anual Projetada
            </span>

            <div className="my-3">
              <span className="text-2xl sm:text-3xl md:text-4xl font-black font-display text-white tracking-tight block">
                {formatCurrency(totalSavings)}
              </span>
              <span className="text-[10.5px] text-emerald-300 font-semibold mt-1 block">
                Preservados no caixa da empresa / ano
              </span>
            </div>

            {/* Savings Breakdown */}
            <div className="w-full space-y-2 text-[11px] text-left border-t border-white/10 pt-3">
              <div className="flex justify-between text-slate-300">
                <span>Retenção de Talentos ({annualTurnovers} demissões evitadas):</span>
                <strong className="font-mono text-white">{formatCurrency(turnoverSavings)}</strong>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Redução de Absenteísmo / B91:</span>
                <strong className="font-mono text-white">{formatCurrency(absenteeismSavings)}</strong>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Prevenção de Passivos NR-1:</span>
                <strong className="font-mono text-white">{formatCurrency(legalLiabilitiesAvoided)}</strong>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 mt-3 pt-2 border-t border-white/5 text-pretty">
              💡 <em>Base Metodológica:</em> Estudos da OIT e Ministério do Trabalho estimam que cada R$ 1 investido em prevenção psicossocial retorna em média R$ 4 a R$ 8 em produtividade e retenção.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
