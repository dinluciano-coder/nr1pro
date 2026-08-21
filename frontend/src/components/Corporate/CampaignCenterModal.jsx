import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, QrCode, MessageSquare, Printer, Copy, Check, Sparkles, Share2, Globe, Building2, Send } from 'lucide-react';

export default function CampaignCenterModal({ isOpen, onClose, onPrintPoster }) {
  const [companyName, setCompanyName] = useState('Nossa Empresa');
  const [campaignTitle, setCampaignTitle] = useState('Semana de Saúde Mental & Bem-Estar NR-1');
  const [copiedKey, setCopiedKey] = useState(null);

  if (!isOpen) return null;

  const appUrl = typeof window !== 'undefined' ? window.location.origin : 'https://nr1pro.vercel.app';

  const whatsappMessage = `*${campaignTitle.toUpperCase()}* 🧠✨

Olá equipe! 👋

Estamos iniciando nossa pesquisa oficial e *100% ANÔNIMA* de autoavaliação de bem-estar e clima psicossocial, em conformidade com a *NR-1*.

📱 *Leva menos de 2 minutos para responder no seu celular:*
👉 ${appUrl}

🔒 *Garantia de Sigilo:* Suas respostas individuais são confidenciais e protegidas pela LGPD. Ninguém terá acesso às suas respostas nominais.

Contamos com a participação de todos! 💙`;

  const teamsMessage = `**${campaignTitle}** 🚀

Equipe, convido todos a dedicarem 2 minutos para preencher a nossa autoavaliação de clima e saúde mental:

👉 **Link de Acesso:** ${appUrl}

*Pesquisa 100% anônima e confidencial (LGPD / NR-1).*`;

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleOpenWhatsApp = () => {
    const encoded = encodeURIComponent(whatsappMessage);
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank');
  };

  const handlePrint = () => {
    if (onPrintPoster) {
      onPrintPoster({
        companyName,
        campaignTitle,
        appUrl
      });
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
          {/* Top glow line */}
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-4 sm:mb-6 border-b border-white/10 pb-3 sm:pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
                <QrCode className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-[9.5px] font-mono uppercase font-bold mb-1">
                  <Sparkles className="w-3 h-3" />
                  Engajamento & Coleta em Massa
                </div>
                <h3 className="text-base sm:text-xl font-bold font-display text-white">
                  Central de Campanhas & QR Code Oficial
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

          <div className="space-y-4">
            {/* Customizer Inputs */}
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
              <h5 className="text-xs font-bold text-white font-mono uppercase">
                1. Configuração da Campanha na Empresa
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10.5px] uppercase font-bold text-slate-300 mb-1">
                    Nome da Empresa:
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Ex: WTP Ultrasonic"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-white/15 text-white text-xs focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10.5px] uppercase font-bold text-slate-300 mb-1">
                    Título do Cartaz / Campanha:
                  </label>
                  <input
                    type="text"
                    value={campaignTitle}
                    onChange={(e) => setCampaignTitle(e.target.value)}
                    placeholder="Ex: Semana de Saúde Mental NR-1"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-white/15 text-white text-xs focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Poster Print Trigger */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-cyan-950/40 to-slate-900 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <strong className="text-white text-sm block mb-0.5">
                  🖨️ Cartaz de Mural com QR Code (1 Página A4 Pronta)
                </strong>
                <p className="text-xs text-slate-300">
                  Gere o cartaz oficial de alta resolução pronto para imprimir e afixar no refeitório, recepção ou mural da empresa.
                </p>
              </div>

              <button
                onClick={handlePrint}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-400 hover:to-teal-500 text-white text-xs font-bold transition-all shadow-md cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Printer className="w-4 h-4" />
                <span>Imprimir Cartaz com QR Code</span>
              </button>
            </div>

            {/* Instant WhatsApp & Teams Messages */}
            <div className="space-y-3">
              <h5 className="text-xs font-bold text-white font-mono uppercase">
                2. Convites Prontos para Redes Corporativas
              </h5>

              {/* WhatsApp Box */}
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-white/10 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5" /> Mensagem para Grupos de WhatsApp
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleCopy(whatsappMessage, 'wa')}
                      className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1"
                    >
                      {copiedKey === 'wa' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedKey === 'wa' ? 'Copiado!' : 'Copiar Texto'}</span>
                    </button>
                    <button
                      onClick={handleOpenWhatsApp}
                      className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1"
                    >
                      <Send className="w-3 h-3" />
                      <span>Abrir WhatsApp</span>
                    </button>
                  </div>
                </div>
                <pre className="text-[11px] text-slate-300 font-sans whitespace-pre-wrap bg-slate-950/60 p-2.5 rounded-lg border border-white/5">
                  {whatsappMessage}
                </pre>
              </div>

              {/* Teams / Slack Box */}
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-white/10 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-purple-400 flex items-center gap-1.5">
                    <Share2 className="w-3.5 h-3.5" /> Mensagem para Microsoft Teams / Slack / E-mail
                  </span>
                  <button
                    onClick={() => handleCopy(teamsMessage, 'teams')}
                    className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1"
                  >
                    {copiedKey === 'teams' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedKey === 'teams' ? 'Copiado!' : 'Copiar Texto'}</span>
                  </button>
                </div>
                <pre className="text-[11px] text-slate-300 font-sans whitespace-pre-wrap bg-slate-950/60 p-2.5 rounded-lg border border-white/5">
                  {teamsMessage}
                </pre>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
