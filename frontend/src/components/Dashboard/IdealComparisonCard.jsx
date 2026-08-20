import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IDEAL_GRO_TARGETS, AGE_GROUPS } from '../../data/questions';
import { Award, CheckCircle2, ChevronRight, HelpCircle, Sparkles, UserCheck, Flame, Compass, HeartPulse } from 'lucide-react';

export default function IdealComparisonCard({ userScores, ageGroup = '25-34' }) {
  const [activeTab, setActiveTab] = useState('ideal'); // 'ideal' | 'age'

  const currentAgeInfo = AGE_GROUPS.find(a => a.value === ageGroup) || AGE_GROUPS[1];

  const pillarsComparison = [
    {
      key: 'pilarA',
      name: 'Pilar A: Demandas & Carga Mental',
      userVal: Math.round(userScores.pilarA_pct),
      idealVal: IDEAL_GRO_TARGETS.pilarA.target,
      idealRange: IDEAL_GRO_TARGETS.pilarA.range,
      idealDesc: IDEAL_GRO_TARGETS.pilarA.idealDesc,
      isGood: userScores.pilarA_pct <= 35,
      direction: 'menor é melhor (≤ 30%)',
      color: 'rose',
      actionToIdeal: userScores.pilarA_pct > 35
        ? `Você está ${Math.round(userScores.pilarA_pct - 30)}% acima do teto saudável de sobrecarga. Ação ideal: Reduzir fragmentação de foco e instituir corte de notificações fora do horário.`
        : 'Excelente! Sua carga de trabalho e desconexão estão no padrão de proteção ideal.'
    },
    {
      key: 'pilarB',
      name: 'Pilar B: Autonomia & Recursos',
      userVal: Math.round(userScores.pilarB_pct),
      idealVal: IDEAL_GRO_TARGETS.pilarB.target,
      idealRange: IDEAL_GRO_TARGETS.pilarB.range,
      idealDesc: IDEAL_GRO_TARGETS.pilarB.idealDesc,
      isGood: userScores.pilarB_pct >= 75,
      direction: 'maior é melhor (≥ 80%)',
      color: 'cyan',
      actionToIdeal: userScores.pilarB_pct < 75
        ? `Faltam ${Math.round(85 - userScores.pilarB_pct)}% para o nível ótimo de controle. Ação ideal: Conquistar maior poder de decisão na ordem das tarefas.`
        : 'Perfeito! Seu nível de autonomia e agência decisória cumpre os mais altos padrões do modelo Karasek.'
    },
    {
      key: 'pilarC',
      name: 'Pilar C: Suporte, Clima & Segurança',
      userVal: Math.round(userScores.pilarC_pct),
      idealVal: IDEAL_GRO_TARGETS.pilarC.target,
      idealRange: IDEAL_GRO_TARGETS.pilarC.range,
      idealDesc: IDEAL_GRO_TARGETS.pilarC.idealDesc,
      isGood: userScores.pilarC_pct >= 80,
      direction: 'maior é melhor (≥ 85%)',
      color: 'purple',
      actionToIdeal: userScores.pilarC_pct < 80
        ? `Faltam ${Math.round(90 - userScores.pilarC_pct)}% para a segurança psicológica ideal. Ação ideal: Fortalecer o canal de feedback com o líder imediato.`
        : 'Exemplar! Você atua em um ambiente com clima seguro, respeitoso e acolhedor.'
    },
    {
      key: 'pilarD',
      name: 'Pilar D: Propósito, Felicidade & Vida',
      userVal: Math.round(userScores.pilarD_pct),
      idealVal: IDEAL_GRO_TARGETS.pilarD.target,
      idealRange: IDEAL_GRO_TARGETS.pilarD.range,
      idealDesc: IDEAL_GRO_TARGETS.pilarD.idealDesc,
      isGood: userScores.pilarD_pct >= 75,
      direction: 'maior é melhor (≥ 80%)',
      color: 'emerald',
      actionToIdeal: userScores.pilarD_pct < 75
        ? `Gap de ${Math.round(88 - userScores.pilarD_pct)}% para o alinhamento de vida ideal. Ação ideal: Readequar a rotina para preservar sono, saúde física e bem-estar.`
        : 'Extraordinário! Seu trabalho está intimamente conectado com seus valores de vida.'
    }
  ];

  return (
    <div className="w-full rounded-2xl bg-[#0c142c]/75 backdrop-blur-2xl border border-cyan-500/20 p-4 sm:p-6 md:p-8 shadow-xl relative overflow-hidden">
      {/* Top light line */}
      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent pointer-events-none" />

      {/* Header with Navigation Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6 border-b border-white/10 pb-3 sm:pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-[9.5px] sm:text-[10px] font-mono uppercase font-bold mb-1 whitespace-nowrap">
            <Sparkles className="w-3 h-3 shrink-0" />
            <span>Parâmetros Científicos & GRO</span>
          </div>
          <h4 className="text-base sm:text-lg font-bold text-white font-display">
            {activeTab === 'ideal' ? 'O Perfil Ideal da NR-1 vs. Seu Resultado' : 'Fatores Etários & Momento de Vida'}
          </h4>
          <p className="text-xs text-slate-300 text-pretty">
            {activeTab === 'ideal' 
              ? 'Descubra o que a ciência ocupacional e o GRO definem como padrão saudável.' 
              : 'Como sua faixa etária interage com a percepção de estresse e bem-estar.'}
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-1.5 bg-slate-900/80 p-1 rounded-xl border border-white/10 shrink-0 w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('ideal')}
            className={`flex-1 sm:flex-none text-center px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'ideal'
                ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🎯 Cenário Ideal NR-1
          </button>
          <button
            onClick={() => setActiveTab('age')}
            className={`flex-1 sm:flex-none text-center px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'age'
                ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🧠 Fator Idade & Vida
          </button>
        </div>
      </div>

      {/* TAB 1: O CENÁRIO IDEAL DO GRO */}
      {activeTab === 'ideal' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-3 sm:space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {pillarsComparison.map((item) => (
              <div
                key={item.key}
                className="p-3.5 sm:p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-500/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2 gap-2">
                    <span className="text-xs font-bold text-white font-display">
                      {item.name}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 whitespace-nowrap">
                      Meta: <strong className="text-cyan-300">{item.idealRange}</strong>
                    </span>
                  </div>

                  {/* Progress Comparison bar */}
                  <div className="space-y-1 mb-2.5">
                    <div className="flex justify-between text-[10.5px] sm:text-[11px] whitespace-nowrap">
                      <span className="text-slate-400">Seu score atual:</span>
                      <span className={`font-mono font-bold ${item.isGood ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {item.userVal}% {item.isGood ? '✓ (Na meta)' : '▲ (Ajuste)'}
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-white/10 relative">
                      <div
                        className={`h-full rounded-full ${item.isGood ? 'bg-emerald-400' : 'bg-gradient-to-r from-amber-500 to-cyan-500'}`}
                        style={{ width: `${item.userVal}%` }}
                      />
                    </div>
                  </div>

                  <p className="text-[10.5px] sm:text-[11px] text-slate-300 leading-relaxed mb-2 text-pretty">
                    <strong className="text-slate-200">Padrão ideal: </strong>
                    {item.idealDesc}
                  </p>
                </div>

                <div className="mt-1.5 pt-1.5 border-t border-white/10 text-[10.5px] sm:text-[11px] text-cyan-300 font-medium text-pretty">
                  💡 {item.actionToIdeal}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 sm:p-3.5 rounded-xl bg-gradient-to-r from-cyan-950/40 via-purple-950/40 to-slate-900 border border-cyan-500/30 flex items-center gap-2.5 sm:gap-3 text-xs text-slate-200 text-pretty">
            <Award className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 shrink-0" />
            <span>
              <strong>Meta Global NR1pro: </strong>
              Sincronia ≥ 85% atinge a <em>Zona de Alta Sustentabilidade Ocupacional</em>, reduzindo expressivamente o estresse e o desgaste biológico.
            </span>
          </div>
        </motion.div>
      )}

      {/* TAB 2: A INFLUÊNCIA DA IDADE / FASE DA VIDA */}
      {activeTab === 'age' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-3 sm:space-y-4"
        >
          {/* Main Answer Header */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-purple-950/30 border border-purple-500/30 text-xs sm:text-sm text-slate-200 leading-relaxed text-pretty">
            <h5 className="font-bold text-purple-300 text-sm sm:text-base mb-1 flex items-center gap-2">
              <HeartPulse className="w-4 h-4 text-purple-400 shrink-0" />
              <span>Sim, a idade e fase de vida influenciam nos resultados!</span>
            </h5>
            <p className="text-[11px] sm:text-xs text-slate-300">
              Estudos científicos de psicologia ocupacional comprovam que as <strong>fontes de estresse</strong> e as <strong>respostas físicas</strong> mudam conforme a faixa etária:
            </p>
          </div>

          {/* Generational Breakdown Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3 text-xs">
            <div className="p-3 sm:p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
              <div className="flex items-center gap-1.5 text-cyan-400 font-bold mb-1">
                <span>🌱 18 a 29 anos</span>
              </div>
              <span className="text-[9.5px] uppercase font-mono text-slate-400 block mb-1.5 whitespace-nowrap">Início & Consolidação</span>
              <p className="text-[10.5px] sm:text-[11px] text-slate-300 leading-relaxed text-pretty">
                Maior vulnerabilidade à <strong>ansiedade de validação</strong> e sobrecarga por multitarefa digital. Alta adaptabilidade a novas ferramentas.
              </p>
            </div>

            <div className="p-3 sm:p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
              <div className="flex items-center gap-1.5 text-purple-400 font-bold mb-1">
                <span>⚡ 30 a 49 anos</span>
              </div>
              <span className="text-[9.5px] uppercase font-mono text-slate-400 block mb-1.5 whitespace-nowrap">Pico de Responsabilidade</span>
              <p className="text-[10.5px] sm:text-[11px] text-slate-300 leading-relaxed text-pretty">
                Pico estatístico de <strong>risco de Burnout</strong> e <em>conflito trabalho-família</em> (cuidados familiares e metas). Exige desconexão noturna rigorosa.
              </p>
            </div>

            <div className="p-3 sm:p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold mb-1">
                <span>👑 50+ anos</span>
              </div>
              <span className="text-[9.5px] uppercase font-mono text-slate-400 block mb-1.5 whitespace-nowrap">Maturidade & Legado</span>
              <p className="text-[10.5px] sm:text-[11px] text-slate-300 leading-relaxed text-pretty">
                Maior <strong>resiliência emocional</strong>. Maior estresse gerado por burocracia ou falta de reconhecimento da experiência acumulada.
              </p>
            </div>
          </div>

          {/* Current User Age Context Pill */}
          <div className="p-2.5 sm:p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs text-slate-300 flex-wrap gap-2">
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <UserCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>Sua faixa: <strong>{currentAgeInfo.label}</strong></span>
            </span>
            <span className="text-[10.5px] sm:text-[11px] font-mono text-purple-300 whitespace-nowrap">
              Fase: {currentAgeInfo.phase}
            </span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
