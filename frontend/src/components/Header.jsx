import React from 'react';
import { Activity, ShieldCheck, Sparkles, RefreshCw, Building2, User, GraduationCap } from 'lucide-react';

export default function Header({ currentStep, totalSteps, onReset, isDashboard, appMode = 'employee', onToggleMode, onOpenAcademyModal }) {
  return (
    <header className="w-full max-w-6xl mx-auto px-3 sm:px-4 py-2 md:py-3 flex items-center justify-between z-20 shrink-0 flex-wrap gap-2">
      {/* Brand & Logo: NR1pro by Luciano */}
      <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
        <div className="relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-tr from-cyan-500/20 via-purple-500/20 to-emerald-500/20 border border-cyan-500/30 backdrop-blur-md shadow-[0_0_16px_rgba(6,182,212,0.25)] shrink-0">
          <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 animate-pulse" />
          <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-cyan-400 shadow-[0_0_6px_#06b6d4]" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap">
            <h1 className="text-base sm:text-lg md:text-xl font-bold tracking-tight font-display bg-gradient-to-r from-white via-cyan-100 to-cyan-400 bg-clip-text text-transparent whitespace-nowrap">
              NR1<span className="text-cyan-400 font-extrabold">pro</span>
            </h1>
            <span className="text-[10px] sm:text-[11px] font-semibold text-slate-300 bg-white/5 border border-white/10 px-1.5 py-0.2 sm:py-0.5 rounded-md whitespace-nowrap">
              by Luciano
            </span>
            <span className="hidden xs:inline-flex sm:inline-flex items-center gap-1 text-[9px] sm:text-[9.5px] uppercase font-semibold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 whitespace-nowrap">
              <Sparkles className="w-2.5 h-2.5 shrink-0" />
              <span>GRO / NR-1</span>
            </span>
          </div>
          <p className="text-[9px] sm:text-[10px] md:text-[11px] text-slate-400 truncate max-w-[210px] sm:max-w-none leading-tight">
            Plataforma Integrada de Inteligência Psicossocial & GRO
          </p>
        </div>
      </div>

      {/* Right controls + Academy Shortcut + Mode Switcher */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {/* Academy Microlearning Button */}
        <button
          onClick={onOpenAcademyModal}
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-[11px] sm:text-xs font-bold transition-all cursor-pointer whitespace-nowrap min-h-[36px]"
          title="Academia de Treinamentos NR-1 com Certificado"
        >
          <GraduationCap className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="hidden sm:inline">Academia NR-1</span>
          <span className="sm:hidden">Treinar</span>
          <span className="text-[9px] bg-cyan-500/20 text-cyan-200 px-1 rounded uppercase font-mono hidden md:inline">
            Certificado
          </span>
        </button>

        {/* Mode Switcher Toggle */}
        <div className="flex items-center bg-slate-900/80 p-0.5 sm:p-1 rounded-xl border border-white/10 text-xs">
          <button
            onClick={() => onToggleMode && onToggleMode('employee')}
            className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap text-[10.5px] sm:text-xs ${
              appMode === 'employee'
                ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <User className="w-3 h-3 shrink-0" />
            <span>Colaborador</span>
          </button>

          <button
            onClick={() => onToggleMode && onToggleMode('corporate')}
            className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap text-[10.5px] sm:text-xs ${
              appMode === 'corporate'
                ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Building2 className="w-3 h-3 shrink-0" />
            <span>Empresa / RH</span>
          </button>
        </div>

        {isDashboard && appMode === 'employee' && (
          <button
            onClick={onReset}
            className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 text-xs font-medium text-slate-200 bg-white/5 hover:bg-white/10 border border-white/15 rounded-lg transition-all shadow-sm hover:border-cyan-500/40 cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className="w-3 h-3 text-cyan-400 shrink-0" />
            <span className="hidden sm:inline">Nova Avaliação</span>
            <span className="sm:hidden">Novo</span>
          </button>
        )}
      </div>
    </header>
  );
}
