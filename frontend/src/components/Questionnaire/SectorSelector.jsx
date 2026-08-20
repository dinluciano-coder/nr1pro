import React from 'react';
import { SECTORS, EXPERIENCE_LEVELS, AGE_GROUPS, QUESTIONS } from '../../data/questions';
import { Briefcase, Award, Calendar, ArrowRight, ShieldCheck, Sparkles, CheckCircle2, HeartHandshake } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SectorSelector({ metadata, onChange, onStart }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -15, scale: 0.98 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-2xl mx-auto px-1"
    >
      <div className="relative rounded-3xl bg-[#0c142c]/75 backdrop-blur-2xl border border-cyan-500/25 p-4 sm:p-6 md:p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.5),0_0_35px_-5px_rgba(6,182,212,0.2)]">
        {/* Top Glow Accent */}
        <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent pointer-events-none" />

        {/* Header info */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500/15 via-purple-500/15 to-emerald-500/15 border border-cyan-500/30 text-cyan-300 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-3 shadow-sm whitespace-nowrap">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span>NR1pro by Luciano</span>
            <span className="text-white/40">•</span>
            <span>Mapeamento GRO</span>
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold font-display bg-gradient-to-r from-white via-cyan-100 to-cyan-300 bg-clip-text text-transparent text-balance">
            Diagnóstico de Riscos Psicossociais
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-xl mx-auto leading-relaxed text-pretty">
            Uma avaliação científica profunda em <strong className="whitespace-nowrap text-white">{QUESTIONS.length} dimensões</strong> mapeando Carga Mental, Autonomia, Suporte Social e Propósito conforme a <span className="whitespace-nowrap font-bold text-white">NR-1 (GRO)</span>.
          </p>
        </div>

        {/* Form Controls: 3 Demographics (Sector, Seniority, Age Group) */}
        <div className="space-y-3 sm:space-y-4 mb-5 sm:mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {/* Sector selection */}
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5 whitespace-nowrap">
                <Briefcase className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                Setor de Atuação
              </label>
              <select
                value={metadata.sector}
                onChange={(e) => onChange({ ...metadata, sector: e.target.value })}
                className="w-full px-3.5 py-2.5 sm:py-3 rounded-xl bg-slate-900/80 border border-white/15 text-slate-100 text-xs sm:text-sm focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none backdrop-blur-md transition-all cursor-pointer"
              >
                {SECTORS.map((s) => (
                  <option key={s} value={s} className="bg-slate-900 text-slate-100">
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Experience level */}
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5 whitespace-nowrap">
                <Award className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                Nível / Cargo
              </label>
              <select
                value={metadata.experience}
                onChange={(e) => onChange({ ...metadata, experience: e.target.value })}
                className="w-full px-3.5 py-2.5 sm:py-3 rounded-xl bg-slate-900/80 border border-purple-500/30 text-slate-100 text-xs sm:text-sm focus:border-purple-400 focus:ring-1 focus:ring-purple-400 outline-none backdrop-blur-md transition-all cursor-pointer"
              >
                {EXPERIENCE_LEVELS.map((exp) => (
                  <option key={exp} value={exp} className="bg-slate-900 text-slate-100">
                    {exp}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Age Group selection */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5 whitespace-nowrap">
              <Calendar className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              Faixa Etária (Para calibração do ciclo de vida)
            </label>
            <select
              value={metadata.ageGroup || '25-34'}
              onChange={(e) => onChange({ ...metadata, ageGroup: e.target.value })}
              className="w-full px-3.5 py-2.5 sm:py-3 rounded-xl bg-slate-900/80 border border-emerald-500/30 text-slate-100 text-xs sm:text-sm focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-none backdrop-blur-md transition-all cursor-pointer"
            >
              {AGE_GROUPS.map((age) => (
                <option key={age.value} value={age.value} className="bg-slate-900 text-slate-100">
                  {age.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 4 Pillars Overview Pill Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
          <div className="p-2 sm:p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-center">
            <span className="text-[9.5px] sm:text-[10px] font-bold text-rose-400 block uppercase whitespace-nowrap">Pilar A (4Q)</span>
            <span className="text-[10.5px] sm:text-[11px] text-slate-300 font-medium whitespace-nowrap">Carga Mental</span>
          </div>
          <div className="p-2 sm:p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-center">
            <span className="text-[9.5px] sm:text-[10px] font-bold text-cyan-400 block uppercase whitespace-nowrap">Pilar B (4Q)</span>
            <span className="text-[10.5px] sm:text-[11px] text-slate-300 font-medium whitespace-nowrap">Autonomia & Tempo</span>
          </div>
          <div className="p-2 sm:p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-center">
            <span className="text-[9.5px] sm:text-[10px] font-bold text-purple-400 block uppercase whitespace-nowrap">Pilar C (4Q)</span>
            <span className="text-[10.5px] sm:text-[11px] text-slate-300 font-medium whitespace-nowrap">Clima & Justiça</span>
          </div>
          <div className="p-2 sm:p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center">
            <span className="text-[9.5px] sm:text-[10px] font-bold text-emerald-400 block uppercase whitespace-nowrap">Pilar D (4Q)</span>
            <span className="text-[10.5px] sm:text-[11px] text-slate-300 font-medium whitespace-nowrap">Propósito & Vida</span>
          </div>
        </div>

        {/* Benefits bullets */}
        <div className="pt-3.5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10.5px] sm:text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span>Gráfico Radar Translúcido (4 Pilares)</span>
          </div>
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
            <span>Mapa Estelar do Universo</span>
          </div>
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Comparativo com Padrão Ideal NR-1</span>
          </div>
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <CheckCircle2 className="w-3.5 h-3.5 text-rose-400 shrink-0" />
            <span>Análise Geracional (100% LGPD)</span>
          </div>
        </div>

        {/* Start Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onStart}
          className="mt-6 sm:mt-7 w-full py-3.5 sm:py-4 px-4 sm:px-6 rounded-2xl bg-gradient-to-r from-cyan-500 via-purple-600 to-indigo-600 hover:from-cyan-400 hover:via-purple-500 hover:to-indigo-500 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all cursor-pointer min-h-[48px]"
        >
          <span className="whitespace-nowrap">Iniciar Autoavaliação NR1pro</span>
          <span className="whitespace-nowrap opacity-90 font-medium">({QUESTIONS.length} Questões)</span>
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 ml-1" />
        </motion.button>
      </div>
    </motion.div>
  );
}
