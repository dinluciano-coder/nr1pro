import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageSquare, Copy, Check, Sparkles, ShieldCheck, ArrowRight, BookOpen, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function LeadershipDialogueModal({ isOpen, onClose, userScores, diagnosis, metadata }) {
  const [copiedKey, setCopiedKey] = useState(null);
  const [activeTab, setActiveTab] = useState('script'); // 'script' | 'invite' | 'doAndDont'

  if (!isOpen) return null;

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  // Tailored scripts based on diagnostic severity & weakest pillar
  const isCriticalDemand = userScores.pilarA_pct >= 65;

  const emailInviteScript = `Olá [Nome do Gestor/Líder], tudo bem?

Gostaria de agendar uma conversa breve de 20 a 30 minutos esta semana para alinharmos as prioridades das minhas tarefas atuais.

Mapeei as demandas em andamento e identifiquei alguns pontos de acúmulo de prazos. Gostaria de ver com você o que devemos priorizar para mantermos a qualidade do trabalho e o bom ritmo das entregas.

Qual o melhor dia e horário na sua agenda?

Obrigado(a),
${metadata?.experience || 'Colaborador'}`;

  const inPersonScript = `1. ABERTURA TRANQUILA:
"Obrigado por reservar esse tempo para conversar. O objetivo desta conversa é alinharmos as prioridades para eu conseguir entregar com a melhor qualidade possível e organizar o volume de trabalho."

2. APRESENTAÇÃO DOS FATOS (Foco nas tarefas, sem confronto):
${isCriticalDemand 
  ? '"Atualmente, estou com várias demandas urgentes acontecendo ao mesmo tempo. Isso tem gerado muitas interrupções ao longo do dia e a necessidade de continuar trabalhando fora do horário, o que a longo prazo gera cansaço excessivo e risco de erros."'
  : '"Percebo que alguns processos atuais poderiam ser mais ágeis se eu tivesse um pouco mais de autonomia para decidir a melhor ordem de execução das tarefas no dia a dia."'}

3. PROPOSTA CONSTRUTIVA DE ACORDO (Baseada nas boas práticas de trabalho):
"Para garantirmos o foco no que realmente importa para a equipe, sugiro definirmos juntos:
• O que é prioridade número 1 e 2 para esta semana: [Nome das tarefas principais]
• O que podemos estender o prazo ou deixar para depois: [Outras tarefas]
• Combinarmos um limite para não recebermos demandas urgentes após o encerramento da jornada de trabalho."

4. PERGUNTA DE FECHAMENTO:
"O que você acha dessa organização? Acredita que esse plano ajuda a mantermos as metas em dia?"`;

  const doAndDonts = [
    {
      do: 'Focar na lista de tarefas, nos prazos e na qualidade da entrega.',
      dont: 'Dizer apenas "estou estressado" sem mostrar o que está causando o acúmulo de trabalho.',
      tag: 'Fatos vs. Desabafo'
    },
    {
      do: 'Propor uma solução prática (ex: "Posso focar na entrega A hoje e na B amanhã?").',
      dont: 'Apenas reclamar da quantidade de trabalho sem sugerir uma ordem de prioridade.',
      tag: 'Propor Soluções'
    },
    {
      do: 'Citar que um ritmo equilibrado ajuda a empresa a ter menos erros e retrabalho.',
      dont: 'Ameaçar com leis ou agir de forma agressiva durante a conversa.',
      tag: 'Diálogo Amigável'
    },
    {
      do: 'Combinar uma data para reavaliar (ex: "Podemos testar essa divisão por duas semanas?").',
      dont: 'Encerrar a reunião sem um acordo claro do que ficou decidido.',
      tag: 'Acordo Claro'
    }
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-3xl rounded-2xl sm:rounded-3xl bg-[#091026] border border-cyan-500/30 p-4 sm:p-6 md:p-8 shadow-[0_0_50px_rgba(6,182,212,0.3)] max-h-[92vh] overflow-y-auto"
        >
          {/* Top glow line */}
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-4 sm:mb-6 border-b border-white/10 pb-3 sm:pb-4">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 shrink-0">
                <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1 px-2 py-0.2 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-[9.5px] sm:text-[10px] font-mono uppercase font-bold mb-0.5 sm:mb-1">
                  <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  Comunicação Clara & Diálogo
                </div>
                <h3 className="text-base sm:text-xl md:text-2xl font-bold font-display text-white">
                  Roteiro de Conversa com a Liderança
                </h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white transition-all cursor-pointer shrink-0"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-1.5 sm:gap-2 mb-4 sm:mb-6 bg-slate-900/80 p-1 sm:p-1.5 rounded-xl border border-white/10 overflow-x-auto">
            <button
              onClick={() => setActiveTab('script')}
              className={`flex-1 min-w-[120px] py-1.5 sm:py-2 px-2.5 sm:px-3 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer whitespace-nowrap text-center ${
                activeTab === 'script'
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              📝 Na Reunião
            </button>
            <button
              onClick={() => setActiveTab('invite')}
              className={`flex-1 min-w-[120px] py-1.5 sm:py-2 px-2.5 sm:px-3 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer whitespace-nowrap text-center ${
                activeTab === 'invite'
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ✉️ Marcar Conversa
            </button>
            <button
              onClick={() => setActiveTab('doAndDont')}
              className={`flex-1 min-w-[120px] py-1.5 sm:py-2 px-2.5 sm:px-3 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer whitespace-nowrap text-center ${
                activeTab === 'doAndDont'
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ⚖️ O que Falar vs Evitar
            </button>
          </div>

          {/* TAB 1: ROTEIRO PRESENCIAL */}
          {activeTab === 'script' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3 sm:space-y-4"
            >
              <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/10 relative">
                <div className="flex items-center justify-between mb-2.5 gap-2">
                  <span className="text-[11px] sm:text-xs font-bold text-cyan-300 uppercase tracking-wider font-mono">
                    Roteiro Sugerido Passo a Passo
                  </span>
                  <button
                    onClick={() => handleCopy(inPersonScript, 'inPerson')}
                    className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[11px] sm:text-xs font-bold transition-all cursor-pointer whitespace-nowrap"
                  >
                    {copiedKey === 'inPerson' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'inPerson' ? 'Copiado!' : 'Copiar'}</span>
                  </button>
                </div>
                <pre className="text-xs text-slate-300 font-sans whitespace-pre-wrap leading-relaxed">
                  {inPersonScript}
                </pre>
              </div>

              <div className="p-3 sm:p-3.5 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-xs text-cyan-200 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Por que essa conversa é importante?</strong> A NR-1 recomenda o alinhamento de expectativas entre colaboradores e liderança para manter um ritmo saudável e produtivo.
                </span>
              </div>
            </motion.div>
          )}

          {/* TAB 2: CONVITE DE AGENDA */}
          {activeTab === 'invite' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3 sm:space-y-4"
            >
              <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/10 relative">
                <div className="flex items-center justify-between mb-2.5 gap-2">
                  <span className="text-[11px] sm:text-xs font-bold text-purple-300 uppercase tracking-wider font-mono">
                    Mensagem de Convite para o Gestor
                  </span>
                  <button
                    onClick={() => handleCopy(emailInviteScript, 'invite')}
                    className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[11px] sm:text-xs font-bold transition-all cursor-pointer whitespace-nowrap"
                  >
                    {copiedKey === 'invite' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'invite' ? 'Copiado!' : 'Copiar'}</span>
                  </button>
                </div>
                <pre className="text-xs text-slate-300 font-sans whitespace-pre-wrap leading-relaxed">
                  {emailInviteScript}
                </pre>
              </div>

              <p className="text-[10.5px] sm:text-[11px] text-slate-400">
                💡 <em>Dica:</em> Copie esse texto e envie pelo WhatsApp corporativo, Teams, Slack ou e-mail.
              </p>
            </motion.div>
          )}

          {/* TAB 3: O QUE FAZER VS EVITAR */}
          {activeTab === 'doAndDont' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3"
            >
              {doAndDonts.map((item, idx) => (
                <div key={idx} className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/[0.02] border border-white/10 space-y-1.5">
                  <span className="text-[9.5px] font-bold uppercase font-mono px-2 py-0.5 rounded-full bg-white/5 text-slate-300 border border-white/10">
                    {item.tag}
                  </span>

                  <div className="flex items-start gap-2 text-xs text-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>O que é bom:</strong> {item.do}</span>
                  </div>

                  <div className="flex items-start gap-2 text-xs text-rose-300">
                    <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                    <span><strong>O que evitar:</strong> {item.dont}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* Footer Action */}
          <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-white/10 flex justify-end">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold transition-all cursor-pointer text-center"
            >
              Fechar Roteiro
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
