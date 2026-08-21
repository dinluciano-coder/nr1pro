import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Users, ShieldAlert, Award, TrendingUp, Download, Printer, FileText, CheckCircle2, AlertTriangle, Sparkles, Filter } from 'lucide-react';
import CorporateHeatmap from './CorporateHeatmap';
import CorporateRoiCalculator from './CorporateRoiCalculator';
import { getCorporateAggregatedData } from '../../services/storage';

export default function CorporateDashboard() {
  const [data] = useState(getCorporateAggregatedData());

  const handlePrintAudit = () => {
    window.print();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full space-y-6 sm:space-y-8 pb-12"
    >
      {/* Top B2B Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-950/60 via-slate-900/90 to-cyan-950/60 border border-purple-500/30 p-5 sm:p-8 backdrop-blur-2xl relative overflow-hidden shadow-2xl">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-purple-400 to-transparent pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-mono font-bold uppercase tracking-wider mb-2">
              <Building2 className="w-3.5 h-3.5" />
              <span>Painel Corporativo B2B • Visão SESMT / RH / CIPA</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold font-display text-white">
              Gestão de Riscos Ocupacionais (NR-1 / GRO)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed text-pretty">
              Monitoramento contínuo em tempo real da saúde psicossocial, aderência aos 4 pilares e auditoria de conformidade legal.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
            <button
              onClick={handlePrintAudit}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white text-xs font-bold transition-all shadow-md cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-4 h-4 shrink-0" />
              <span>Exportar Laudo Consolidado</span>
            </button>
          </div>
        </div>

        {/* 4 Executive KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6 pt-5 border-t border-white/10">
          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-slate-400 block mb-0.5">Adesão do Time</span>
            <strong className="text-xl sm:text-2xl font-black text-white font-display">{data.evaluatedEmployees}</strong>
            <span className="text-[10.5px] text-cyan-300 block">{data.participationRate}% do quadro ({data.totalEmployees} total)</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-slate-400 block mb-0.5">Sincronia Média</span>
            <strong className="text-xl sm:text-2xl font-black text-emerald-400 font-display">{data.averageSynchrony}%</strong>
            <span className="text-[10.5px] text-slate-400 block">Zona de Estabilidade Geral</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-slate-400 block mb-0.5">Foco de Atenção</span>
            <strong className="text-xl sm:text-2xl font-black text-rose-400 font-display">{data.criticalRiskPercentage}%</strong>
            <span className="text-[10.5px] text-rose-300 block">{data.criticalRiskCount} colaboradores em risco alto</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-slate-400 block mb-0.5">Conformidade NR-1</span>
            <strong className="text-xl sm:text-2xl font-black text-purple-300 font-display">100%</strong>
            <span className="text-[10.5px] text-emerald-300 block">Portaria MTP 4.219 OK</span>
          </div>
        </div>
      </div>

      {/* 1. Department Heatmap */}
      <CorporateHeatmap departments={data.departments} />

      {/* 2. Monthly Evolution Trendline Chart */}
      <div className="w-full rounded-2xl bg-[#0c142c]/75 backdrop-blur-2xl border border-purple-500/25 p-4 sm:p-6 md:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-white/10 pb-3">
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-display flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-purple-400" />
              <span>Evolução Histórica da Organização (Últimos 6 Meses)</span>
            </h4>
            <p className="text-[11px] text-slate-400">
              Trajetória de redução da sobrecarga e aumento da sincronia média após intervenções do GRO
            </p>
          </div>
        </div>

        {/* 6-Month Timeline Bar Chart */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {data.monthlyTrends.map((m, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-white/[0.02] border border-white/10 text-center flex flex-col justify-between">
              <span className="text-[11px] font-mono font-bold text-slate-400">{m.month}</span>
              
              <div className="my-2">
                <span className="text-lg sm:text-xl font-black text-white font-display block">{m.synchrony}%</span>
                <span className="text-[9.5px] text-cyan-300 block">Sincronia</span>
              </div>

              <div className="pt-2 border-t border-white/5 text-[9.5px] space-y-0.5">
                <div className="text-slate-400 flex justify-between">
                  <span>Carga:</span>
                  <strong className="text-rose-400">{m.demand}%</strong>
                </div>
                <div className="text-slate-400 flex justify-between">
                  <span>Risco:</span>
                  <strong className="text-amber-400">{m.burnoutRisk}%</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Corporate ROI Financial Calculator */}
      <CorporateRoiCalculator />
    </motion.div>
  );
}
