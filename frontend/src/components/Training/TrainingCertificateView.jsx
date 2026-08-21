import React from 'react';

export default function TrainingCertificateView({ certificateData }) {
  const currentDate = new Date().toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  const {
    userName = 'Colaborador Profissional',
    moduleTitle = 'Capacitação em Prevenção de Riscos Psicossociais & Combate ao Assédio',
    workloadHours = '2 horas',
    verificationHash = `CERT-NR1-${Math.floor(100000 + Math.random() * 900000)}`,
    companyName = 'Organização Integrada'
  } = certificateData || {};

  return (
    <div className="print-certificate-only text-slate-900 bg-white font-sans p-0 m-0">
      <div className="print-certificate-page p-6 border-8 border-double border-slate-900 rounded-3xl flex flex-col justify-between text-center relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white">
        
        {/* Top Header & Insignia */}
        <div>
          <div className="flex items-center justify-between border-b-2 border-slate-900 pb-3 mb-6">
            <span className="text-[14pt] font-black tracking-tight text-slate-900 uppercase font-mono">
              NR1<span className="text-cyan-700">pro</span> by Luciano
            </span>
            <span className="text-[8pt] uppercase font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-white">
              Certificação em Conformidade com a NR-1 (Item 1.4.4)
            </span>
          </div>

          {/* Certificate Title */}
          <div className="my-6">
            <span className="text-[12pt] uppercase tracking-widest font-mono font-bold text-slate-600 block mb-2">
              CERTIFICADO DE CAPACITAÇÃO PROFISSIONAL
            </span>
            <h1 className="text-[20pt] font-extrabold text-slate-900 font-display">
              Segurança Psicossocial & Conformidade NR-1
            </h1>
          </div>

          {/* Recipient Text Body */}
          <div className="max-w-xl mx-auto my-6 text-[10pt] text-slate-700 leading-relaxed">
            <p className="mb-3">
              Certificamos que
            </p>
            <h2 className="text-[16pt] font-black text-cyan-900 border-b-2 border-cyan-800 pb-1 mb-4 uppercase tracking-wide">
              {userName}
            </h2>
            <p className="leading-relaxed">
              concluiu com êxito o programa de treinamento e capacitação sobre <strong className="text-slate-900">"{moduleTitle}"</strong>, com carga horária de <strong className="text-slate-900">{workloadHours}</strong>, em estrito cumprimento às exigências da <strong className="text-slate-900">Norma Regulamentadora nº 01 (Portaria MTP nº 4.219 / Lei nº 14.457/22)</strong>.
            </p>
          </div>

          {/* Content Covered Tags */}
          <div className="grid grid-cols-3 gap-2 max-w-lg mx-auto my-4 text-[8pt] text-slate-700">
            <div className="p-1.5 rounded border border-slate-300 bg-white">
              ✓ Prevenção ao Assédio
            </div>
            <div className="p-1.5 rounded border border-slate-300 bg-white">
              ✓ Higiene de Desconexão
            </div>
            <div className="p-1.5 rounded border border-slate-300 bg-white">
              ✓ Comunicação Não-Violenta
            </div>
          </div>
        </div>

        {/* Footer with Signatures and Verification Checksum */}
        <div>
          <div className="grid grid-cols-2 gap-12 pt-6 max-w-md mx-auto border-t border-slate-300 text-center text-[8pt] text-slate-600">
            <div>
              <div className="border-b border-slate-400 mb-1 h-8"></div>
              <strong className="block text-slate-900">{companyName}</strong>
              <span>Recursos Humanos / Educação Corporativa</span>
            </div>
            <div>
              <div className="border-b border-slate-400 mb-1 h-8"></div>
              <strong className="block text-slate-900">NR1pro by Luciano</strong>
              <span>Comissão Técnica de Avaliação GRO</span>
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-slate-200 flex justify-between text-[7.5pt] text-slate-500 font-mono">
            <span>Data de Conclusão: {currentDate}</span>
            <span>Autenticação Digital: <strong>{verificationHash}</strong></span>
            <span>Válido em todo o território nacional</span>
          </div>
        </div>

      </div>
    </div>
  );
}
