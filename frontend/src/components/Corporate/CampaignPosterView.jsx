import React from 'react';

export default function CampaignPosterView({ campaignData }) {
  const {
    companyName = 'Nossa Empresa',
    campaignTitle = 'Campanha Oficial de Saúde Mental & Clima NR-1',
    appUrl = window.location.origin || 'https://nr1pro.vercel.app',
  } = campaignData || {};

  // Clean SVG QR Code Representation for instant print without external image latency
  const qrCodeSvg = (
    <svg viewBox="0 0 100 100" className="w-48 h-48 mx-auto border-4 border-slate-900 rounded-2xl p-2 bg-white shadow-md">
      {/* Visual QR Code Grid Elements */}
      <rect x="0" y="0" width="100" height="100" fill="#ffffff" />
      {/* Position Markers (Top-Left, Top-Right, Bottom-Left) */}
      <rect x="6" y="6" width="28" height="28" fill="#0f172a" rx="4" />
      <rect x="10" y="10" width="20" height="20" fill="#ffffff" rx="2" />
      <rect x="14" y="14" width="12" height="12" fill="#06b6d4" rx="2" />

      <rect x="66" y="6" width="28" height="28" fill="#0f172a" rx="4" />
      <rect x="70" y="10" width="20" height="20" fill="#ffffff" rx="2" />
      <rect x="74" y="14" width="12" height="12" fill="#06b6d4" rx="2" />

      <rect x="6" y="66" width="28" height="28" fill="#0f172a" rx="4" />
      <rect x="10" y="70" width="20" height="20" fill="#ffffff" rx="2" />
      <rect x="14" y="74" width="12" height="12" fill="#06b6d4" rx="2" />

      {/* Decorative Data Dots */}
      <rect x="38" y="10" width="6" height="6" fill="#0f172a" />
      <rect x="48" y="16" width="6" height="6" fill="#0f172a" />
      <rect x="56" y="10" width="6" height="6" fill="#0f172a" />

      <rect x="38" y="38" width="8" height="8" fill="#0891b2" />
      <rect x="54" y="38" width="8" height="8" fill="#0f172a" />
      <rect x="46" y="48" width="8" height="8" fill="#0891b2" />
      <rect x="38" y="58" width="8" height="8" fill="#0f172a" />
      <rect x="54" y="58" width="8" height="8" fill="#0891b2" />

      <rect x="10" y="42" width="6" height="6" fill="#0f172a" />
      <rect x="22" y="48" width="6" height="6" fill="#0f172a" />

      <rect x="68" y="42" width="6" height="6" fill="#0f172a" />
      <rect x="80" y="48" width="6" height="6" fill="#0f172a" />
      <rect x="74" y="56" width="6" height="6" fill="#0f172a" />

      <rect x="40" y="72" width="6" height="6" fill="#0f172a" />
      <rect x="50" y="78" width="6" height="6" fill="#0f172a" />
      <rect x="62" y="72" width="6" height="6" fill="#0f172a" />
      <rect x="76" y="78" width="6" height="6" fill="#0f172a" />
      <rect x="86" y="70" width="6" height="6" fill="#0f172a" />
      <rect x="70" y="86" width="6" height="6" fill="#0f172a" />
      <rect x="82" y="86" width="6" height="6" fill="#0f172a" />
    </svg>
  );

  return (
    <div className="print-poster-only text-slate-900 bg-white font-sans p-0 m-0">
      <div className="print-poster-page p-8 border-4 border-slate-900 rounded-3xl flex flex-col justify-between text-center relative overflow-hidden bg-gradient-to-b from-cyan-50/40 via-white to-purple-50/40">
        
        {/* Top Header */}
        <div>
          <div className="flex items-center justify-between border-b-2 border-slate-900 pb-3 mb-6">
            <span className="text-[14pt] font-black tracking-tight text-slate-900 uppercase font-mono">
              NR1<span className="text-cyan-700">pro</span> by Luciano
            </span>
            <span className="text-[9pt] font-bold px-3 py-1 rounded-full bg-cyan-700 text-white uppercase">
              100% Anônimo & Confidencial
            </span>
          </div>

          {/* Main Campaign Hero Titles */}
          <span className="text-[11pt] uppercase tracking-widest font-mono font-extrabold text-cyan-800 block mb-1">
            {companyName} APRESENTA:
          </span>
          <h1 className="text-[22pt] font-black text-slate-900 leading-tight mb-2">
            {campaignTitle}
          </h1>
          <p className="text-[10pt] text-slate-600 max-w-lg mx-auto leading-relaxed">
            Sua opinião sincera ajuda a construir um ambiente de trabalho mais saudável, justo e equilibrado para todos nós.
          </p>
        </div>

        {/* Central QR Code Box */}
        <div className="my-6 p-6 rounded-3xl bg-slate-50 border-2 border-slate-300 max-w-sm mx-auto shadow-inner">
          <span className="text-[11pt] font-extrabold text-slate-900 uppercase font-display block mb-3">
            📲 Aponte a Câmera do seu Celular:
          </span>

          {qrCodeSvg}

          <span className="text-[9.5pt] font-mono font-bold text-cyan-900 block mt-3">
            {appUrl}
          </span>
        </div>

        {/* 3 Step Instructions */}
        <div>
          <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto text-[8.5pt] text-slate-700 text-left my-4">
            <div className="p-2.5 rounded-xl bg-white border border-slate-300">
              <strong className="text-cyan-800 block text-[10pt] mb-0.5">1. Abra no Celular</strong>
              <span>Acesse pelo QR Code sem precisar instalar nada.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-slate-300">
              <strong className="text-purple-800 block text-[10pt] mb-0.5">2. Responda em 2 min</strong>
              <span>16 perguntas rápidas e intuitivas com notas de 1 a 5.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-slate-300">
              <strong className="text-emerald-800 block text-[10pt] mb-0.5">3. Veja seu Laudo</strong>
              <span>Receba seu mapa de bem-estar na hora no seu aparelho.</span>
            </div>
          </div>

          {/* LGPD Safety Disclaimer Banner */}
          <div className="mt-4 pt-3 border-t border-slate-300 flex items-center justify-between text-[8pt] text-slate-500">
            <span>🛡️ <strong>Garantia de Sigilo:</strong> Suas respostas individuais nunca serão reveladas nominalmente (LGPD).</span>
            <span className="font-mono">NR-1 / GRO Compliance</span>
          </div>
        </div>

      </div>
    </div>
  );
}
