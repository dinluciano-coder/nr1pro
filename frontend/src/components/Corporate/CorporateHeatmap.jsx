import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, CheckCircle2, AlertTriangle, Building2, Flame, Users } from 'lucide-react';

export default function CorporateHeatmap({ departments = [] }) {
  const getStatusTheme = (status) => {
    switch (status) {
      case 'critical':
        return {
          bg: 'bg-rose-950/40 border-rose-500/50',
          badge: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
          icon: ShieldAlert,
          iconColor: 'text-rose-400',
          syncColor: 'text-rose-400'
        };
      case 'warning':
        return {
          bg: 'bg-amber-950/30 border-amber-500/40',
          badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
          icon: AlertTriangle,
          iconColor: 'text-amber-400',
          syncColor: 'text-amber-400'
        };
      case 'healthy':
      default:
        return {
          bg: 'bg-emerald-950/30 border-emerald-500/40',
          badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
          icon: CheckCircle2,
          iconColor: 'text-emerald-400',
          syncColor: 'text-emerald-400'
        };
    }
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="text-sm sm:text-base font-bold text-white font-display flex items-center gap-2">
            <Building2 className="w-4 h-4 text-cyan-400" />
            <span>Mapa de Calor por Departamentos (Heatmap NR-1 / GRO)</span>
          </h4>
          <p className="text-[11px] text-slate-400">
            Identificação em tempo real de focos de sobrecarga e risco psicossocial por setor
          </p>
        </div>
      </div>

      {/* Grid of Department Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {departments.map((dept) => {
          const theme = getStatusTheme(dept.status);
          const IconComp = theme.icon;

          return (
            <motion.div
              key={dept.id}
              whileHover={{ y: -3 }}
              className={`rounded-2xl border p-4 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between ${theme.bg}`}
            >
              <div>
                {/* Header card */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full border ${theme.badge} whitespace-nowrap`}>
                    {dept.riskLevel}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                    <Users className="w-3 h-3 text-slate-400" />
                    {dept.evaluated}/{dept.headcount} avaliados
                  </span>
                </div>

                {/* Title */}
                <h5 className="text-sm font-bold text-white mb-2 leading-snug">
                  {dept.name}
                </h5>

                {/* Synchrony Big Metric */}
                <div className="flex items-baseline justify-between border-y border-white/10 py-2 my-2">
                  <span className="text-xs text-slate-300">Índice Médio de Sincronia:</span>
                  <strong className={`text-xl font-black font-display ${theme.syncColor}`}>
                    {dept.synchrony}%
                  </strong>
                </div>

                {/* 4 Pillars Mini Bars */}
                <div className="space-y-1.5 text-[10px] text-slate-300">
                  <div className="flex justify-between">
                    <span>Carga Mental (Pilar A):</span>
                    <span className={`font-mono font-bold ${dept.pilarA_demand > 70 ? 'text-rose-400' : 'text-slate-200'}`}>
                      {dept.pilarA_demand}% {dept.pilarA_demand > 70 ? '▲ Crítico' : ''}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Autonomia & Agência (Pilar B):</span>
                    <span className="font-mono text-cyan-300 font-bold">{dept.pilarB_autonomy}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Apoio da Liderança (Pilar C):</span>
                    <span className="font-mono text-purple-300 font-bold">{dept.pilarC_support}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Clima & Propósito (Pilar D):</span>
                    <span className="font-mono text-emerald-300 font-bold">{dept.pilarD_purpose}%</span>
                  </div>
                </div>
              </div>

              {/* Footer Diagnosis Trigger */}
              <div className="mt-3 pt-2 border-t border-white/10 text-[10px] text-slate-400 flex items-start gap-1.5">
                <IconComp className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${theme.iconColor}`} />
                <span>
                  <strong>Principal Foco:</strong> {dept.topStrainReason}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
