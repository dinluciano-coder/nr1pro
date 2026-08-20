import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ShieldAlert, AlertTriangle, Scale, Clock, FileCheck2, Info, BookOpen } from 'lucide-react';

export default function RiskMatrixCard({ userScores, diagnosis }) {
  const { synchronyIndex, pilarA_pct, pilarB_pct, pilarC_pct, pilarD_pct } = userScores;

  // GRO NR-1 Risk Categorization based on Item 1.5.4.4.2
  let riskLevel = {
    category: 'Risco Crítico / Ação Imediata',
    levelCode: 'Nível 5 (Máximo)',
    probability: 'Alta (Exposição Diária Contínua)',
    severity: 'Severa (Risco Iminente de Burnout e Esgotamento)',
    timeline: 'Imediato (48h a 7 dias)',
    badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/50',
    cardBorder: 'border-rose-500/40 bg-rose-950/20',
    icon: ShieldAlert,
    iconColor: 'text-rose-400',
    pgrAction: 'A empresa precisa intervir imediatamente para reduzir sobrecargas e proteger a saúde física e mental do colaborador no inventário de riscos.'
  };

  if (synchronyIndex >= 80) {
    riskLevel = {
      category: 'Risco Baixo / Ambiente Saudável',
      levelCode: 'Nível 1 (Mínimo)',
      probability: 'Baixa (Ambiente com forte apoio e autonomia)',
      severity: 'Leve (Carga de trabalho sob controle)',
      timeline: 'Monitoramento Anual Contínuo',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50',
      cardBorder: 'border-emerald-500/30 bg-emerald-950/15',
      icon: ShieldCheck,
      iconColor: 'text-emerald-400',
      pgrAction: 'Ambiente de trabalho exemplar. Manter as boas práticas de gestão e apoio mútuo.'
    };
  } else if (synchronyIndex >= 65) {
    riskLevel = {
      category: 'Risco Controlado / Aceitável',
      levelCode: 'Nível 2 (Estável)',
      probability: 'Média-Baixa (Processos bem organizados)',
      severity: 'Moderada (Demandas pontuais sem impacto na saúde)',
      timeline: 'Revisão Trimestral',
      badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50',
      cardBorder: 'border-cyan-500/30 bg-cyan-950/15',
      icon: Scale,
      iconColor: 'text-cyan-400',
      pgrAction: 'Acompanhar a rotina da equipe para manter o equilíbrio e evitar acúmulo de horas extras.'
    };
  } else if (synchronyIndex >= 45) {
    riskLevel = {
      category: 'Risco Moderado / Requer Atenção',
      levelCode: 'Nível 3 (Atenção)',
      probability: 'Média (Demandas altas frequentes)',
      severity: 'Significativa (Cansaço e estresse acumulado)',
      timeline: 'Plano de Ação em até 30 dias',
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/50',
      cardBorder: 'border-amber-500/30 bg-amber-950/15',
      icon: AlertTriangle,
      iconColor: 'text-amber-400',
      pgrAction: 'Criar um plano preventivo junto à liderança para organizar prazos e melhorar a comunicação.'
    };
  }

  const IconComp = riskLevel.icon;

  return (
    <div className={`w-full rounded-2xl backdrop-blur-2xl border ${riskLevel.cardBorder} p-4 sm:p-6 md:p-8 shadow-xl relative overflow-hidden transition-all duration-300`}>
      {/* Top light line */}
      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6 border-b border-white/10 pb-3 sm:pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[9.5px] sm:text-[10px] font-mono uppercase font-bold text-slate-300 mb-1 whitespace-nowrap">
            <FileCheck2 className="w-3 h-3 text-cyan-400" />
            <span>Classificação Oficial de Riscos (GRO / PGR)</span>
          </div>
          <h4 className="text-base sm:text-lg font-bold text-white font-display">
            Matriz de Gravidade do Risco no Trabalho
          </h4>
          <p className="text-xs text-slate-300 text-pretty">
            Enquadramento oficial do seu resultado segundo a NR-1, indicando o nível de urgência para melhorias na empresa.
          </p>
        </div>

        <div className={`px-3 py-1.5 rounded-xl border text-xs font-extrabold ${riskLevel.badgeColor} whitespace-nowrap flex items-center gap-1.5 self-start sm:self-auto shrink-0`}>
          <IconComp className="w-4 h-4 shrink-0" />
          <span>{riskLevel.category}</span>
        </div>
      </div>

      {/* 4 Dimension Technical Grid (2x2 on Mobile, 4 on Desktop) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-4 sm:mb-6 text-xs">
        <div className="p-2.5 sm:p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
          <span className="text-[9px] sm:text-[10px] font-mono uppercase text-slate-400 block mb-0.5">Nível de Risco</span>
          <strong className="text-xs sm:text-sm text-white font-display block truncate">{riskLevel.levelCode}</strong>
          <span className="text-[10px] sm:text-[11px] text-slate-400 truncate block">Escala de segurança</span>
        </div>

        <div className="p-2.5 sm:p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
          <span className="text-[9px] sm:text-[10px] font-mono uppercase text-slate-400 block mb-0.5">Frequência</span>
          <strong className="text-xs sm:text-sm text-cyan-300 font-display block truncate">{riskLevel.probability.split(' ')[0]}</strong>
          <span className="text-[10px] sm:text-[11px] text-slate-400 truncate block">{riskLevel.probability}</span>
        </div>

        <div className="p-2.5 sm:p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
          <span className="text-[9px] sm:text-[10px] font-mono uppercase text-slate-400 block mb-0.5">Impacto Saúde</span>
          <strong className="text-xs sm:text-sm text-purple-300 font-display block truncate">{riskLevel.severity.split(' ')[0]}</strong>
          <span className="text-[10px] sm:text-[11px] text-slate-400 truncate block">{riskLevel.severity}</span>
        </div>

        <div className="p-2.5 sm:p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
          <span className="text-[9px] sm:text-[10px] font-mono uppercase text-slate-400 block mb-0.5">Prazo Resposta</span>
          <strong className="text-xs sm:text-sm text-amber-300 font-display block truncate">{riskLevel.timeline}</strong>
          <span className="text-[10px] sm:text-[11px] text-slate-400 truncate block">Tempo máximo</span>
        </div>
      </div>

      {/* Official Legal Directive */}
      <div className="p-3 sm:p-4 rounded-xl bg-slate-900/80 border border-white/10 flex items-start gap-2.5 sm:gap-3 text-xs text-slate-300 text-pretty mb-3">
        <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <strong className="text-white block mb-0.5">O que a empresa deve fazer:</strong>
          <span>{riskLevel.pgrAction}</span>
        </div>
      </div>

      {/* Glossary of Terms / Siglas Explicadas */}
      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-[10.5px] sm:text-[11px] text-slate-400 space-y-1">
        <strong className="text-slate-300 flex items-center gap-1.5 text-xs">
          <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
          Dicionário Rápido de Siglas:
        </strong>
        <p>• <strong className="text-slate-200">GRO (Gerenciamento de Riscos Ocupacionais):</strong> Sistema obrigatório por lei para mapear e combater riscos à saúde dos colaboradores.</p>
        <p>• <strong className="text-slate-200">PGR (Programa de Gerenciamento de Riscos):</strong> Plano de ação formal onde a empresa registra melhorias contínuas.</p>
        <p>• <strong className="text-slate-200">NR-1:</strong> Norma do Ministério do Trabalho que protege a saúde física e mental dos trabalhadores.</p>
      </div>
    </div>
  );
}
