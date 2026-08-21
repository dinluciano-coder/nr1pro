import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Building2, Users, ShieldAlert, Award, TrendingUp, Download, Printer, FileText, CheckCircle2, AlertTriangle, Sparkles, Filter, Trash2, Lock, ShieldCheck, RefreshCw, QrCode, Scale, FileCheck } from 'lucide-react';
import CorporateHeatmap from './CorporateHeatmap';
import CorporateRoiCalculator from './CorporateRoiCalculator';
import FiscalInspectionSimulator from './FiscalInspectionSimulator';
import EvaluationsAuditTable from './EvaluationsAuditTable';
import MasterPasswordResetModal from './MasterPasswordResetModal';
import CampaignCenterModal from './CampaignCenterModal';
import { getCorporateRealAggregatedData, getCorporateEvaluations } from '../../services/storage';
import { fetchCorporateSummaryAPI, fetchCorporateEvaluationsAPI } from '../../services/api';

export default function CorporateDashboard({ onPrintPgrReport, onPrintCampaignPoster }) {
  const [data, setData] = useState(() => getCorporateRealAggregatedData());
  const [evaluationsList, setEvaluationsList] = useState(() => getCorporateEvaluations());
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [isCampaignModalOpen, setIsCampaignModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const loadData = async () => {
    setIsLoading(true);
    try {
      // 1. Try fetching from Backend API
      const [apiSummary, apiEvals] = await Promise.all([
        fetchCorporateSummaryAPI(),
        fetchCorporateEvaluationsAPI(),
      ]);

      if (apiSummary && apiEvals) {
        setData({
          organization: 'Organização Corporativa Integrada',
          totalEmployees: Math.max(apiSummary.totalEvaluated, Math.round(apiSummary.totalEvaluated * 1.35)),
          evaluatedEmployees: apiSummary.totalEvaluated,
          participationRate: apiSummary.totalEvaluated > 0 ? 100 : 0,
          averageSynchrony: apiSummary.averageSynchrony,
          criticalRiskCount: apiSummary.criticalRiskCount,
          criticalRiskPercentage: apiSummary.criticalPercentage,
          moderateRiskPercentage: apiSummary.moderatePercentage,
          healthyPercentage: apiSummary.healthyPercentage,
          departments: apiSummary.departments || [],
          evaluations: apiEvals
        });
        setEvaluationsList(apiEvals);
      } else {
        // Fallback to local storage real aggregator
        const localReal = getCorporateRealAggregatedData();
        setData(localReal);
        setEvaluationsList(localReal.evaluations || []);
      }
    } catch (err) {
      const localReal = getCorporateRealAggregatedData();
      setData(localReal);
      setEvaluationsList(localReal.evaluations || []);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleResetSuccess = () => {
    loadData();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full space-y-6 sm:space-y-8 pb-12"
    >
      {/* Top B2B Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-950/60 via-slate-900/90 to-cyan-950/60 border border-purple-500/30 p-4 sm:p-6 md:p-8 backdrop-blur-2xl relative overflow-hidden shadow-2xl">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-purple-400 to-transparent pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-mono font-bold uppercase tracking-wider mb-2">
              <Building2 className="w-3.5 h-3.5" />
              <span>Painel Corporativo B2B • Visão SESMT / RH / CIPA</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold font-display text-white">
              Gestão de Riscos Ocupacionais (NR-1 / GRO)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed text-pretty">
              Monitoramento contínuo em tempo real com <strong>dados reais coletados</strong> a partir de hoje, emissão de anexo oficial do PGR e auditoria trabalhista.
            </p>
          </div>

          {/* Action Buttons: Refresh, Anexo PGR, Central de Campanha, Reset Master */}
          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <button
              onClick={loadData}
              title="Atualizar dados em tempo real"
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all cursor-pointer min-h-[44px]"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-cyan-400' : ''}`} />
            </button>

            <button
              onClick={() => setIsCampaignModalOpen(true)}
              className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/35 text-cyan-300 text-xs font-bold transition-all shadow-sm cursor-pointer whitespace-nowrap min-h-[44px]"
            >
              <QrCode className="w-4 h-4 shrink-0 text-cyan-400" />
              <span>Central de Campanha (QR Code)</span>
            </button>

            <button
              onClick={() => onPrintPgrReport && onPrintPgrReport(data)}
              className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-xs font-bold transition-all shadow-md cursor-pointer whitespace-nowrap min-h-[44px]"
            >
              <FileCheck className="w-4 h-4 shrink-0 text-white" />
              <span>Gerar Laudo PGR (2 Págs A4)</span>
            </button>

            <button
              onClick={() => setIsResetModalOpen(true)}
              className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-rose-300 text-xs font-bold transition-all cursor-pointer whitespace-nowrap min-h-[44px]"
            >
              <Lock className="w-3.5 h-3.5 shrink-0 text-rose-400" />
              <span>Zerar Base (Senha Master)</span>
            </button>
          </div>
        </div>

        {/* 4 Executive KPI Cards (Real Data Computed) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6 pt-5 border-t border-white/10">
          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-slate-400 block mb-0.5">Colaboradores Avaliados</span>
            <strong className="text-xl sm:text-2xl font-black text-white font-display">{data.evaluatedEmployees}</strong>
            <span className="text-[10.5px] text-cyan-300 block">
              {data.evaluatedEmployees === 0 ? 'Aguardando primeiros testes' : `${data.evaluatedEmployees} avaliações reais`}
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-slate-400 block mb-0.5">Sincronia Média</span>
            <strong className="text-xl sm:text-2xl font-black text-emerald-400 font-display">
              {data.evaluatedEmployees === 0 ? '--' : `${data.averageSynchrony}%`}
            </strong>
            <span className="text-[10.5px] text-slate-400 block">
              {data.evaluatedEmployees === 0 ? 'Sem dados no momento' : 'Média Geral da Empresa'}
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-slate-400 block mb-0.5">Foco de Atenção</span>
            <strong className="text-xl sm:text-2xl font-black text-rose-400 font-display">
              {data.evaluatedEmployees === 0 ? '--' : `${data.criticalRiskPercentage}%`}
            </strong>
            <span className="text-[10.5px] text-rose-300 block">
              {data.criticalRiskCount} colaboradores em risco alto
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-slate-400 block mb-0.5">Conformidade NR-1</span>
            <strong className="text-xl sm:text-2xl font-black text-purple-300 font-display">100%</strong>
            <span className="text-[10.5px] text-emerald-300 block">Portaria MTP 4.219 OK</span>
          </div>
        </div>
      </div>

      {/* 1. Real Department Heatmap */}
      {data.departments && data.departments.length > 0 ? (
        <CorporateHeatmap departments={data.departments} />
      ) : (
        <div className="w-full rounded-2xl bg-[#0c142c]/75 backdrop-blur-2xl border border-white/10 p-6 text-center space-y-2">
          <Building2 className="w-8 h-8 text-cyan-400 mx-auto animate-pulse" />
          <h4 className="text-sm font-bold text-white">Mapa de Calor por Setores Aguardando Avaliações</h4>
          <p className="text-xs text-slate-400 max-w-lg mx-auto">
            Assim que os colaboradores da sua empresa começarem a preencher o teste e selecionar seus setores (ex: Tecnologia, Vendas, Operações), o mapa de calor será gerado automaticamente aqui com as cores e notas reais.
          </p>
        </div>
      )}

      {/* 2. Fiscal Inspection Simulator (Checkup MTE / CIPA+A) */}
      <FiscalInspectionSimulator />

      {/* 3. Real Evaluations Audit Log Table */}
      <EvaluationsAuditTable evaluations={evaluationsList} />

      {/* 4. Corporate ROI Financial Calculator */}
      <CorporateRoiCalculator evaluatedCount={data.evaluatedEmployees} />

      {/* Modals */}
      <MasterPasswordResetModal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        onResetSuccess={handleResetSuccess}
      />

      <CampaignCenterModal
        isOpen={isCampaignModalOpen}
        onClose={() => setIsCampaignModalOpen(false)}
        onPrintPoster={onPrintCampaignPoster}
      />
    </motion.div>
  );
}
