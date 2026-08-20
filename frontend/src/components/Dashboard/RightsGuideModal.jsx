import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, BookOpen, ChevronDown, ChevronUp, Scale, AlertOctagon, HeartHandshake, Sparkles, HelpCircle } from 'lucide-react';

export default function RightsGuideModal({ isOpen, onClose }) {
  const [openFaq, setOpenFaq] = useState(0);

  if (!isOpen) return null;

  const rightsList = [
    {
      title: 'O que é o GRO e como a NR-1 protege minha saúde mental?',
      nr1Ref: 'NR-1 Item 1.5.3 e Portaria MTP 4.219',
      content: 'O Gerenciamento de Riscos Ocupacionais (GRO) torna OBRIGATÓRIO que todas as empresas mapeiem, avaliem e controlem fatores de risco psicossociais (sobrecarga cognitiva, ritmo excessivo, assédio, falta de autonomia e ambiguidade de papéis), da mesma forma que tratam riscos químicos, físicos ou de acidentes com máquinas.'
    },
    {
      title: 'O que a legislação estabelece sobre desconexão e horas extras crônicas?',
      nr1Ref: 'CLT Art. 66/67 & Precedentes TST / NR-1',
      content: 'O colaborador tem o direito legal ao descanso psicofisiológico ininterrupto (mínimo de 11h entre jornadas e descanso semanal de 24h). A exigência contínua de respostas fora do expediente, sem regime de sobreaviso formalmente remunerado e estruturado, pode configurar assédio moral organizacional e violação ergonômica da NR-1.'
    },
    {
      title: 'Como funciona o Canal de Denúncias e proteção contra assédio (Portaria 4.219)?',
      nr1Ref: 'Lei 14.457/22 & Portaria MTP 4.219',
      content: 'A CIPA passou a se chamar CIPA+A (Comissão Interna de Prevenção de Acidentes e Assédio). As empresas são obrigadas por lei a manter canal anônimo de denúncias para apuração de assédio moral e sexual, com garantia formal de não retaliação e sigilo estrito aos denunciantes.'
    },
    {
      title: 'Como posso solicitar adequação de volume de trabalho sem medo de retaliação?',
      nr1Ref: 'NR-1 Item 1.4.1 (Direito de Recusa e Diálogo Técnico)',
      content: 'A NR-1 garante que o trabalhador informe à liderança e ao SESMT sobre situações que considere representar risco grave à sua integridade. A melhor estratégia é registrar por escrito (e-mail institucional), de forma técnica e propositiva, o volume de demandas e solicitar reunião de alinhamento com base na capacidade operacional.'
    },
    {
      title: 'Qual a diferença entre Burnout e estresse comum na legislação?',
      nr1Ref: 'CID-11 QD85 (Síndrome de Burnout)',
      content: 'Desde janeiro de 2022, o Burnout é classificado pela OMS como Doença Ocupacional (CID-11 QD85) decorrente de estresse crônico de trabalho não administrado com sucesso. Quando diagnosticado por médico ou psicólogo, confere direitos previdenciários e estabilidade provisória caso haja afastamento pelo INSS (B91).'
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
          className="relative w-full max-w-3xl rounded-2xl sm:rounded-3xl bg-[#091026] border border-emerald-500/30 p-4 sm:p-6 md:p-8 shadow-[0_0_50px_rgba(16,185,129,0.25)] max-h-[92vh] overflow-y-auto"
        >
          {/* Top glow line */}
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />

          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-4 sm:mb-6 border-b border-white/10 pb-3 sm:pb-4">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 shrink-0">
                <Scale className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1 px-2 py-0.2 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[9.5px] sm:text-[10px] font-mono uppercase font-bold mb-0.5 sm:mb-1">
                  <ShieldCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  Compliance Trabalhista & NR-1
                </div>
                <h3 className="text-base sm:text-xl md:text-2xl font-bold font-display text-white">
                  Guia Rápido de Direitos e Proteções da NR-1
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

          <p className="text-xs text-slate-300 mb-4 sm:mb-6 leading-relaxed text-pretty">
            Conhecer as diretrizes formais da legislação trabalhista e do Gerenciamento de Riscos Ocupacionais é o primeiro passo para estabelecer limites saudáveis e dialogar com segurança.
          </p>

          {/* Accordion FAQ List */}
          <div className="space-y-2.5 sm:space-y-3">
            {rightsList.map((item, idx) => {
              const isOpen = openFaq === idx;

              return (
                <div
                  key={idx}
                  className="rounded-xl sm:rounded-2xl bg-white/[0.02] border border-white/10 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-3 sm:p-4 text-left flex items-center justify-between gap-2.5 hover:bg-white/[0.02] transition-colors cursor-pointer"
                  >
                    <div>
                      <span className="text-[9.5px] sm:text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider block mb-0.5 sm:mb-1">
                        {item.nr1Ref}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-white">
                        {item.title}
                      </h4>
                    </div>

                    <div className="p-1 rounded-lg bg-white/5 text-slate-400 shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="border-t border-white/10 px-3.5 sm:px-4 py-3 bg-slate-900/60 text-xs text-slate-300 leading-relaxed text-pretty"
                      >
                        {item.content}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Footer Action */}
          <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-white/10 flex justify-end">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-xs font-bold transition-all shadow-sm cursor-pointer text-center"
            >
              Compreendi Meus Direitos
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
