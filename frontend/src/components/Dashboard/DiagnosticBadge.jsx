import React from 'react';
import { motion } from 'framer-motion';
import { AlertOctagon, Flame, Compass, Sparkles, CheckCircle, Shield, AlertTriangle } from 'lucide-react';

export default function DiagnosticBadge({ diagnosis, synchronyScore }) {
  const { title, quadrant, summary, severity } = diagnosis;

  const severityConfig = {
    critical: {
      border: 'border-rose-500/60 shadow-[0_0_35px_-5px_rgba(244,63,94,0.4)]',
      bg: 'from-rose-950/70 via-red-900/40 to-[#0c142c]/90',
      badgeBg: 'bg-rose-500/25 text-rose-200 border-rose-500/60 shadow-sm font-extrabold',
      icon: Flame,
      iconColor: 'text-rose-400',
      statusText: 'Risco Elevado',
      statusColor: 'text-rose-400',
      alertBanner: '⚠️ ALERTA DE SAÚDE MENTAL: As respostas indicam sobrecarga crítica, estresse elevado ou vulnerabilidade no ambiente de trabalho. Trata-se de um indicativo formal de risco à saúde mental sob os critérios do GRO / NR-1.'
    },
    warning: {
      border: 'border-amber-500/50 shadow-[0_0_30px_-5px_rgba(245,158,11,0.3)]',
      bg: 'from-amber-950/50 via-yellow-900/25 to-[#0c142c]/90',
      badgeBg: 'bg-amber-500/20 text-amber-200 border-amber-500/40',
      icon: AlertTriangle,
      iconColor: 'text-amber-400',
      statusText: 'Atenção Necessária',
      statusColor: 'text-amber-400',
      alertBanner: null
    },
    flow: {
      border: 'border-emerald-500/40 shadow-[0_0_30px_-5px_rgba(16,185,129,0.3)]',
      bg: 'from-emerald-950/40 via-teal-900/20 to-[#0c142c]/90',
      badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      icon: Sparkles,
      iconColor: 'text-emerald-400',
      statusText: 'Alto Fluxo & Harmonia',
      statusColor: 'text-emerald-400',
      alertBanner: null
    },
    balanced: {
      border: 'border-cyan-500/40 shadow-[0_0_30px_-5px_rgba(6,182,212,0.3)]',
      bg: 'from-cyan-950/40 via-blue-900/20 to-[#0c142c]/90',
      badgeBg: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
      icon: Shield,
      iconColor: 'text-cyan-400',
      statusText: 'Estável',
      statusColor: 'text-cyan-400',
      alertBanner: null
    }
  };

  const config = severityConfig[severity] || severityConfig.balanced;
  const IconComp = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className={`rounded-3xl bg-gradient-to-r ${config.bg} backdrop-blur-2xl border ${config.border} p-4 sm:p-6 md:p-8 relative overflow-hidden`}
    >
      {/* Top light line */}
      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-start gap-3 sm:gap-4">
          <div className={`p-2.5 sm:p-3.5 rounded-2xl bg-white/5 border border-white/10 ${config.iconColor} shrink-0 mt-0.5 sm:mt-1`}>
            <IconComp className="w-5 h-5 sm:w-7 sm:h-7 animate-pulse" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1">
              <span className={`text-[9.5px] sm:text-[10px] uppercase tracking-wider px-2 sm:px-2.5 py-0.5 rounded-full border ${config.badgeBg} whitespace-nowrap`}>
                {quadrant || 'Diagnóstico Geral'}
              </span>
              <span className="text-[11px] sm:text-xs text-slate-400 font-mono whitespace-nowrap">
                NR-1 / GRO Compliance
              </span>
            </div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold font-display text-white tracking-tight text-balance">
              {title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 mt-1.5 leading-relaxed max-w-2xl text-pretty">
              {summary}
            </p>
          </div>
        </div>

        {/* Quick synchrony pill */}
        <div className="flex md:flex-col items-center md:items-end justify-between md:justify-center border-t md:border-t-0 md:border-l border-white/10 pt-2.5 md:pt-0 md:pl-6 shrink-0 whitespace-nowrap bg-white/[0.02] md:bg-transparent p-2 md:p-0 rounded-xl md:rounded-none">
          <span className="text-[10.5px] sm:text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
            Status Geral
          </span>
          <span className={`text-base sm:text-xl md:text-2xl font-black font-display ${config.statusColor}`}>
            {synchronyScore}% <span className="text-xs font-normal text-slate-400">Sincronia</span>
          </span>
        </div>
      </div>

      {/* Critical Alert Warning Banner */}
      {config.alertBanner && (
        <div className="mt-3.5 pt-2.5 border-t border-rose-500/30 flex items-start gap-2 text-[11px] sm:text-xs text-rose-200 bg-rose-950/40 p-3 rounded-xl border border-rose-500/30 text-pretty">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <span>{config.alertBanner}</span>
        </div>
      )}
    </motion.div>
  );
}
