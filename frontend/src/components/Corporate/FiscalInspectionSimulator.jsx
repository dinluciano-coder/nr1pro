import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scale, ShieldCheck, ShieldAlert, AlertTriangle, CheckCircle2, ChevronRight, FileText, Info, DollarSign, Award, Download } from 'lucide-react';

export default function FiscalInspectionSimulator() {
  const [answers, setAnswers] = useState({
    c1: true,  // Canal CIPA+A
    c2: true,  // Mapeamento psicossocial no PGR
    c3: false, // Protocolo de desconexão fora do horário
    c4: false, // Treinamentos com certificado
    c5: true,  // Análise de rotatividade e afastamentos
    c6: false, // Capacitação de líderes
  });

  const checklistItems = [
    {
      id: 'c1',
      legalRef: 'Lei nº 14.457/22 & Portaria MTP nº 4.219',
      title: 'Canal Anônimo de Denúncias da CIPA+A',
      desc: 'A empresa disponibiliza canal sigiloso para registro de denúncias de assédio moral e sexual, com apuração formal e garantia de não retaliação.',
      fineValue: 14500,
      fineReason: 'Infração grave à Portaria MTP 4.219 (Multa por estabelecimento)'
    },
    {
      id: 'c2',
      legalRef: 'NR-1 Item 1.5.4.4.2 (GRO / PGR)',
      title: 'Inventário Psicossocial Atualizado no PGR',
      desc: 'Os fatores de risco cognitivo e sobrecarga estão formalmente documentados com matriz de probabilidade e severidade no PGR.',
      fineValue: 18200,
      fineReason: 'Ausência de identificação de perigos no GRO (Art. 1.5.3 NR-1)'
    },
    {
      id: 'c3',
      legalRef: 'CLT Art. 66/67 & Jurisprudência TST',
      title: 'Diretriz Formal de Desconexão Noturna',
      desc: 'Existe política clara que proíbe a exigência de respostas a mensagens e e-mails de trabalho fora do expediente sem sobreaviso formal.',
      fineValue: 12000,
      fineReason: 'Violação ao intervalo interjornada e risco de passivo de assédio'
    },
    {
      id: 'c4',
      legalRef: 'NR-1 Item 1.4.4 & Lei 14.457/22',
      title: 'Treinamento Obrigatório com Certificação',
      desc: 'A empresa realizou capacitação de 100% da equipe sobre prevenção de riscos psicossociais e assédio nos últimos 12 meses com registro formal.',
      fineValue: 9800,
      fineReason: 'Falta de comprovação de capacitação obrigatória em SST'
    },
    {
      id: 'c5',
      legalRef: 'NR-1 Item 1.5.5.1 (Acompanhamento do GRO)',
      title: 'Monitoramento de Rotatividade & Absenteísmo B91',
      desc: 'A gestão analisa periodicamente atestados médicos e turnover para implementar melhorias contínuas de ergonomia e clima.',
      fineValue: 7500,
      fineReason: 'Inobservância do ciclo de melhoria contínua do GRO'
    },
    {
      id: 'c6',
      legalRef: 'Portaria MTP 4.219 & NR-17',
      title: 'Capacitação Específica das Lideranças',
      desc: 'Gestores e coordenadores receberam instrução sobre comunicação não-violenta, gestão de prazos e distribuição equilibrada de metas.',
      fineValue: 11000,
      fineReason: 'Ausência de medidas de prevenção organizacional do trabalho'
    }
  ];

  const toggleCheck = (id) => {
    setAnswers(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const conformCount = Object.values(answers).filter(Boolean).length;
  const blindageScore = Math.round((conformCount / checklistItems.length) * 100);

  // Calculate potential fines for non-conforming items
  const nonConformingItems = checklistItems.filter(item => !answers[item.id]);
  const totalFineExposure = nonConformingItems.reduce((acc, curr) => acc + curr.fineValue, 0);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="w-full rounded-2xl bg-[#0c142c]/75 backdrop-blur-2xl border border-purple-500/25 p-4 sm:p-6 md:p-8 shadow-xl relative overflow-hidden">
      {/* Top light line */}
      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-purple-400 to-transparent pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6 border-b border-white/10 pb-3 sm:pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20 text-[9.5px] sm:text-[10px] font-mono uppercase font-bold mb-1 whitespace-nowrap">
            <Scale className="w-3 h-3 text-purple-400" />
            <span>Auditoria Preventiva & Compliance Trabalhista</span>
          </div>
          <h4 className="text-base sm:text-lg font-bold text-white font-display">
            Simulador de Fiscalização do Trabalho (Checkup MTE / CIPA+A)
          </h4>
          <p className="text-xs text-slate-300 text-pretty">
            Avalie o nível de blindagem da sua empresa contra autuações e notificações de fiscais do trabalho e do Ministério Público (MPT).
          </p>
        </div>

        {/* Big Blindage Badge */}
        <div className={`px-3.5 py-2 rounded-2xl border flex items-center gap-2 self-start sm:self-auto shrink-0 ${
          blindageScore >= 80 
            ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300' 
            : blindageScore >= 50 
            ? 'bg-amber-950/30 border-amber-500/40 text-amber-300' 
            : 'bg-rose-950/40 border-rose-500/50 text-rose-300'
        }`}>
          {blindageScore >= 80 ? (
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
          ) : (
            <ShieldAlert className="w-5 h-5 text-amber-400" />
          )}
          <div>
            <span className="text-[9.5px] font-mono uppercase block text-slate-400">Índice de Blindagem</span>
            <strong className="text-base sm:text-lg font-black font-display">{blindageScore}% Conforme</strong>
          </div>
        </div>
      </div>

      {/* Main Grid: 6 Questions Checklist + Fine Exposure Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        {/* Left: 6 Interactive Questions */}
        <div className="lg:col-span-8 space-y-2.5">
          {checklistItems.map((item, idx) => {
            const isChecked = !!answers[item.id];

            return (
              <div
                key={item.id}
                onClick={() => toggleCheck(item.id)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
                  isChecked
                    ? 'bg-emerald-950/20 border-emerald-500/40'
                    : 'bg-rose-950/20 border-rose-500/35 hover:border-rose-500/50'
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  {isChecked ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-rose-400" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-0.5">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                      {item.legalRef}
                    </span>
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.2 rounded-full ${
                      isChecked ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300'
                    }`}>
                      {isChecked ? 'Conforme ✓' : `Risco de Multa: ${formatCurrency(item.fineValue)}`}
                    </span>
                  </div>

                  <h5 className={`text-xs font-bold ${isChecked ? 'text-white' : 'text-rose-200'}`}>
                    {item.title}
                  </h5>

                  <p className="text-[11px] text-slate-300 leading-relaxed mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Fine Exposure Summary & Action Plan */}
        <div className="lg:col-span-4 flex">
          <div className="w-full rounded-2xl bg-gradient-to-b from-purple-950/40 via-slate-900/90 to-[#07131e] border border-purple-500/30 p-4 sm:p-5 flex flex-col justify-between shadow-lg text-center">
            <div>
              <span className="text-[10px] font-mono uppercase font-bold text-purple-300 tracking-wider block mb-1">
                Exposição a Multas Fiscais
              </span>

              <div className="my-2">
                <span className={`text-2xl sm:text-3xl font-black font-display block ${
                  totalFineExposure > 0 ? 'text-rose-400' : 'text-emerald-400'
                }`}>
                  {totalFineExposure > 0 ? formatCurrency(totalFineExposure) : 'R$ 0 (100% Protegido)'}
                </span>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  {totalFineExposure > 0 ? 'Em autuações potenciais por fiscalização' : 'Parabéns! Empresa 100% blindada'}
                </span>
              </div>

              {/* Action Plan Suggestions */}
              <div className="w-full text-left border-t border-white/10 pt-3 mt-3 space-y-2 text-[10.5px]">
                <strong className="text-white block">Ações Recomendadas para Blindagem:</strong>
                {nonConformingItems.length > 0 ? (
                  nonConformingItems.slice(0, 3).map((item, i) => (
                    <div key={i} className="p-2 rounded-lg bg-white/[0.02] border border-white/5 text-slate-300 flex items-start gap-1.5">
                      <span className="text-amber-400 font-bold">▶</span>
                      <span>{item.title}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-emerald-300 text-[11px] leading-relaxed">
                    ✓ Sua empresa cumpre todas as exigências principais da Portaria MTP 4.219 e NR-1. Mantenha os registros arquivados no PGR.
                  </p>
                )}
              </div>
            </div>

            <p className="text-[9.5px] text-slate-400 mt-3 pt-2 border-t border-white/5 text-pretty text-left">
              ⚖️ <em>Fundamento Legal:</em> Valores estimados com base na Tabela de Gradação de Multas da NR-28 e precedentes do Ministério Público do Trabalho (MPT).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
