import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, GraduationCap, Award, CheckCircle2, ChevronRight, BookOpen, Sparkles, Printer, User, Building } from 'lucide-react';

export default function NR1AcademyModal({ isOpen, onClose, onGenerateCertificate }) {
  const [activeModule, setActiveModule] = useState(1); // 1, 2, 3
  const [quizAnswers, setQuizAnswers] = useState({});
  const [completedModules, setCompletedModules] = useState({});
  const [studentName, setStudentName] = useState('');
  const [companyName, setCompanyName] = useState('Nossa Empresa');
  const [isCertificateReady, setIsCertificateReady] = useState(false);

  if (!isOpen) return null;

  const modules = [
    {
      id: 1,
      tag: 'Módulo 01 (Lei 14.457/22)',
      title: 'Prevenção ao Assédio Moral e Sexual (CIPA+A)',
      duration: '2 min de leitura',
      lessons: [
        '• Assédio Moral Organizacional: Exigir metas inatingíveis sob ameaça, desqualificar o colaborador em público ou isolá-lo de tarefas configura assédio moral e infração grave da NR-1.',
        '• A CIPA agora é CIPA+A: Por força da Lei nº 14.457/22, a comissão interna é obrigada a incluir o combate ao assédio em suas ações permanentes.',
        '• Canal de Denúncias Seguro: Todo colaborador tem o direito de registrar denúncias de forma 100% anônima, com garantia de sigilo e não retaliação.'
      ],
      question: 'O que o colaborador deve fazer caso presencie ou sofra situação de assédio no trabalho?',
      options: [
        { text: 'A) Ficar em silêncio por receio de prejudicar a equipe.', isCorrect: false },
        { text: 'B) Utilizar o canal anônimo de denúncias da empresa ou procurar a CIPA+A com relato factual.', isCorrect: true },
        { text: 'C) Discutir agressivamente nas redes sociais pessoais.', isCorrect: false }
      ]
    },
    {
      id: 2,
      tag: 'Módulo 02 (CLT / NR-1)',
      title: 'Higiene de Desconexão & Saúde Mental',
      duration: '2 min de leitura',
      lessons: [
        '• Direito ao Descanso (Art. 66 CLT): O corpo e o cérebro necessitam de no mínimo 11 horas de repouso contínuo entre jornadas diárias para recuperação neurológica.',
        '• Mensagens Fora do Expediente: Responder chats de trabalho à noite ou fins de semana sem escala formal de sobreaviso gera estresse crônico e fadiga biológica.',
        '• Micropausas Cognitivas: Fazer pausas de 5 minutos longe da tela a cada 90 minutos de foco aumenta a produtividade e reduz o risco de cefaleias e esgotamento.'
      ],
      question: 'Por que a desconexão noturna é obrigatória e essencial para a saúde?',
      options: [
        { text: 'A) Porque o cérebro precisa de repouso contínuo sem alertas para restaurar o sistema nervoso.', isCorrect: true },
        { text: 'B) Apenas para economizar energia da bateria do celular corporativo.', isCorrect: false },
        { text: 'C) Não é essencial, trabalhar de madrugada melhora a saúde.', isCorrect: false }
      ]
    },
    {
      id: 3,
      tag: 'Módulo 03 (CNV / GRO)',
      title: 'Comunicação Não-Violenta & Gestão de Prazos',
      duration: '2 min de leitura',
      lessons: [
        '• Foco nos Fatos vs. Julgamentos: Em conversas sobre prazos, apresente a lista factual das tarefas concorrentes em vez de expressar apenas cansaço abstrato.',
        '• Priorização Compartilhada: É responsabilidade conjunta da liderança e do liderado definir qual entrega é prioridade número 1 quando há acúmulo de demandas.',
        '• Escuta Ativa e Segurança Psicológica: Ambientes onde as pessoas podem admitir dúvidas e erros sem medo de punição possuem 40% menos retrabalho.'
      ],
      question: 'Qual a forma mais eficaz de alinhar prazos acumulados com a liderança?',
      options: [
        { text: 'A) Não entregar nada e esperar o líder cobrar.', isCorrect: false },
        { text: 'B) Apresentar a lista das demandas e propor conjuntamente qual deve ser priorizada hoje.', isCorrect: true },
        { text: 'C) Fazer horas extras todos os dias em silêncio.', isCorrect: false }
      ]
    }
  ];

  const currentMod = modules[activeModule - 1];

  const handleSelectOption = (modId, isCorrect) => {
    setQuizAnswers(prev => ({ ...prev, [modId]: isCorrect }));
    if (isCorrect) {
      setCompletedModules(prev => ({ ...prev, [modId]: true }));
    }
  };

  const allCompleted = completedModules[1] && completedModules[2] && completedModules[3];

  const handleEmitCertificate = () => {
    if (!studentName.trim()) {
      alert('Por favor, digite seu nome completo para emissão do certificado.');
      return;
    }

    const certData = {
      userName: studentName,
      companyName: companyName || 'Organização Integrada',
      moduleTitle: 'Capacitação Completa em Riscos Psicossociais, Prevenção ao Assédio & NR-1',
      workloadHours: '2 horas',
      verificationHash: `CERT-NR1-${Math.floor(100000 + Math.random() * 900000)}`
    };

    if (onGenerateCertificate) {
      onGenerateCertificate(certData);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-3xl rounded-3xl bg-[#091129] border border-cyan-500/30 p-5 sm:p-7 shadow-[0_0_60px_rgba(6,182,212,0.25)] flex flex-col max-h-[90vh] overflow-y-auto"
        >
          {/* Top cyan glow line */}
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-4 sm:mb-6 border-b border-white/10 pb-3 sm:pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
                <GraduationCap className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-[9.5px] font-mono uppercase font-bold mb-1">
                  <Sparkles className="w-3 h-3" />
                  Treinamento Obrigatório NR-1 (Item 1.4.4)
                </div>
                <h3 className="text-base sm:text-xl font-bold font-display text-white">
                  Academia de Microlearning NR1pro
                </h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 3 Module Tabs */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            {modules.map((m) => {
              const isDone = !!completedModules[m.id];
              const isActive = activeModule === m.id;

              return (
                <button
                  key={m.id}
                  onClick={() => setActiveModule(m.id)}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300 shadow-sm'
                      : isDone
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-slate-300'
                      : 'bg-white/[0.02] border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono mb-0.5">
                    <span>Módulo 0{m.id}</span>
                    {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                  </div>
                  <strong className="text-xs truncate block text-white">{m.title.split('&')[0]}</strong>
                </button>
              );
            })}
          </div>

          {/* Active Module Lesson Content */}
          <div className="space-y-4 flex-1">
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-cyan-300 uppercase font-mono">
                  {currentMod.tag} • {currentMod.title}
                </span>
                <span className="text-[10px] font-mono text-slate-400">{currentMod.duration}</span>
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                {currentMod.lessons.map((lesson, i) => (
                  <p key={i}>{lesson}</p>
                ))}
              </div>
            </div>

            {/* Quick Check Question */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 space-y-2.5">
              <span className="text-[10.5px] font-mono font-bold text-purple-300 uppercase block">
                🧠 Pergunta Rápida de Fixação:
              </span>
              <p className="text-xs sm:text-sm font-bold text-white">
                {currentMod.question}
              </p>

              <div className="space-y-1.5 pt-1">
                {currentMod.options.map((opt, optIdx) => {
                  const hasAnswered = quizAnswers[currentMod.id] !== undefined;
                  const isSelected = quizAnswers[currentMod.id] === opt.isCorrect;

                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleSelectOption(currentMod.id, opt.isCorrect)}
                      className={`w-full p-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                        hasAnswered && opt.isCorrect
                          ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300 font-bold'
                          : 'bg-white/[0.02] border-white/10 text-slate-300 hover:border-cyan-500/30'
                      }`}
                    >
                      {opt.text}
                    </button>
                  );
                })}
              </div>

              {quizAnswers[currentMod.id] === true && (
                <div className="text-[11px] text-emerald-400 font-bold flex items-center gap-1.5 pt-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Resposta Correta! Módulo 0{currentMod.id} concluído com sucesso.</span>
                </div>
              )}
            </div>

            {/* Certificate Emission Section (Unlocked when all 3 modules done) */}
            {allCompleted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-purple-950/40 to-slate-900 border border-cyan-500/40 space-y-3"
              >
                <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm">
                  <Award className="w-5 h-5 text-cyan-400" />
                  <span>Parabéns! Todos os 3 Módulos Foram Concluídos!</span>
                </div>
                <p className="text-xs text-slate-300">
                  Preencha seu nome abaixo para gerar seu <strong>Certificado Oficial de Treinamento NR-1 em PDF</strong>.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[10.5px] uppercase font-bold text-slate-300 mb-1">
                      Seu Nome Completo:
                    </label>
                    <input
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Ex: Luciano Diniz"
                      className="w-full px-3 py-2 rounded-xl bg-slate-950/90 border border-white/20 text-white text-xs focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10.5px] uppercase font-bold text-slate-300 mb-1">
                      Nome da Empresa:
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Ex: Nome da sua Empresa"
                      className="w-full px-3 py-2 rounded-xl bg-slate-950/90 border border-white/20 text-white text-xs focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  onClick={handleEmitCertificate}
                  disabled={!studentName.trim()}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-xs sm:text-sm font-bold transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Printer className="w-4 h-4" />
                  <span>Emitir Certificado Oficial de Capacitação NR-1 (PDF)</span>
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
