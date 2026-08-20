import React, { useState } from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { IDEAL_GRO_TARGETS } from '../../data/questions';
import { AlertCircle, ShieldCheck } from 'lucide-react';

export default function RadarRiskChart({ userScores, benchmarkScores }) {
  const [showIdeal, setShowIdeal] = useState(true);

  // 4 Pillars formatted for Radar Chart
  const radarData = [
    {
      pillar: 'Carga & Demanda',
      fullName: 'Pilar A: Demandas e Carga Mental',
      user: Math.round(userScores.pilarA_pct),
      benchmark: Math.round(benchmarkScores?.pilarA_pct || 60),
      ideal: IDEAL_GRO_TARGETS.pilarA.target, // 25% (Controlled strain)
      fullMark: 100,
      note: 'Sobrecarga, Ritmo & Desconexão (Quanto MENOR, melhor)'
    },
    {
      pillar: 'Autonomia',
      fullName: 'Pilar B: Autonomia & Recursos',
      user: Math.round(userScores.pilarB_pct),
      benchmark: Math.round(benchmarkScores?.pilarB_pct || 56),
      ideal: IDEAL_GRO_TARGETS.pilarB.target, // 85%
      fullMark: 100,
      note: 'Domínio sobre processos, voz ativa & tempo (Quanto MAIOR, melhor)'
    },
    {
      pillar: 'Suporte & Clima',
      fullName: 'Pilar C: Relacionamentos & Apoio',
      user: Math.round(userScores.pilarC_pct),
      benchmark: Math.round(benchmarkScores?.pilarC_pct || 64),
      ideal: IDEAL_GRO_TARGETS.pilarC.target, // 90%
      fullMark: 100,
      note: 'Apoio de liderança & segurança psicológica (Quanto MAIOR, melhor)'
    },
    {
      pillar: 'Propósito & Vida',
      fullName: 'Pilar D: Expectativa & Propósito',
      user: Math.round(userScores.pilarD_pct),
      benchmark: Math.round(benchmarkScores?.pilarD_pct || 59),
      ideal: IDEAL_GRO_TARGETS.pilarD.target, // 88%
      fullMark: 100,
      note: 'Alinhamento de carreira & saúde pessoal (Quanto MAIOR, melhor)'
    },
  ];

  const isCriticalDemand = userScores.pilarA_pct >= 70;

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="rounded-xl bg-[#091026]/95 backdrop-blur-xl border border-cyan-500/30 p-3.5 shadow-2xl text-xs z-50 max-w-[260px]">
          <p className="font-bold text-white mb-1.5">{data.fullName}</p>
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-4 text-cyan-300">
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-cyan-400" /> Seu Score:
              </span>
              <span className="font-mono font-bold">{data.user}%</span>
            </div>
            <div className="flex items-center justify-between gap-4 text-purple-300">
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-purple-400" /> Média Geral:
              </span>
              <span className="font-mono font-bold">{data.benchmark}%</span>
            </div>
            {showIdeal && (
              <div className="flex items-center justify-between gap-4 text-emerald-300">
                <span className="flex items-center gap-1.5 whitespace-nowrap">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" /> Padrão Ideal GRO:
                </span>
                <span className="font-mono font-bold">{data.ideal}%</span>
              </div>
            )}
          </div>
          <p className="text-[10px] text-slate-400 mt-2 border-t border-white/10 pt-1 text-pretty">
            {data.note}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-full flex flex-col justify-between">
      <div>
        <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
          <div>
            <h4 className="text-sm font-bold text-white font-display flex items-center gap-2 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4]" />
              <span>Data Art: Gráfico Radar Translúcido (4 Pilares NR-1)</span>
            </h4>
            <p className="text-[11px] text-slate-400">
              Mapeamento visual do equilíbrio psicossocial (Carga vs. Protetores)
            </p>
          </div>

          {/* Legend with Ideal Toggle */}
          <div className="flex items-center gap-2 md:gap-3 text-[11px] flex-wrap">
            <div className="flex items-center gap-1 text-cyan-300 font-semibold whitespace-nowrap">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#06b6d4]" />
              <span>Você</span>
            </div>
            <div className="flex items-center gap-1 text-purple-300 font-semibold whitespace-nowrap">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500/60" />
              <span>Média</span>
            </div>
            <button
              onClick={() => setShowIdeal(!showIdeal)}
              className={`flex items-center gap-1 font-semibold px-2 py-0.5 rounded-md border transition-all cursor-pointer whitespace-nowrap ${
                showIdeal
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  : 'bg-white/5 text-slate-400 border-white/10'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${showIdeal ? 'bg-emerald-400' : 'bg-slate-500'}`} />
              <span>Padrão Ideal</span>
            </button>
          </div>
        </div>

        {/* Radar Chart Canvas */}
        <div className="w-full h-[240px] md:h-[280px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
              <defs>
                <linearGradient id="userRadarFill" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={isCriticalDemand ? '#f43f5e' : '#06b6d4'} stopOpacity={0.7} />
                  <stop offset="50%" stopColor="#8b5cf6" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0.55} />
                </linearGradient>
                <linearGradient id="benchmarkFill" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity={0.1} />
                </linearGradient>
                <filter id="radarGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              <PolarGrid 
                stroke="rgba(255, 255, 255, 0.12)" 
                radialLines={true}
                strokeDasharray="3 3"
              />

              <PolarAngleAxis
                dataKey="pillar"
                tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }}
              />

              <PolarRadiusAxis
                angle={30}
                domain={[0, 100]}
                tick={false}
                axisLine={false}
              />

              {/* Benchmark Cohort Radar */}
              <Radar
                name="Média Geral"
                dataKey="benchmark"
                stroke="#8b5cf6"
                strokeDasharray="4 4"
                strokeWidth={1.5}
                fill="url(#benchmarkFill)"
                fillOpacity={0.4}
              />

              {/* Optional Ideal Target Radar Polygon */}
              {showIdeal && (
                <Radar
                  name="Padrão Ideal GRO"
                  dataKey="ideal"
                  stroke="#10b981"
                  strokeDasharray="2 2"
                  strokeWidth={1.5}
                  fill="#10b981"
                  fillOpacity={0.12}
                />
              )}

              {/* User Custom Radar with Glowing Neon Fill */}
              <Radar
                name="Você"
                dataKey="user"
                stroke={isCriticalDemand ? '#f43f5e' : '#06b6d4'}
                strokeWidth={2.5}
                fill="url(#userRadarFill)"
                fillOpacity={0.7}
                style={{
                  filter: 'url(#radarGlow)',
                }}
              />

              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Visual Guide on Pillar Polarity (Explaining how to interpret the scores) */}
      <div className="mt-2 pt-2.5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] text-slate-300">
        <div className="flex items-center gap-1.5 text-rose-300 bg-rose-500/10 p-1.5 rounded-lg border border-rose-500/20">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-400" />
          <span><strong>Pilar A (Carga):</strong> Quanto <u>menor</u>, mais saudável.</span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-300 bg-emerald-500/10 p-1.5 rounded-lg border border-emerald-500/20">
          <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
          <span><strong>Pilares B, C e D:</strong> Quanto <u>maior</u>, mais protegido.</span>
        </div>
      </div>
    </div>
  );
}
