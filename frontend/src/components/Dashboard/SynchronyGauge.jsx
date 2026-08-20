import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, HeartHandshake, AlertOctagon, ShieldCheck, Flame, AlertTriangle } from 'lucide-react';

export default function SynchronyGauge({ score, happinessScore, diagnosis }) {
  // score is 0 - 100
  const normalizedScore = Math.min(100, Math.max(0, Math.round(score)));
  
  // Angle calculation for SVG circle
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (normalizedScore / 100) * circumference;

  // Determine color theme based on score
  let theme = {
    color: '#06b6d4',
    stop1: '#06b6d4',
    stop2: '#3b82f6',
    glow: 'rgba(6, 182, 212, 0.4)',
    text: 'text-cyan-400',
    bg: 'bg-cyan-500/15',
    border: 'border-cyan-500/40',
    badge: '🛡️ Estabilidade Funcional',
    subtext: 'Índice de sustentabilidade psicológica balanceado pelo GRO.',
    icon: ShieldCheck,
  };

  if (normalizedScore < 45) {
    theme = {
      color: '#f43f5e',
      stop1: '#f43f5e',
      stop2: '#b91c1c',
      glow: 'rgba(244, 63, 94, 0.7)',
      text: 'text-rose-300',
      bg: 'bg-rose-950/70',
      border: 'border-rose-500/60 shadow-[0_0_20px_rgba(244,63,94,0.4)]',
      badge: '🚨 ALERTA CRÍTICO DE RISCO (NR-1)',
      subtext: '⚠️ Atenção Máxima: Alto risco de esgotamento/Burnout pelo GRO.',
      icon: Flame,
    };
  } else if (normalizedScore < 65) {
    theme = {
      color: '#f59e0b',
      stop1: '#f59e0b',
      stop2: '#d97706',
      glow: 'rgba(245, 158, 11, 0.5)',
      text: 'text-amber-300',
      bg: 'bg-amber-950/50',
      border: 'border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.3)]',
      badge: '⚠️ Atenção & Vulnerabilidade',
      subtext: 'Atenção: Múltiplos sinais de atrito e sobrecarga psicossocial.',
      icon: AlertTriangle,
    };
  } else if (normalizedScore >= 80) {
    theme = {
      color: '#10b981',
      stop1: '#10b981',
      stop2: '#06b6d4',
      glow: 'rgba(16, 185, 129, 0.5)',
      text: 'text-emerald-300',
      bg: 'bg-emerald-950/50',
      border: 'border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.3)]',
      badge: '🌟 Zona de Fluxo & Harmonia',
      subtext: 'Excelente harmonia ocupacional e alto rendimento sustentável.',
      icon: Sparkles,
    };
  }

  const IconComponent = theme.icon;

  return (
    <div className="flex flex-col items-center justify-center relative p-2">
      {/* Gauge Container */}
      <div className="relative w-48 h-48 flex items-center justify-center">
        {/* Background SVG Circle */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="96"
            cy="96"
            r={radius}
            className="stroke-slate-800/80"
            strokeWidth="12"
            fill="transparent"
          />
          {/* Animated Glowing Foreground Circle */}
          <motion.circle
            cx="96"
            cy="96"
            r={radius}
            stroke="url(#dynamicGaugeGradient)"
            strokeWidth="12"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            strokeLinecap="round"
            fill="transparent"
            style={{
              filter: `drop-shadow(0 0 10px ${theme.glow})`
            }}
          />
          <defs>
            <linearGradient id="dynamicGaugeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={theme.stop1} />
              <stop offset="100%" stopColor={theme.stop2} />
            </linearGradient>
          </defs>
        </svg>

        {/* Center Score & Pulsing Core */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <span className={`text-4xl md:text-5xl font-black font-display tracking-tight ${normalizedScore < 45 ? 'text-rose-400 drop-shadow-[0_0_12px_rgba(244,63,94,0.6)]' : 'bg-gradient-to-br from-white via-slate-100 to-slate-300 bg-clip-text text-transparent'}`}>
              {normalizedScore}%
            </span>
            <span className={`text-[10px] uppercase font-bold tracking-widest mt-0.5 ${normalizedScore < 45 ? 'text-rose-400 font-extrabold' : 'text-slate-400'}`}>
              {normalizedScore < 45 ? 'ÍNDICE CRÍTICO' : 'Sincronia Total'}
            </span>
          </motion.div>
        </div>

        {/* Pulsing Aura */}
        <motion.div
          animate={{
            scale: normalizedScore < 45 ? [1, 1.15, 1] : [1, 1.08, 1],
            opacity: normalizedScore < 45 ? [0.5, 0.9, 0.5] : [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: normalizedScore < 45 ? 1.5 : 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-4 rounded-full pointer-events-none -z-10 blur-xl"
          style={{ backgroundColor: theme.glow }}
        />
      </div>

      {/* Dynamic Status Pill */}
      <div className={`mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold ${theme.bg} ${theme.border} ${theme.text} whitespace-nowrap`}>
        <IconComponent className="w-3.5 h-3.5 shrink-0" />
        <span>{theme.badge}</span>
      </div>

      <p className={`text-[11px] mt-2 text-center max-w-[240px] text-pretty ${normalizedScore < 45 ? 'text-rose-300 font-semibold' : 'text-slate-400'}`}>
        {theme.subtext}
      </p>
    </div>
  );
}
