import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, HeartPulse, CheckSquare, Square, AlertTriangle, ShieldCheck, Sparkles, Brain, Moon, Zap, Flame } from 'lucide-react';

export default function SomaticHealthTracker({ userScores }) {
  const [symptoms, setSymptoms] = useState({
    sleep: false,
    muscle: false,
    focus: false,
    cardio: false,
    exhaustion: false,
  });

  const symptomList = [
    {
      id: 'sleep',
      icon: Moon,
      label: 'Distúrbios do Sono / Despertar Cansado',
      desc: 'Dificuldade para desligar a mente à noite, insônia ou cansaço logo ao acordar.',
      severityImpact: 'Fadiga Biológica'
    },
    {
      id: 'muscle',
      icon: Zap,
      label: 'Tensão Muscular / Dores Cervicais',
      desc: 'Contratura nos ombros, bruxismo ou cefaleias tensionais frequentes.',
      severityImpact: 'Somatização Fisiológica'
    },
    {
      id: 'focus',
      icon: Brain,
      label: 'Fragmentação Cognitiva & Lapsos',
      desc: 'Dificuldade de reter informações, esquecimento ou sensação de névoa mental.',
      severityImpact: 'Sobrecarga de Foco'
    },
    {
      id: 'cardio',
      icon: HeartPulse,
      label: 'Resposta Fisiológica Aguda',
      desc: 'Taquicardia, aperto no peito ou respiração curta ao receber notificações.',
      severityImpact: 'Alerta de Ansiedade'
    },
    {
      id: 'exhaustion',
      icon: Flame,
      label: 'Exaustão Emocional ao Iniciar',
      desc: 'Sensação de esgotamento total antes mesmo de abrir as ferramentas de trabalho.',
      severityImpact: 'Marcador Clínico MBI'
    },
  ];

  const toggleSymptom = (id) => {
    setSymptoms(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const selectedCount = Object.values(symptoms).filter(Boolean).length;

  let status = {
    title: 'Sinais Somáticos Controlados',
    color: 'emerald',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    desc: 'Poucos ou nenhum marcador físico de fadiga neuropsíquica detectado no momento.'
  };

  if (selectedCount >= 3) {
    status = {
      title: '🚨 Alerta Somático Severo',
      color: 'rose',
      badge: 'bg-rose-500/20 text-rose-300 border-rose-500/50',
      desc: 'Múltiplos sinais somáticos ativos indicam que o estresse do trabalho está sobrecarregando o organismo. Recomenda-se avaliação médica/psicológica imediata.'
    };
  } else if (selectedCount >= 1) {
    status = {
      title: '⚠️ Sinais Iniciais de Sobrecarga',
      color: 'amber',
      badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      desc: 'Presença de sintomas de desgaste. Sinal de alerta para instituir pausas ativas e proteção do sono antes que o quadro se agrave.'
    };
  }

  return (
    <div className="w-full rounded-2xl bg-[#0c142c]/75 backdrop-blur-2xl border border-cyan-500/20 p-4 sm:p-6 md:p-8 shadow-xl relative overflow-hidden">
      {/* Top light line */}
      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6 border-b border-white/10 pb-3 sm:pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-[9.5px] sm:text-[10px] font-mono uppercase font-bold mb-1 whitespace-nowrap">
            <HeartPulse className="w-3 h-3 text-cyan-400" />
            <span>Ergonomia & Psicofisiologia Ocupacional</span>
          </div>
          <h4 className="text-base sm:text-lg font-bold text-white font-display">
            Rastreador de Sinais Somáticos do Corpo (Fadiga Física)
          </h4>
          <p className="text-xs text-slate-300">
            Marque os sintomas que você tem sentido com frequência nas últimas semanas
          </p>
        </div>

        <div className={`px-3 py-1.5 rounded-xl border text-xs font-bold ${status.badge} whitespace-nowrap self-start sm:self-auto shrink-0`}>
          {status.title}
        </div>
      </div>

      {/* Checklist grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3 mb-4 sm:mb-6">
        {symptomList.map((item) => {
          const isChecked = !!symptoms[item.id];
          const IconComp = item.icon;

          return (
            <div
              key={item.id}
              onClick={() => toggleSymptom(item.id)}
              className={`p-3 sm:p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-2.5 sm:gap-3 select-none ${
                isChecked
                  ? 'bg-rose-950/30 border-rose-500/40 shadow-[0_0_15px_-3px_rgba(244,63,94,0.2)]'
                  : 'bg-white/[0.02] border-white/10 hover:border-white/20'
              }`}
            >
              <div className="mt-0.5 shrink-0 text-slate-400">
                {isChecked ? (
                  <CheckSquare className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400" />
                ) : (
                  <Square className="w-4 h-4 sm:w-5 sm:h-5 text-slate-500" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1.5 mb-0.5">
                  <span className={`text-xs font-bold truncate ${isChecked ? 'text-rose-200' : 'text-white'}`}>
                    {item.label}
                  </span>
                  <span className="text-[9.5px] font-mono text-slate-400 whitespace-nowrap shrink-0">
                    {item.severityImpact}
                  </span>
                </div>
                <p className="text-[10.5px] sm:text-[11px] text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Diagnostic Context Box */}
      <div className={`p-3 sm:p-4 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5 sm:gap-3 text-pretty ${
        selectedCount >= 3
          ? 'bg-rose-950/40 border-rose-500/40 text-rose-200'
          : selectedCount >= 1
          ? 'bg-amber-950/30 border-amber-500/30 text-amber-200'
          : 'bg-slate-900/80 border-white/10 text-slate-300'
      }`}>
        <Activity className="w-4 h-4 shrink-0 mt-0.5 text-cyan-400" />
        <div>
          <strong className="block mb-0.5">Cruzamento Psicossomático:</strong>
          <span>{status.desc}</span>
        </div>
      </div>
    </div>
  );
}
