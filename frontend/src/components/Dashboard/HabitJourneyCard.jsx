import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, CheckCircle2, Circle, Trophy, Sparkles, Award, Flame, ChevronRight, ShieldCheck } from 'lucide-react';
import { getHabitProgress, saveHabitProgress } from '../../services/storage';

export default function HabitJourneyCard() {
  const [progress, setProgress] = useState({});
  const [activeWeek, setActiveWeek] = useState(1); // 1, 2, 3

  useEffect(() => {
    setProgress(getHabitProgress());
  }, []);

  const toggleDay = (dayNum) => {
    const updated = {
      ...progress,
      [dayNum]: !progress[dayNum]
    };
    setProgress(updated);
    saveHabitProgress(updated);
  };

  const completedCount = Object.values(progress).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / 21) * 100);

  const weeksData = [
    {
      week: 1,
      title: 'Semana 1: Higiene Digital & Desconexão',
      theme: 'cyan',
      description: 'Estabelecer limites claros de trabalho e proteger o repouso noturno',
      days: [
        { day: 1, title: 'Corte Noturno', task: 'Desligue alertas e notificações de e-mail/chat após o fim do expediente.' },
        { day: 2, title: 'Início sem Tela', task: 'Não abra e-mails nos primeiros 15 minutos do dia; beba água e organize prioridades.' },
        { day: 3, title: 'Pausa Visual', task: 'Faça 2 pausas de 5 minutos longe de qualquer tela durante a tarde.' },
        { day: 4, title: 'Almoço Sagrado', task: 'Almoce sem checar mensagens corporativas ou responder pendências.' },
        { day: 5, title: 'Limpeza de Abas', task: 'Feche todas as abas e programas não essenciais ao encerrar a semana.' },
        { day: 6, title: 'Desconexão Real', task: 'Passe o dia sem abrir aplicativos de trabalho no celular pessoal.' },
        { day: 7, title: 'Recuperação Biológica', task: 'Garanta 8 horas de sono contínuo em ambiente escuro e silencioso.' }
      ]
    },
    {
      week: 2,
      title: 'Semana 2: Autonomia & Foco Profundo',
      theme: 'purple',
      description: 'Reduzir a fragmentação mental e conquistar blocos de foco',
      days: [
        { day: 8, title: 'Bloco de 60min', task: 'Reserve 1 hora sem interrupções para avançar na tarefa mais importante.' },
        { day: 9, title: 'Agrupamento de Mensagens', task: 'Responda mensagens apenas em 3 horários específicos do dia.' },
        { day: 10, title: 'Eliminação de Reunião', task: 'Substitua ou dispense uma reunião que poderia ser resolvida por mensagem.' },
        { day: 11, title: 'Organização do Espaço', task: 'Organize sua mesa física e sua área de trabalho digital.' },
        { day: 12, title: 'Delegação ou Ajuda', task: 'Peça apoio ou compartilhe uma dúvida técnica com um colega.' },
        { day: 13, title: 'Pausa Ativa', task: 'Faça 10 minutos de caminhada ou alongamento no meio da jornada.' },
        { day: 14, title: 'Revisão de Vitórias', task: 'Anote 3 entregas de sucesso que você realizou nesta semana.' }
      ]
    },
    {
      week: 3,
      title: 'Semana 3: Comunicação & Vínculos Saudáveis',
      theme: 'emerald',
      description: 'Alinhamento claro com a liderança e fortalecimento de apoio',
      days: [
        { day: 15, title: 'Prioridade Número 1', task: 'Pergunte ao seu líder qual é a entrega prioritária da semana.' },
        { day: 16, title: 'Elogio Sincero', task: 'Reconheça a ajuda ou o bom trabalho de um colega da equipe.' },
        { day: 17, title: 'Dizer Não Educado', task: 'Negocie um prazo estendido para uma tarefa não urgente com empatia.' },
        { day: 18, title: 'Feedback de Clima', task: 'Compartilhe uma ideia construtiva de melhoria de processo com o time.' },
        { day: 19, title: 'Alinhamento de PDI', task: 'Revise suas metas profissionais para os próximos 3 meses.' },
        { day: 20, title: 'Celebração da Semana', task: 'Celebre o encerramento do ciclo com uma atividade relaxante.' },
        { day: 21, title: 'Reavaliação NR1pro', task: 'Refaça a autoavaliação no app e compare sua evolução na tela!' }
      ]
    }
  ];

  const currentWeekData = weeksData[activeWeek - 1];

  let badge = { name: 'Iniciante do Bem-Estar', color: 'text-slate-400', icon: Circle };
  if (completedCount >= 21) badge = { name: '👑 Mestre da Saúde Mental (21 Dias)', color: 'text-amber-400', icon: Trophy };
  else if (completedCount >= 14) badge = { name: '🥇 Campeão de Hábitos (2 Semanas)', color: 'text-emerald-400', icon: Award };
  else if (completedCount >= 7) badge = { name: '🥈 Foco & Desconexão (1 Semana)', color: 'text-cyan-400', icon: Sparkles };

  const BadgeIcon = badge.icon;

  return (
    <div className="w-full rounded-2xl bg-[#0c142c]/75 backdrop-blur-2xl border border-emerald-500/25 p-4 sm:p-6 md:p-8 shadow-xl relative overflow-hidden">
      {/* Top light line */}
      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6 border-b border-white/10 pb-3 sm:pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[9.5px] sm:text-[10px] font-mono uppercase font-bold mb-1 whitespace-nowrap">
            <Trophy className="w-3 h-3 text-emerald-400" />
            <span>Gamificação & Hábitos • 21 Dias</span>
          </div>
          <h4 className="text-base sm:text-lg font-bold text-white font-display">
            Jornada de 21 Dias de Micro-Hábitos NR-1
          </h4>
          <p className="text-xs text-slate-300 text-pretty">
            Pequenos passos diários para reduzir o estresse, blindar o foco e conquistar sustentabilidade profissional.
          </p>
        </div>

        {/* Badge & Total Progress */}
        <div className="flex items-center gap-3 bg-slate-900/80 p-2.5 rounded-2xl border border-white/10 shrink-0">
          <div className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <BadgeIcon className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-slate-400 block uppercase">Nível Conquistado</span>
            <strong className={`text-xs font-bold ${badge.color}`}>{badge.name}</strong>
            <span className="text-[10.5px] text-slate-400 block">{completedCount} de 21 dias ({progressPercent}%)</span>
          </div>
        </div>
      </div>

      {/* Global Progress Track Bar */}
      <div className="w-full mb-5">
        <div className="h-2.5 w-full bg-slate-950 rounded-full overflow-hidden border border-white/10 p-0.5">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.5 }}
            className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-purple-500 to-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.5)]"
          />
        </div>
      </div>

      {/* Week Selector Tabs */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {weeksData.map((w) => (
          <button
            key={w.week}
            onClick={() => setActiveWeek(w.week)}
            className={`p-2.5 sm:p-3 rounded-xl border text-center transition-all cursor-pointer ${
              activeWeek === w.week
                ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border-emerald-500/40 text-emerald-300 shadow-sm'
                : 'bg-white/[0.02] border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            <span className="text-[9.5px] font-mono uppercase block font-bold">Semana {w.week}</span>
            <strong className="text-xs truncate block text-white">{w.title.split(':')[1] || w.title}</strong>
          </button>
        ))}
      </div>

      {/* Daily Checklist Grid for Selected Week */}
      <div className="space-y-2">
        {currentWeekData.days.map((item) => {
          const isDone = !!progress[item.day];

          return (
            <div
              key={item.day}
              onClick={() => toggleDay(item.day)}
              className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 select-none ${
                isDone
                  ? 'bg-emerald-950/25 border-emerald-500/40 shadow-[0_0_15px_-4px_rgba(16,185,129,0.2)]'
                  : 'bg-white/[0.02] border-white/10 hover:border-white/20'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  className="p-1 text-slate-400 shrink-0"
                >
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-500 hover:text-slate-300" />
                  )}
                </button>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                      Dia {item.day}
                    </span>
                    <strong className={`text-xs ${isDone ? 'line-through text-slate-400' : 'text-white'}`}>
                      {item.title}
                    </strong>
                  </div>
                  <p className={`text-[11px] leading-relaxed truncate sm:text-clip ${isDone ? 'text-slate-500' : 'text-slate-300'}`}>
                    {item.task}
                  </p>
                </div>
              </div>

              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full shrink-0 ${
                isDone ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/5 text-slate-400'
              }`}>
                {isDone ? 'Concluído ✓' : 'Pendente'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
