import React from 'react';
import { IDEAL_GRO_TARGETS, AGE_GROUPS } from '../../data/questions';

export default function PrintReportView({ userScores, diagnosis, metadata, recommendations = [] }) {
  const currentDate = new Date().toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  const currentTime = new Date().toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const ageInfo = AGE_GROUPS.find(a => a.value === metadata.ageGroup) || AGE_GROUPS[1];

  const pillarsTable = [
    {
      name: 'Pilar A: Demandas e Carga Mental (4Q)',
      userVal: `${userScores.pilarA_pct}%`,
      benchmarkVal: '58%',
      idealVal: '≤ 30%',
      polarity: 'Menor é melhor',
      status: userScores.pilarA_pct <= 35 ? 'Adequado' : userScores.pilarA_pct >= 65 ? 'Crítico (Alto Risco)' : 'Atenção',
      statusColor: userScores.pilarA_pct <= 35 ? '#166534' : userScores.pilarA_pct >= 65 ? '#991b1b' : '#854d0e',
    },
    {
      name: 'Pilar B: Autonomia e Recursos (4Q)',
      userVal: `${userScores.pilarB_pct}%`,
      benchmarkVal: '56%',
      idealVal: '≥ 85%',
      polarity: 'Maior é melhor',
      status: userScores.pilarB_pct >= 75 ? 'Excelente' : userScores.pilarB_pct <= 45 ? 'Crítico (Restrição)' : 'Atenção',
      statusColor: userScores.pilarB_pct >= 75 ? '#166534' : userScores.pilarB_pct <= 45 ? '#991b1b' : '#854d0e',
    },
    {
      name: 'Pilar C: Suporte e Segurança (4Q)',
      userVal: `${userScores.pilarC_pct}%`,
      benchmarkVal: '64%',
      idealVal: '≥ 90%',
      polarity: 'Maior é melhor',
      status: userScores.pilarC_pct >= 80 ? 'Excelente' : userScores.pilarC_pct <= 45 ? 'Crítico (Isolamento)' : 'Atenção',
      statusColor: userScores.pilarC_pct >= 80 ? '#166534' : userScores.pilarC_pct <= 45 ? '#991b1b' : '#854d0e',
    },
    {
      name: 'Pilar D: Propósito & Vida (4Q)',
      userVal: `${userScores.pilarD_pct}%`,
      benchmarkVal: '59%',
      idealVal: '≥ 88%',
      polarity: 'Maior é melhor',
      status: userScores.pilarD_pct >= 75 ? 'Excelente' : userScores.pilarD_pct <= 45 ? 'Crítico (Desânimo)' : 'Atenção',
      statusColor: userScores.pilarD_pct >= 75 ? '#166534' : userScores.pilarD_pct <= 45 ? '#991b1b' : '#854d0e',
    },
  ];

  // GRO Risk classification
  let riskLevel = {
    code: 'Nível 5 (Intolerável / Crítico)',
    timeline: 'Imediato (48h a 7 dias)',
    severity: 'Severa (Risco Iminente de Burnout)',
    color: '#991b1b',
    bg: '#fef2f2',
    border: '#f87171',
    pgrAction: 'Intervenção imediata com corte de sobrecargas e suporte no inventário de riscos.'
  };

  if (userScores.synchronyIndex >= 80) {
    riskLevel = {
      code: 'Nível 1 (Trivial / Baixo)',
      timeline: 'Monitoramento Anual',
      severity: 'Leve (Carga controlada)',
      color: '#166534',
      bg: '#f0fdf4',
      border: '#86efac',
      pgrAction: 'Manter práticas preventivas de gestão humanizada e registrar no PGR como excelência.'
    };
  } else if (userScores.synchronyIndex >= 65) {
    riskLevel = {
      code: 'Nível 2 (Tolerável / Aceitável)',
      timeline: 'Revisão Trimestral',
      severity: 'Moderada (Sem lesão à saúde)',
      color: '#0e7490',
      bg: '#ecfeff',
      border: '#67e8f9',
      pgrAction: 'Acompanhar rotatividade e clima no plano anual de melhorias do GRO.'
    };
  } else if (userScores.synchronyIndex >= 45) {
    riskLevel = {
      code: 'Nível 3 (Moderado / Atenção)',
      timeline: 'Em até 30 dias',
      severity: 'Significativa (Fadiga cumulativa)',
      color: '#854d0e',
      bg: '#fefce8',
      border: '#fde047',
      pgrAction: 'Elaborar plano preventivo junto à gestão para organizar prioridades e pausas.'
    };
  }

  return (
    <div className="print-only text-slate-900 bg-white font-sans text-[8.5pt] leading-tight p-0 m-0">
      
      {/* ====================================================================
          PÁGINA 1: CABEÇALHO, DIAGNÓSTICO, TABELA DE PILARES & ENQUADRAMENTO GRO
          ==================================================================== */}
      <div className="print-page-1 p-0 m-0">
        <div>
          {/* Header Superior Oficial */}
          <div className="border-b-2 border-slate-900 pb-1.5 mb-2 flex items-start justify-between">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[12pt] font-black tracking-tight text-slate-900 uppercase font-mono">
                  NR1<span className="text-cyan-700">pro</span> by Luciano
                </span>
                <span className="text-[7.5pt] bg-slate-100 text-slate-700 font-bold px-1.5 py-0.2 rounded border border-slate-300 uppercase">
                  Laudo Individual Confidencial
                </span>
              </div>
              <h1 className="text-[11pt] font-extrabold text-slate-900 mt-0.5 leading-snug">
                Avaliação de Riscos Psicossociais & Gerenciamento de Riscos (GRO)
              </h1>
              <p className="text-[8pt] text-slate-600">
                Em estrita conformidade com a NR-1 / Portaria MTP nº 4.219 / CLT
              </p>
            </div>

            <div className="text-right text-[8pt] text-slate-600">
              <p><strong>Emissão:</strong> {currentDate} às {currentTime}</p>
              <p><strong>Protocolo:</strong> NR1-{Math.floor(100000 + Math.random() * 900000)}</p>
              <p><strong>Privacidade:</strong> 100% LGPD / Anônimo</p>
            </div>
          </div>

          {/* Dados do Colaborador (Metadados) */}
          <div className="bg-slate-50 border border-slate-200 rounded p-1.5 mb-2 grid grid-cols-3 gap-2 text-[8.5pt]">
            <div>
              <span className="text-slate-500 block text-[7.5pt] uppercase font-bold">Setor:</span>
              <strong className="text-slate-900 truncate block">{metadata.sector || 'Geral'}</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[7.5pt] uppercase font-bold">Cargo / Função:</span>
              <strong className="text-slate-900 truncate block">{metadata.experience || 'Profissional'}</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[7.5pt] uppercase font-bold">Faixa Etária:</span>
              <strong className="text-slate-900 truncate block">{ageInfo.label} ({ageInfo.phase})</strong>
            </div>
          </div>

          {/* Quadro 1: Diagnóstico Sintético & Índice de Sincronia */}
          <div 
            className="rounded border p-2 mb-2"
            style={{ 
              backgroundColor: riskLevel.bg, 
              borderColor: riskLevel.border 
            }}
          >
            <div className="flex items-center justify-between border-b border-black/10 pb-1 mb-1">
              <span className="text-[8.5pt] uppercase font-mono font-extrabold tracking-wider" style={{ color: riskLevel.color }}>
                {diagnosis.quadrant || 'Diagnóstico Geral'}
              </span>
              <span className="text-[8pt] font-bold px-1.5 py-0.2 rounded bg-white border border-slate-300 text-slate-900">
                Sincronia: <strong className="text-[10pt] font-black" style={{ color: riskLevel.color }}>{userScores.synchronyIndex}%</strong>
              </span>
            </div>
            <h2 className="text-[9pt] font-bold text-slate-900 mb-0.5">
              {diagnosis.title}
            </h2>
            <p className="text-[8pt] text-slate-700 leading-snug">
              {diagnosis.summary}
            </p>
          </div>

          {/* Quadro 2: Matriz Comparativa dos 4 Pilares da NR-1 */}
          <div className="mb-2">
            <h3 className="text-[9pt] font-bold text-slate-900 uppercase tracking-wider mb-1 flex items-center justify-between border-b border-slate-300 pb-0.5">
              <span>1. Mapeamento dos 4 Pilares da NR-1 (16 Questões)</span>
              <span className="text-[7.5pt] font-normal text-slate-500 normal-case">Escala 0 a 100%</span>
            </h3>

            <table className="w-full text-left border-collapse border border-slate-300 text-[8pt]">
              <thead>
                <tr className="bg-slate-100 text-slate-800 border-b border-slate-300 text-[7.5pt] uppercase font-bold">
                  <th className="p-1 border-r border-slate-300">Dimensão Psicossocial</th>
                  <th className="p-1 text-center border-r border-slate-300">Seu Score</th>
                  <th className="p-1 text-center border-r border-slate-300">Média Geral</th>
                  <th className="p-1 text-center border-r border-slate-300">Meta NR-1</th>
                  <th className="p-1 text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {pillarsTable.map((p, idx) => (
                  <tr key={idx} className="border-b border-slate-200">
                    <td className="p-1 border-r border-slate-300">
                      <strong className="text-slate-900 block leading-tight">{p.name}</strong>
                      <span className="text-[7pt] text-slate-500">{p.polarity}</span>
                    </td>
                    <td className="p-1 text-center font-mono font-bold border-r border-slate-300 text-slate-900">
                      {p.userVal}
                    </td>
                    <td className="p-1 text-center font-mono text-slate-600 border-r border-slate-300">
                      {p.benchmarkVal}
                    </td>
                    <td className="p-1 text-center font-mono text-cyan-800 font-bold border-r border-slate-300">
                      {p.idealVal}
                    </td>
                    <td className="p-1 text-center font-bold text-[7.5pt]" style={{ color: p.statusColor }}>
                      {p.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Quadro 3: Enquadramento Técnico GRO / PGR (NR-1 Item 1.5.4.4.2) */}
          <div className="bg-slate-50 border border-slate-300 rounded p-2 mb-1">
            <h3 className="text-[9pt] font-bold text-slate-900 uppercase tracking-wider mb-1 border-b border-slate-200 pb-0.5">
              2. Classificação Oficial de Risco no PGR (Item 1.5.4.4.2)
            </h3>
            <div className="grid grid-cols-4 gap-1.5 text-[8pt] mb-1">
              <div className="bg-white p-1 rounded border border-slate-200">
                <span className="text-slate-500 block text-[7pt] uppercase font-bold">Graduação:</span>
                <strong className="text-slate-900 truncate block">{riskLevel.code}</strong>
              </div>
              <div className="bg-white p-1 rounded border border-slate-200">
                <span className="text-slate-500 block text-[7pt] uppercase font-bold">Probabilidade:</span>
                <strong className="text-slate-900 truncate block">{riskLevel.severity.split(' ')[0]}</strong>
              </div>
              <div className="bg-white p-1 rounded border border-slate-200">
                <span className="text-slate-500 block text-[7pt] uppercase font-bold">Severidade:</span>
                <strong className="text-slate-900 truncate block">{riskLevel.severity.split(' ')[0]}</strong>
              </div>
              <div className="bg-white p-1 rounded border border-slate-200">
                <span className="text-slate-500 block text-[7pt] uppercase font-bold">Prazo Ação:</span>
                <strong style={{ color: riskLevel.color }} className="truncate block">{riskLevel.timeline}</strong>
              </div>
            </div>
            <p className="text-[8pt] text-slate-700 leading-snug">
              <strong>Diretriz do PGR:</strong> {riskLevel.pgrAction}
            </p>
          </div>
        </div>

        {/* Rodapé Página 1 */}
        <div className="border-t border-slate-300 pt-1 flex justify-between text-[7.5pt] text-slate-500">
          <span>NR1pro by Luciano • Autoavaliação de Riscos Psicossociais (GRO)</span>
          <span className="font-bold">Página 1 de 2</span>
        </div>
      </div>

      {/* ====================================================================
          PÁGINA 2: PLANO DE AÇÃO, DIÁLOGO COM A LIDERANÇA & DECLARAÇÃO LEGAL
          ==================================================================== */}
      <div className="print-page-2 p-0 m-0">
        <div>
          {/* Header Superior Página 2 */}
          <div className="border-b border-slate-900 pb-1 mb-2 flex items-center justify-between">
            <span className="text-[9pt] font-bold text-slate-900 uppercase font-mono">
              NR1pro by Luciano • Laudo Técnico Individual (Continuação)
            </span>
            <span className="text-[7.5pt] text-slate-500">
              Protocolo: {metadata.sector || 'Geral'} • {currentDate}
            </span>
          </div>

          {/* Quadro 4: Plano de Ação Personalizado (3 Recomendações) */}
          <div className="mb-2">
            <h3 className="text-[9pt] font-bold text-slate-900 uppercase tracking-wider mb-1 border-b border-slate-300 pb-0.5">
              3. Plano de Ação Personalizado (Recomendações Práticas)
            </h3>

            <div className="space-y-1.5">
              {recommendations.map((rec, idx) => (
                <div key={idx} className="border border-slate-300 rounded p-1.5 bg-slate-50">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-0.5 mb-0.5">
                    <span className="font-bold text-[8.5pt] text-slate-900">
                      {idx + 1}. [{rec.tag || 'Ação'}] {rec.title}
                    </span>
                    <span className="text-[7pt] font-mono font-bold px-1 py-0.2 rounded bg-white border border-slate-200 text-slate-700">
                      Prazo: {rec.timeline || 'Semana 1'}
                    </span>
                  </div>
                  <p className="text-[8pt] text-slate-700 leading-snug mb-0.5">
                    {rec.text}
                  </p>
                  <span className="text-[7pt] text-slate-500 font-mono">
                    Referência: {rec.category || 'NR-1 GRO'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quadro 5: Diretrizes de Diálogo com a Gestão */}
          <div className="border border-slate-300 rounded p-2 mb-2 bg-white">
            <h3 className="text-[9pt] font-bold text-slate-900 uppercase tracking-wider mb-1 border-b border-slate-200 pb-0.5">
              4. Diretrizes para Alinhamento com a Liderança (Pactuação de Limites)
            </h3>
            <div className="grid grid-cols-2 gap-2 text-[8pt] leading-snug">
              <div className="p-1.5 bg-slate-50 rounded border border-slate-200">
                <strong className="text-slate-900 block mb-0.5">Volume de Demandas:</strong>
                <p className="text-slate-700">
                  Apresente a lista factual das tarefas e solicite a ordem de prioridades, focando na qualidade e sustentabilidade do trabalho.
                </p>
              </div>
              <div className="p-1.5 bg-slate-50 rounded border border-slate-200">
                <strong className="text-slate-900 block mb-0.5">Higiene de Desconexão:</strong>
                <p className="text-slate-700">
                  Pactue o desligamento de canais corporativos fora da jornada. O repouso neurológico é indispensável para evitar fadiga cognitiva.
                </p>
              </div>
            </div>
          </div>

          {/* Quadro 6: Análise de Ciclo Etário & Bem-Estar */}
          <div className="border border-slate-300 rounded p-1.5 mb-2 bg-slate-50 text-[8pt]">
            <h3 className="text-[9pt] font-bold text-slate-900 uppercase tracking-wider mb-0.5">
              5. Parecer Psicossocial por Faixa Etária ({ageInfo.label})
            </h3>
            <p className="text-slate-700 leading-snug">
              <strong>Fase do Ciclo:</strong> {ageInfo.phase}. A literatura científica aponta que nesta etapa de vida, a sustentabilidade depende da clareza de expectativas da função, suporte da liderança e respeito rigoroso aos descansos.
            </p>
          </div>

          {/* Quadro 7: Termo de Responsabilidade & Confidencialidade LGPD */}
          <div className="border border-dashed border-slate-300 rounded p-1.5 text-[7.5pt] text-slate-600 bg-white">
            <strong className="text-slate-800 block mb-0.2 uppercase">Declaração de Confidencialidade & Finalidade:</strong>
            <p className="leading-tight">
              Este relatório é confidencial e de uso exclusivo do colaborador para autoavaliação e orientação de desenvolvimento profissional (PDI). Nenhuma resposta individualizada é divulgada nominalmente, em estrita conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/18).
            </p>
          </div>
        </div>

        {/* Rodapé Oficial Página 2 com Assinatura */}
        <div>
          <div className="grid grid-cols-2 gap-4 pt-2 mt-1 border-t border-slate-300 text-center text-[7.5pt] text-slate-600">
            <div>
              <div className="border-b border-slate-400 mb-0.5 h-4"></div>
              <span>Assinatura / Ciência do Colaborador</span>
            </div>
            <div>
              <div className="border-b border-slate-400 mb-0.5 h-4"></div>
              <span>Data de Revisão do Plano de Ação</span>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-0.5 mt-1 flex justify-between text-[7.5pt] text-slate-500">
            <span>NR1pro by Luciano © 2026 • Fim do Laudo Técnico</span>
            <span className="font-bold">Página 2 de 2</span>
          </div>
        </div>
      </div>

    </div>
  );
}
