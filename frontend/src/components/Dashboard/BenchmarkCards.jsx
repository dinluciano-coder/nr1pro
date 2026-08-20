import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Users, Award, ShieldAlert, CheckCircle2, Zap } from 'lucide-react';

export default function BenchmarkCards({ benchmarks, userScores, sector }) {
  // Generate contextual high-impact comparative insights
  const insights = [
    {
      id: 'demand_insight',
      title: 'Carga Mental & Ritmo',
      pillar: 'Pilar A (NR-1)',
      diff: Math.round(userScores.pilarA_pct - (benchmarks?.pilarA_avg || 60)),
      percentile: benchmarks?.pilarA_percentile || 65,
      isHigherRisk: userScores.pilarA_pct > (benchmarks?.pilarA_avg || 60),
      description: userScores.pilarA_pct > (benchmarks?.pilarA_avg || 60)
        ? `Sua percepção de Carga Mental é ${Math.abs(Math.round(userScores.pilarA_pct - (benchmarks?.pilarA_avg || 60)))}% maior que a média geral dos usuários.`
        : `Sua percepção de Carga Mental está ${Math.abs(Math.round((benchmarks?.pilarA_avg || 60) - userScores.pilarA_pct))}% abaixo da média geral, denotando ritmo sustentável.`,
      icon: userScores.pilarA_pct > 70 ? ShieldAlert : CheckCircle2,
      color: userScores.pilarA_pct > 70 ? 'rose' : 'emerald',
      badgeText: userScores.pilarA_pct > 70 ? 'Atenção GRO' : 'Carga Equilibrada'
    },
    {
      id: 'support_insight',
      title: 'Suporte & Relacionamentos',
      pillar: 'Pilar C (Clima)',
      diff: Math.round(userScores.pilarC_pct - (benchmarks?.pilarC_avg || 65)),
      percentile: benchmarks?.pilarC_percentile || 72,
      isHigherRisk: userScores.pilarC_pct < 40,
      description: benchmarks?.pilarC_percentile >= 75
        ? `Você está no grupo dos ${100 - Math.round(benchmarks?.pilarC_percentile || 80)}% com maior nível de Suporte e Segurança Psicológica.`
        : `Seu suporte percebido da liderança e pares está no percentil ${Math.round(benchmarks?.pilarC_percentile || 50)}% da base comparada.`,
      icon: Award,
      color: 'purple',
      badgeText: `Top ${(100 - (benchmarks?.pilarC_percentile || 70))}% Cohort`
    },
    {
      id: 'autonomy_insight',
      title: 'Autonomia vs. Mercado',
      pillar: 'Pilar B (Controle)',
      diff: Math.round(userScores.pilarB_pct - (benchmarks?.pilarB_avg || 58)),
      percentile: benchmarks?.pilarB_percentile || 55,
      isHigherRisk: userScores.pilarB_pct < 45,
      description: userScores.pilarB_pct >= (benchmarks?.pilarB_avg || 58)
        ? `Seu nível de domínio e autonomia sobre processos supera em ${Math.round(userScores.pilarB_pct - (benchmarks?.pilarB_avg || 58))}% a média do setor ${sector || 'Geral'}.`
        : `Você reporta ${Math.abs(Math.round((benchmarks?.pilarB_avg || 58) - userScores.pilarB_pct))}% menos flexibilidade e autonomia do que a média dos pares.`,
      icon: Zap,
      color: 'cyan',
      badgeText: 'Fator Protetor NR-1'
    }
  ];

  const colorStyles = {
    rose: {
      border: 'border-rose-500/30 hover:border-rose-500/50',
      bg: 'bg-rose-500/10',
      text: 'text-rose-400',
      glow: 'shadow-[0_0_25px_-5px_rgba(244,63,94,0.2)]',
    },
    purple: {
      border: 'border-purple-500/30 hover:border-purple-500/50',
      bg: 'bg-purple-500/10',
      text: 'text-purple-400',
      glow: 'shadow-[0_0_25px_-5px_rgba(139,92,246,0.2)]',
    },
    cyan: {
      border: 'border-cyan-500/30 hover:border-cyan-500/50',
      bg: 'bg-cyan-500/10',
      text: 'text-cyan-400',
      glow: 'shadow-[0_0_25px_-5px_rgba(6,182,212,0.2)]',
    },
    emerald: {
      border: 'border-emerald-500/30 hover:border-emerald-500/50',
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-400',
      glow: 'shadow-[0_0_25px_-5px_rgba(16,185,129,0.2)]',
    }
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="text-sm font-bold text-white font-display flex items-center gap-2">
            <Users className="w-4 h-4 text-cyan-400" />
            Benchmarking Anônimo & Comparação Social
          </h4>
          <p className="text-[11px] text-slate-400">
            Comparativo estatístico com mais de 1.400 profissionais cadastrados (LGPD Compliant)
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {insights.map((item, idx) => {
          const theme = colorStyles[item.color] || colorStyles.cyan;
          const IconComp = item.icon;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx, duration: 0.4 }}
              whileHover={{ y: -3 }}
              className={`rounded-2xl bg-[#0b132a]/70 backdrop-blur-xl border p-5 ${theme.border} ${theme.glow} transition-all duration-300 relative overflow-hidden flex flex-col justify-between`}
            >
              {/* Top rim accent */}
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

              <div>
                {/* Header card */}
                <div className="flex items-center justify-between mb-3 gap-2">
                  <div className="flex items-center gap-2">
                    <div className={`p-2 rounded-xl ${theme.bg} ${theme.text} shrink-0`}>
                      <IconComp className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-white whitespace-nowrap">{item.title}</h5>
                      <span className="text-[10px] text-slate-400 font-mono whitespace-nowrap">{item.pillar}</span>
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${theme.bg} ${theme.text} border border-current/20 whitespace-nowrap shrink-0`}>
                    {item.badgeText}
                  </span>
                </div>

                {/* Main Insight Body */}
                <p className="text-xs text-slate-300 leading-relaxed font-normal text-pretty">
                  {item.description}
                </p>
              </div>

              {/* Footer Stat Metric */}
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px]">
                <span className="text-slate-400 whitespace-nowrap">Posição no Universo:</span>
                <span className={`font-mono font-bold ${theme.text} whitespace-nowrap`}>
                  Percentil {Math.round(item.percentile)}º
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
