import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import BackgroundMesh from './components/BackgroundMesh';
import Header from './components/Header';
import SectorSelector from './components/Questionnaire/SectorSelector';
import QuestionCard from './components/Questionnaire/QuestionCard';
import ProgressBar from './components/Questionnaire/ProgressBar';
import SynchronyGauge from './components/Dashboard/SynchronyGauge';
import RadarRiskChart from './components/Dashboard/RadarRiskChart';
import UniverseScatter from './components/Dashboard/UniverseScatter';
import BenchmarkCards from './components/Dashboard/BenchmarkCards';
import ActionPlan from './components/Dashboard/ActionPlan';
import DiagnosticBadge from './components/Dashboard/DiagnosticBadge';
import IdealComparisonCard from './components/Dashboard/IdealComparisonCard';
import RiskMatrixCard from './components/Dashboard/RiskMatrixCard';
import WhatIfSimulator from './components/Dashboard/WhatIfSimulator';
import SomaticHealthTracker from './components/Dashboard/SomaticHealthTracker';
import EvolutionTrackerCard from './components/Dashboard/EvolutionTrackerCard';
import HabitJourneyCard from './components/Dashboard/HabitJourneyCard';
import CorporateDashboard from './components/Corporate/CorporateDashboard';
import LeadershipDialogueModal from './components/Dashboard/LeadershipDialogueModal';
import RightsGuideModal from './components/Dashboard/RightsGuideModal';
import AIMentorModal from './components/AI/AIMentorModal';
import ZenDecompressionModal from './components/Zen/ZenDecompressionModal';
import NR1AcademyModal from './components/Training/NR1AcademyModal';
import PrintReportView from './components/Dashboard/PrintReportView';
import CorporatePgrReportView from './components/Corporate/CorporatePgrReportView';
import TrainingCertificateView from './components/Training/TrainingCertificateView';
import CampaignPosterView from './components/Corporate/CampaignPosterView';
import GlassCard from './components/UI/GlassCard';
import { QUESTIONS } from './data/questions';
import { submitAssessment } from './services/api';
import { saveLocalAssessment, getCorporateRealAggregatedData } from './services/storage';
import { Sparkles, ShieldCheck, ArrowRight, Share2, Download, Printer, RefreshCw, AlertTriangle, MessageSquare, Scale, Bot, Wind, Building2, GraduationCap, QrCode, FileCheck } from 'lucide-react';

const INITIAL_ANSWERS = {
  q1: 3,
  q2: 3,
  q3: 3,
  q4: 3,
  q5: 3,
  q6: 3,
  q7: 3,
  q8: 3,
  q9: 3,
  q10: 3,
  q11: 3,
  q12: 3,
  q13: 3,
  q14: 3,
  q15: 3,
  q16: 3,
};

export default function App() {
  const [appMode, setAppMode] = useState('employee'); // 'employee' | 'corporate'
  const [stepState, setStepState] = useState('intro'); // 'intro' | 'questionnaire' | 'loading' | 'dashboard'
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState(INITIAL_ANSWERS);
  const [metadata, setMetadata] = useState({
    sector: 'Tecnologia & Software',
    experience: 'Analista Pleno',
    ageGroup: '25-34',
  });
  const [assessmentResult, setAssessmentResult] = useState(null);
  const [loadingText, setLoadingText] = useState('Processando dados psicossociais (NR-1)...');

  // Multi-document dedicated print active state: 'assessment' | 'pgr' | 'certificate' | 'poster'
  const [activePrintDoc, setActivePrintDoc] = useState('assessment');
  const [certificateData, setCertificateData] = useState(null);
  const [campaignData, setCampaignData] = useState(null);
  const [corporatePrintData, setCorporatePrintData] = useState(null);

  // Modals state
  const [isDialogueModalOpen, setIsDialogueModalOpen] = useState(false);
  const [isRightsModalOpen, setIsRightsModalOpen] = useState(false);
  const [isMentorModalOpen, setIsMentorModalOpen] = useState(false);
  const [isZenModalOpen, setIsZenModalOpen] = useState(false);
  const [isAcademyModalOpen, setIsAcademyModalOpen] = useState(false);

  const currentQuestion = QUESTIONS[currentQuestionIndex];

  // Handle start questionnaire
  const handleStart = () => {
    setStepState('questionnaire');
    setCurrentQuestionIndex(0);
  };

  // Handle Answer Change
  const handleAnswerChange = (val) => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: val,
    }));
  };

  // Handle Next / Submit
  const handleNext = async () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Finished all 16 questions -> Transition to loading state
      setStepState('loading');
      setLoadingText('Processando algoritmo NR1pro em 16 dimensões psicossociais...');

      setTimeout(() => {
        setLoadingText('Calculando percentis, comparativo ideal e posicionando no Mapa Estelar...');
      }, 700);

      try {
        const result = await submitAssessment(answers, metadata);
        setTimeout(() => {
          setAssessmentResult(result);
          setStepState('dashboard');
          
          // Save to local device history (100% privacy & LGPD compliant)
          saveLocalAssessment(result, metadata);

          // Trigger confetti ONLY if the employee is in healthy/flow state (>= 70%)
          if (result.userScores.synchronyIndex >= 70) {
            confetti({
              particleCount: 80,
              spread: 90,
              origin: { y: 0.6 },
              colors: ['#06b6d4', '#8b5cf6', '#10b981', '#ffffff']
            });
          }
        }, 1300);
      } catch (err) {
        console.error('Error submitting assessment:', err);
        setStepState('questionnaire');
      }
    }
  };

  // Handle Previous
  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    } else {
      setStepState('intro');
    }
  };

  // Handle Reset
  const handleReset = () => {
    setAnswers(INITIAL_ANSWERS);
    setCurrentQuestionIndex(0);
    setAssessmentResult(null);
    setStepState('intro');
    setIsDialogueModalOpen(false);
    setIsRightsModalOpen(false);
    setIsMentorModalOpen(false);
    setIsZenModalOpen(false);
    setIsAcademyModalOpen(false);
  };

  // Print Handlers
  const handlePrintAssessment = () => {
    setActivePrintDoc('assessment');
    setTimeout(() => window.print(), 100);
  };

  const handlePrintPgr = (data) => {
    setCorporatePrintData(data || getCorporateRealAggregatedData());
    setActivePrintDoc('pgr');
    setTimeout(() => window.print(), 100);
  };

  const handlePrintCertificate = (certData) => {
    setCertificateData(certData);
    setActivePrintDoc('certificate');
    setTimeout(() => window.print(), 100);
  };

  const handlePrintPoster = (cData) => {
    setCampaignData(cData);
    setActivePrintDoc('poster');
    setTimeout(() => window.print(), 100);
  };

  const isCritical = assessmentResult?.diagnosis?.severity === 'critical';
  const isWarning = assessmentResult?.diagnosis?.severity === 'warning';

  return (
    <>
      {/* ====================================================================
          DEDICATED PRINT / PDF DOCUMENTS (VISIBLE ONLY WHEN PRINTING)
          ==================================================================== */}
      {activePrintDoc === 'assessment' && assessmentResult && (
        <PrintReportView
          userScores={assessmentResult.userScores}
          diagnosis={assessmentResult.diagnosis}
          metadata={metadata}
          recommendations={assessmentResult.recommendations}
        />
      )}

      {activePrintDoc === 'pgr' && (
        <CorporatePgrReportView
          corporateData={corporatePrintData || getCorporateRealAggregatedData()}
        />
      )}

      {activePrintDoc === 'certificate' && certificateData && (
        <TrainingCertificateView
          certificateData={certificateData}
        />
      )}

      {activePrintDoc === 'poster' && campaignData && (
        <CampaignPosterView
          campaignData={campaignData}
        />
      )}

      {/* ====================================================================
          INTERACTIVE WEB UI (HIDDEN AUTOMATICALLY WHEN PRINTING)
          ==================================================================== */}
      <div className="no-print min-h-screen flex flex-col justify-between relative overflow-x-hidden">
        {/* Background Animated Gradient Mesh */}
        <BackgroundMesh />

        {/* Global Glass Header with Mode Switcher & Academy Shortcut */}
        <Header
          currentStep={currentQuestionIndex + 1}
          totalSteps={QUESTIONS.length}
          onReset={handleReset}
          isDashboard={stepState === 'dashboard'}
          appMode={appMode}
          onToggleMode={(mode) => setAppMode(mode)}
          onOpenAcademyModal={() => setIsAcademyModalOpen(true)}
        />

        {/* Main Content Area */}
        <main className={`flex-1 w-full max-w-6xl mx-auto px-3 sm:px-4 ${stepState === 'questionnaire' ? 'py-1 md:py-2.5' : 'py-4 sm:py-6 md:py-8'} flex flex-col items-center justify-center z-10`}>
          {/* ================================================================
              CORPORATE B2B MODE (SESMT / RH / CIPA / DIRETORIA)
              ================================================================ */}
          {appMode === 'corporate' ? (
            <CorporateDashboard
              onPrintPgrReport={handlePrintPgr}
              onPrintCampaignPoster={handlePrintPoster}
            />
          ) : (
            /* ================================================================
               EMPLOYEE INDIVIDUAL MODE (AUTOAVALIAÇÃO & BEM-ESTAR)
               ================================================================ */
            <AnimatePresence mode="wait">
              {/* STEP 1: INTRO / SECTOR SELECTOR */}
              {stepState === 'intro' && (
                <motion.div
                  key="intro"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="w-full"
                >
                  <SectorSelector
                    metadata={metadata}
                    onChange={setMetadata}
                    onStart={handleStart}
                  />
                </motion.div>
              )}

              {/* STEP 2: FLOATING QUESTION CARDS (100% NO-SCROLL VIEWPORT) */}
              {stepState === 'questionnaire' && (
                <motion.div
                  key="questionnaire"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full flex flex-col items-center justify-center my-auto"
                >
                  <ProgressBar
                    currentStep={currentQuestionIndex + 1}
                    totalSteps={QUESTIONS.length}
                    currentPillar={currentQuestion.pillar}
                  />

                  <AnimatePresence mode="wait">
                    <QuestionCard
                      key={currentQuestion.id}
                      question={currentQuestion}
                      value={answers[currentQuestion.id] || 3}
                      onChange={handleAnswerChange}
                      onNext={handleNext}
                      onPrev={handlePrev}
                      isFirst={currentQuestionIndex === 0}
                      isLast={currentQuestionIndex === QUESTIONS.length - 1}
                    />
                  </AnimatePresence>
                </motion.div>
              )}

              {/* STEP 3: ANALYTICAL PROCESSING LOADER */}
              {stepState === 'loading' && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center justify-center py-16 sm:py-20 text-center px-4"
                >
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 mb-5 sm:mb-6">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                      className="w-full h-full rounded-full border-4 border-cyan-500/20 border-t-cyan-400 border-r-purple-500 shadow-[0_0_30px_rgba(6,182,212,0.4)]"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Sparkles className="w-7 h-7 sm:w-8 sm:h-8 text-cyan-300 animate-pulse" />
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold font-display text-white mb-2">
                    NR1pro by Luciano
                  </h3>
                  <p className="text-xs sm:text-sm text-cyan-300 font-mono animate-pulse max-w-md">
                    {loadingText}
                  </p>
                </motion.div>
              )}

              {/* STEP 4: VISUAL DATA ART DASHBOARD */}
              {stepState === 'dashboard' && assessmentResult && (
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="w-full space-y-4 sm:space-y-6 md:space-y-8 pb-10"
                >
                  {/* 1. Diagnostic Empathetic Badge */}
                  <DiagnosticBadge
                    diagnosis={assessmentResult.diagnosis}
                    synchronyScore={assessmentResult.userScores.synchronyIndex}
                  />

                  {/* 2. Main Visual Split: Gauge & Translucent Radar Chart */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
                    {/* Happiness & Synchrony Gauge */}
                    <div className="lg:col-span-4 flex">
                      <GlassCard
                        glow={isCritical ? 'rose' : isWarning ? 'purple' : 'cyan'}
                        className={`w-full flex flex-col justify-between items-center text-center p-4 sm:p-6 ${isCritical ? 'border-rose-500/40 bg-rose-950/20 shadow-[0_0_30px_rgba(244,63,94,0.25)]' : ''}`}
                      >
                        <div className="w-full text-left mb-2">
                          <span className={`text-[9.5px] sm:text-[10px] uppercase font-mono font-bold tracking-wider ${isCritical ? 'text-rose-400 font-extrabold' : 'text-cyan-400'}`}>
                            {isCritical ? '⚠️ INDICADOR DE RISCO CRÍTICO' : 'Indicador Sintético NR1pro'}
                          </span>
                          <h4 className="text-sm sm:text-base font-bold text-white font-display">
                            Termômetro de Sincronia
                          </h4>
                        </div>

                        <SynchronyGauge
                          score={assessmentResult.userScores.synchronyIndex}
                          happinessScore={assessmentResult.userScores.happinessIndex}
                          diagnosis={assessmentResult.diagnosis}
                        />

                        {/* Breakdown mini pills */}
                        <div className="w-full grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-white/10 text-[11px]">
                          <div className={`p-2 rounded-xl border text-center ${assessmentResult.userScores.happinessIndex < 45 ? 'bg-rose-500/10 border-rose-500/30' : 'bg-white/5 border-white/10'}`}>
                            <span className="text-slate-400 block text-[9.5px] sm:text-[10px]">Felicidade</span>
                            <strong className={`font-mono text-xs sm:text-sm ${assessmentResult.userScores.happinessIndex < 45 ? 'text-rose-400' : 'text-white'}`}>
                              {assessmentResult.userScores.happinessIndex}%
                            </strong>
                          </div>
                          <div className={`p-2 rounded-xl border text-center ${assessmentResult.userScores.expectationIndex < 45 ? 'bg-amber-500/10 border-amber-500/30' : 'bg-white/5 border-white/10'}`}>
                            <span className="text-slate-400 block text-[9.5px] sm:text-[10px]">Alinhamento</span>
                            <strong className={`font-mono text-xs sm:text-sm ${assessmentResult.userScores.expectationIndex < 45 ? 'text-amber-400' : 'text-cyan-300'}`}>
                              {assessmentResult.userScores.expectationIndex}%
                            </strong>
                          </div>
                        </div>
                      </GlassCard>
                    </div>

                    {/* Radar Chart Translúcido (4 Pilares) */}
                    <div className="lg:col-span-8 flex">
                      <GlassCard glow="purple" className="w-full flex flex-col justify-between p-4 sm:p-6">
                        <RadarRiskChart
                          userScores={assessmentResult.userScores}
                          benchmarkScores={{
                            pilarA_pct: assessmentResult.benchmarks.pilarA_avg,
                            pilarB_pct: assessmentResult.benchmarks.pilarB_avg,
                            pilarC_pct: assessmentResult.benchmarks.pilarC_avg,
                            pilarD_pct: assessmentResult.benchmarks.pilarD_avg,
                          }}
                        />
                      </GlassCard>
                    </div>
                  </div>

                  {/* 3. Classificação Técnica GRO / PGR (Matriz Probabilidade x Severidade) */}
                  <RiskMatrixCard
                    userScores={assessmentResult.userScores}
                    diagnosis={assessmentResult.diagnosis}
                  />

                  {/* 4. Comparador Temporal Antes vs Depois (Evolução Individual) */}
                  <EvolutionTrackerCard
                    currentScores={assessmentResult.userScores}
                  />

                  {/* 5. O Cenário Ideal da NR-1 vs Seu Resultado & Fator Idade/Fase de Vida */}
                  <IdealComparisonCard
                    userScores={assessmentResult.userScores}
                    ageGroup={metadata.ageGroup}
                  />

                  {/* 6. Simulador Interativo de Alavancas de Mudança ("E se eu ajustar minha rotina?") */}
                  <WhatIfSimulator
                    userScores={assessmentResult.userScores}
                  />

                  {/* 7. Rastreador de Sinais Somáticos do Corpo (Fadiga Física) */}
                  <SomaticHealthTracker
                    userScores={assessmentResult.userScores}
                  />

                  {/* 8. Jornada Gamificada de 21 Dias de Micro-Hábitos NR-1 */}
                  <HabitJourneyCard />

                  {/* 9. Universe Starfield Scatter Plot ("Onde você está no Universo") */}
                  <GlassCard glow="purple" className="w-full p-4 sm:p-6">
                    <UniverseScatter
                      userPoint={assessmentResult.userPoint}
                      universePoints={assessmentResult.universePoints}
                      sector={metadata.sector}
                    />
                  </GlassCard>

                  {/* 10. Benchmarking Insight Floating Cards */}
                  <BenchmarkCards
                    benchmarks={assessmentResult.benchmarks}
                    userScores={assessmentResult.userScores}
                    sector={metadata.sector}
                  />

                  {/* 11. NR-1 Action Plan (3 Practical Actionable Advices + Dialog & AI Modals) */}
                  <ActionPlan
                    recommendations={assessmentResult.recommendations}
                    onOpenDialogueModal={() => setIsDialogueModalOpen(true)}
                    onOpenRightsModal={() => setIsRightsModalOpen(true)}
                    onOpenMentorModal={() => setIsMentorModalOpen(true)}
                    onOpenZenModal={() => setIsZenModalOpen(true)}
                  />

                  {/* Dashboard Actions Bar (2x2 Grid on Mobile, Flex on Desktop) */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pt-4 border-t border-white/10 text-xs text-slate-400">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="text-[10.5px] sm:text-xs">NR1pro • Em conformidade com a NR-1 / Portaria MTP 4.219 (GRO)</span>
                    </div>

                    <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
                      <button
                        onClick={() => setIsMentorModalOpen(true)}
                        className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/35 text-purple-300 text-xs font-bold transition-all shadow-sm cursor-pointer whitespace-nowrap min-h-[44px]"
                      >
                        <Bot className="w-3.5 h-3.5 shrink-0 text-purple-400" />
                        <span>Mentor IA</span>
                      </button>

                      <button
                        onClick={() => setIsZenModalOpen(true)}
                        className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/35 text-cyan-300 text-xs font-bold transition-all shadow-sm cursor-pointer whitespace-nowrap min-h-[44px]"
                      >
                        <Wind className="w-3.5 h-3.5 shrink-0 text-cyan-400" />
                        <span>Cápsula Zen</span>
                      </button>

                      <button
                        onClick={handlePrintAssessment}
                        className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-xs font-bold transition-all shadow-sm cursor-pointer whitespace-nowrap min-h-[44px]"
                      >
                        <Printer className="w-3.5 h-3.5 shrink-0 text-white" />
                        <span>Imprimir / PDF</span>
                      </button>

                      <button
                        onClick={handleReset}
                        className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white text-xs font-bold transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] cursor-pointer whitespace-nowrap min-h-[44px]"
                      >
                        <RefreshCw className="w-3.5 h-3.5 shrink-0" />
                        <span>Refazer</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </main>

        {/* ====================================================================
            GLOBAL MODALS (HIDDEN IN PRINT)
            ==================================================================== */}
        <AIMentorModal
          isOpen={isMentorModalOpen}
          onClose={() => setIsMentorModalOpen(false)}
          userScores={assessmentResult?.userScores}
          diagnosis={assessmentResult?.diagnosis}
          metadata={metadata}
        />

        <ZenDecompressionModal
          isOpen={isZenModalOpen}
          onClose={() => setIsZenModalOpen(false)}
        />

        <NR1AcademyModal
          isOpen={isAcademyModalOpen}
          onClose={() => setIsAcademyModalOpen(false)}
          onGenerateCertificate={handlePrintCertificate}
        />

        <LeadershipDialogueModal
          isOpen={isDialogueModalOpen}
          onClose={() => setIsDialogueModalOpen(false)}
          userScores={assessmentResult?.userScores || { pilarA_pct: 50, pilarB_pct: 50, pilarC_pct: 50, pilarD_pct: 50 }}
          diagnosis={assessmentResult?.diagnosis}
          metadata={metadata}
        />

        <RightsGuideModal
          isOpen={isRightsModalOpen}
          onClose={() => setIsRightsModalOpen(false)}
        />

        {/* Global Minimal Footer */}
        <footer className={`w-full max-w-6xl mx-auto px-4 ${stepState === 'questionnaire' ? 'py-1 text-[9.5px]' : 'py-3 text-[10.5px] sm:text-[11px]'} text-center text-slate-400 border-t border-white/5 z-10 shrink-0`}>
          <p>
            <strong className="text-slate-300">NR1pro by Luciano</strong> © 2026 • Sistema Especialista de Autoavaliação de Riscos Psicossociais & GRO.
          </p>
        </footer>
      </div>
    </>
  );
}
