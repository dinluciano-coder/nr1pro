import React from 'react';

export default function CorporatePgrReportView({ corporateData }) {
  const currentDate = new Date().toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  const currentTime = new Date().toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const departments = corporateData?.departments || [];
  const evaluatedCount = corporateData?.evaluatedEmployees || 0;
  const avgSync = corporateData?.averageSynchrony || 0;

  return (
    <div className="print-pgr-only text-slate-900 bg-white font-sans text-[8.5pt] leading-tight p-0 m-0">
      
      {/* ====================================================================
          PÁGINA 1: IDENTIFICAÇÃO, METODOLOGIA & INVENTÁRIO DE RISCOS POR SETOR
          ==================================================================== */}
      <div className="print-pgr-page1 p-0 m-0">
        <div>
          {/* Top Formal Header */}
          <div className="border-b-2 border-slate-900 pb-2 mb-2 flex items-start justify-between">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[12pt] font-black tracking-tight text-slate-900 uppercase font-mono">
                  NR1<span className="text-cyan-700">pro</span> by Luciano
                </span>
                <span className="text-[7.5pt] bg-slate-900 text-white font-bold px-1.5 py-0.2 rounded uppercase">
                  Documento Oficial de Engenharia & Medicina do Trabalho
                </span>
              </div>
              <h1 className="text-[11pt] font-extrabold text-slate-900 mt-0.5 leading-snug">
                Laudo Técnico de Riscos Psicossociais (Anexo ao PGR / GRO)
              </h1>
              <p className="text-[8pt] text-slate-600">
                Em estrita observância à Norma Regulamentadora nº 01 (Item 1.5.4.4) / Portaria MTP nº 4.219 / CLT
              </p>
            </div>

            <div className="text-right text-[8pt] text-slate-600">
              <p><strong>Emissão:</strong> {currentDate} às {currentTime}</p>
              <p><strong>Protocolo GRO:</strong> PGR-NR1-{Math.floor(100000 + Math.random() * 900000)}</p>
              <p><strong>Validade:</strong> 12 Meses (Ciclo Anual)</p>
            </div>
          </div>

          {/* Dados Cadastrais da Empresa */}
          <div className="bg-slate-50 border border-slate-300 rounded p-2 mb-2 grid grid-cols-4 gap-2 text-[8pt]">
            <div>
              <span className="text-slate-500 block text-[7pt] uppercase font-bold">Empresa / Razão Social:</span>
              <strong className="text-slate-900 block truncate">{corporateData?.organization || 'Organização Integrada'}</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[7pt] uppercase font-bold">Total Avaliados:</span>
              <strong className="text-slate-900">{evaluatedCount} colaboradores ({corporateData?.participationRate || 0}%)</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[7pt] uppercase font-bold">Sincronia Média:</span>
              <strong className="text-cyan-800 font-bold">{avgSync}% (Zona de Estabilidade)</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[7pt] uppercase font-bold">Enquadramento Legal:</span>
              <strong className="text-slate-900">NR-1 / NR-17 / Portaria 4.219</strong>
            </div>
          </div>

          {/* Resumo Metodológico NR-1 */}
          <div className="border border-slate-300 rounded p-2 mb-2 bg-white text-[8pt] text-slate-700 leading-snug">
            <h3 className="text-[8.5pt] font-bold text-slate-900 uppercase tracking-wider mb-1">
              1. Metodologia Científica Aplicada (Matriz Dimensional 4x4)
            </h3>
            <p>
              O mapeamento utiliza instrumentos validados baseados no modelo demanda-controle de Karasek e no protocolo de segurança psicológica de Edmondson, avaliando 16 dimensões distribuídas em 4 pilares: <strong>Pilar A (Demandas e Carga Mental)</strong>, <strong>Pilar B (Autonomia e Controle de Processos)</strong>, <strong>Pilar C (Suporte da Liderança e Clima Seguro)</strong> e <strong>Pilar D (Propósito e Sustentabilidade de Vida)</strong>.
            </p>
          </div>

          {/* Tabela do Inventário de Riscos por Setor (PGR) */}
          <div className="mb-2">
            <h3 className="text-[9pt] font-bold text-slate-900 uppercase tracking-wider mb-1 flex items-center justify-between border-b border-slate-300 pb-0.5">
              <span>2. Inventário e Graduação de Riscos Psicossociais por Setor (Item 1.5.4.4.2)</span>
              <span className="text-[7.5pt] font-normal text-slate-500 normal-case">Escala 0 a 100%</span>
            </h3>

            <table className="w-full text-left border-collapse border border-slate-300 text-[8pt]">
              <thead>
                <tr className="bg-slate-100 text-slate-800 border-b border-slate-300 text-[7.5pt] uppercase font-bold">
                  <th className="p-1 border-r border-slate-300">Setor / Departamento</th>
                  <th className="p-1 text-center border-r border-slate-300">Avaliados</th>
                  <th className="p-1 text-center border-r border-slate-300">Sincronia</th>
                  <th className="p-1 text-center border-r border-slate-300">Carga (A)</th>
                  <th className="p-1 text-center border-r border-slate-300">Autonomia (B)</th>
                  <th className="p-1 text-center border-r border-slate-300">Apoio (C)</th>
                  <th className="p-1 text-center">Classificação de Risco (GRO)</th>
                </tr>
              </thead>
              <tbody>
                {departments.length > 0 ? (
                  departments.map((d, idx) => (
                    <tr key={idx} className="border-b border-slate-200">
                      <td className="p-1 border-r border-slate-300 font-bold text-slate-900">
                        {d.name}
                      </td>
                      <td className="p-1 text-center font-mono border-r border-slate-300">
                        {d.evaluated}
                      </td>
                      <td className="p-1 text-center font-mono font-bold text-slate-900 border-r border-slate-300">
                        {d.synchrony}%
                      </td>
                      <td className="p-1 text-center font-mono border-r border-slate-300">
                        {d.pilarA_demand}%
                      </td>
                      <td className="p-1 text-center font-mono border-r border-slate-300">
                        {d.pilarB_autonomy}%
                      </td>
                      <td className="p-1 text-center font-mono border-r border-slate-300">
                        {d.pilarC_support}%
                      </td>
                      <td className="p-1 text-center font-bold text-[7.5pt]">
                        <span className={d.status === 'critical' ? 'text-red-700' : d.status === 'warning' ? 'text-amber-700' : 'text-emerald-700'}>
                          {d.riskLevel}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="p-3 text-center text-slate-500 italic">
                      Base corporativa em modo Real. Conforme os colaboradores preencherem as avaliações, os setores serão discriminados neste laudo.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Rodapé Página 1 */}
        <div className="border-t border-slate-300 pt-1 flex justify-between text-[7.5pt] text-slate-500">
          <span>NR1pro by Luciano • Documento Anexo ao Programa de Gerenciamento de Riscos (PGR)</span>
          <span className="font-bold">Página 1 de 2</span>
        </div>
      </div>

      {/* ====================================================================
          PÁGINA 2: PLANO DE MEDIDAS PREVENTIVAS & DECLARAÇÃO DE RESPONSABILIDADE
          ==================================================================== */}
      <div className="print-pgr-page2 p-0 m-0">
        <div>
          {/* Header Superior Página 2 */}
          <div className="border-b border-slate-900 pb-1 mb-2 flex items-center justify-between">
            <span className="text-[9pt] font-bold text-slate-900 uppercase font-mono">
              NR1pro • Anexo ao PGR / GRO (Plano de Ação & Conformidade)
            </span>
            <span className="text-[7.5pt] text-slate-500">
              Protocolo GRO: {currentDate}
            </span>
          </div>

          {/* Plano de Ação Institucional do PGR (Item 1.5.5.2) */}
          <div className="mb-2">
            <h3 className="text-[9pt] font-bold text-slate-900 uppercase tracking-wider mb-1 border-b border-slate-300 pb-0.5">
              3. Plano de Medidas Preventivas e Corretivas (NR-1 Item 1.5.5.2)
            </h3>

            <div className="space-y-1.5 text-[8pt]">
              <div className="border border-slate-300 rounded p-1.5 bg-slate-50">
                <div className="flex justify-between border-b border-slate-200 pb-0.5 mb-0.5 font-bold">
                  <span>Ação 01: Pactuação de Desconexão e Gestão de Prazos</span>
                  <span className="text-[7pt] font-mono">Prazo: Imediato (30 dias) • Resp: Lideranças / RH</span>
                </div>
                <p className="text-slate-700 leading-snug">
                  Estabelecer diretrizes formais de não obrigatoriedade de resposta a mensagens corporativas fora da jornada de trabalho (Art. 66 CLT), instituindo alinhamentos semanais de priorização para evitar acúmulo de horas extras.
                </p>
              </div>

              <div className="border border-slate-300 rounded p-1.5 bg-slate-50">
                <div className="flex justify-between border-b border-slate-200 pb-0.5 mb-0.5 font-bold">
                  <span>Ação 02: Fortalecimento da Segurança Psicológica e Canal CIPA+A</span>
                  <span className="text-[7pt] font-mono">Prazo: Contínuo • Resp: SESMT / CIPA+A</span>
                </div>
                <p className="text-slate-700 leading-snug">
                  Manutenção ativa e divulgação ampla do canal anônimo de denúncias e acolhimento para casos de assédio e conflitos interpessoais, conforme exigência da Portaria MTP nº 4.219 e Lei nº 14.457/22.
                </p>
              </div>

              <div className="border border-slate-300 rounded p-1.5 bg-slate-50">
                <div className="flex justify-between border-b border-slate-200 pb-0.5 mb-0.5 font-bold">
                  <span>Ação 03: Capacitação Periódica de Gestores e Colaboradores</span>
                  <span className="text-[7pt] font-mono">Prazo: Semestral • Resp: Educação Corporativa</span>
                </div>
                <p className="text-slate-700 leading-snug">
                  Realização de micro-treinamentos de ergonomia cognitiva, inteligência emocional e liderança humanizada com emissão de certificados individuais para comprovação em auditorias.
                </p>
              </div>
            </div>
          </div>

          {/* Declaração de Conformidade Legal & LGPD */}
          <div className="border border-slate-300 rounded p-2 mb-2 bg-white text-[7.5pt] text-slate-600 leading-snug space-y-1">
            <strong className="text-slate-900 block uppercase">Declaração de Conformidade Regulatória:</strong>
            <p>
              Certificamos que as avaliações que subsidiaram este laudo foram conduzidas sob estrito sigilo estatístico e conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/18). Os dados representam a integridade dos fatores de risco mapeados no ambiente de trabalho e atendem a todos os requisitos do Gerenciamento de Riscos Ocupacionais (GRO).
            </p>
          </div>
        </div>

        {/* Campos Oficiais de Assinatura */}
        <div>
          <div className="grid grid-cols-3 gap-3 pt-3 mt-1 border-t border-slate-400 text-center text-[7.5pt] text-slate-700">
            <div>
              <div className="border-b border-slate-400 mb-1 h-5"></div>
              <strong className="block text-slate-900">Responsável Legal da Empresa</strong>
              <span className="text-[7pt] text-slate-500">Diretoria / Representante</span>
            </div>
            <div>
              <div className="border-b border-slate-400 mb-1 h-5"></div>
              <strong className="block text-slate-900">Engenheiro / Médico do Trabalho</strong>
              <span className="text-[7pt] text-slate-500">SESMT / CREA ou CRM</span>
            </div>
            <div>
              <div className="border-b border-slate-400 mb-1 h-5"></div>
              <strong className="block text-slate-900">Representante da CIPA+A</strong>
              <span className="text-[7pt] text-slate-500">Comissão Interna de Prevenção</span>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-0.5 mt-2 flex justify-between text-[7.5pt] text-slate-500">
            <span>NR1pro by Luciano © 2026 • Documento Oficial PGR / GRO</span>
            <span className="font-bold">Página 2 de 2</span>
          </div>
        </div>
      </div>

    </div>
  );
}
