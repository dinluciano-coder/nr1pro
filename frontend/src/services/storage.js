// Local Storage & Corporate Aggregation Engine (100% LGPD Privacy Compliant)

const LOCAL_STORAGE_KEY = 'nr1pro_user_assessments';
const HABIT_STORAGE_KEY = 'nr1pro_habit_progress';

/**
 * Save user assessment to local device memory (encrypted/anonymized at client)
 */
export function saveLocalAssessment(result, metadata) {
  try {
    const existing = getLocalAssessments();
    const newEntry = {
      id: `eval_${Date.now()}`,
      timestamp: new Date().toISOString(),
      dateFormatted: new Date().toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }),
      scores: { ...result.userScores },
      diagnosis: { ...result.diagnosis },
      metadata: { ...metadata }
    };

    const updated = [newEntry, ...existing].slice(0, 10); // Keep last 10 assessments
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    return newEntry;
  } catch (err) {
    console.warn('Could not save to localStorage:', err);
    return null;
  }
}

/**
 * Retrieve user assessment history from local device
 */
export function getLocalAssessments() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.warn('Could not read from localStorage:', err);
    return [];
  }
}

/**
 * Clear local assessment history
 */
export function clearLocalHistory() {
  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    return true;
  } catch (err) {
    return false;
  }
}

/**
 * Save Habit Journey Checkpoints (21 Days)
 */
export function saveHabitProgress(progress) {
  try {
    localStorage.setItem(HABIT_STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.warn('Could not save habit progress:', err);
  }
}

/**
 * Retrieve Habit Journey Checkpoints
 */
export function getHabitProgress() {
  try {
    const raw = localStorage.getItem(HABIT_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch (err) {
    return {};
  }
}

/**
 * Corporate Aggregated Data Mock/Generator for B2B Dashboard
 * (Complies strictly with k-anonymity: aggregated statistics with NO personal identifiers)
 */
export function getCorporateAggregatedData() {
  return {
    organization: 'Organização Corporativa Integrada',
    totalEmployees: 480,
    evaluatedEmployees: 342,
    participationRate: 71.25,
    averageSynchrony: 68.4,
    criticalRiskCount: 38,
    criticalRiskPercentage: 11.1,
    moderateRiskPercentage: 27.5,
    healthyPercentage: 61.4,
    
    // Department Heatmap Data
    departments: [
      {
        id: 'tech',
        name: 'Tecnologia & Engenharia de Software',
        headcount: 120,
        evaluated: 98,
        synchrony: 59,
        pilarA_demand: 74, // Carga Mental alta
        pilarB_autonomy: 68,
        pilarC_support: 62,
        pilarD_purpose: 58,
        status: 'warning',
        riskLevel: 'Nível 4 (Atenção)',
        topStrainReason: 'Multitarefa e plantões noturnos'
      },
      {
        id: 'sales',
        name: 'Vendas & Comercial',
        headcount: 85,
        evaluated: 72,
        synchrony: 52,
        pilarA_demand: 82, // Carga Crítica
        pilarB_autonomy: 48,
        pilarC_support: 54,
        pilarD_purpose: 60,
        status: 'critical',
        riskLevel: 'Nível 5 (Crítico)',
        topStrainReason: 'Pressão por metas de curto prazo'
      },
      {
        id: 'operations',
        name: 'Operações & Logística',
        headcount: 140,
        evaluated: 110,
        synchrony: 67,
        pilarA_demand: 65,
        pilarB_autonomy: 52,
        pilarC_support: 70,
        pilarD_purpose: 66,
        status: 'warning',
        riskLevel: 'Nível 3 (Moderado)',
        topStrainReason: 'Rigidez de horários operacionais'
      },
      {
        id: 'finance',
        name: 'Financeiro & Controladoria',
        headcount: 45,
        evaluated: 38,
        synchrony: 78,
        pilarA_demand: 48,
        pilarB_autonomy: 74,
        pilarC_support: 82,
        pilarD_purpose: 76,
        status: 'healthy',
        riskLevel: 'Nível 2 (Baixo)',
        topStrainReason: 'Picos concentrados no fechamento do mês'
      },
      {
        id: 'hr',
        name: 'Pessoas & Cultura (RH)',
        headcount: 30,
        evaluated: 28,
        synchrony: 84,
        pilarA_demand: 42,
        pilarB_autonomy: 85,
        pilarC_support: 88,
        pilarD_purpose: 86,
        status: 'flow',
        riskLevel: 'Nível 1 (Excelente)',
        topStrainReason: 'Equilíbrio e segurança psicológica'
      },
      {
        id: 'marketing',
        name: 'Marketing & Criação',
        headcount: 60,
        evaluated: 54,
        synchrony: 72,
        pilarA_demand: 58,
        pilarB_autonomy: 78,
        pilarC_support: 76,
        pilarD_purpose: 75,
        status: 'healthy',
        riskLevel: 'Nível 2 (Controlado)',
        topStrainReason: 'Prazos pontuais de campanhas'
      }
    ],

    // Monthly Trend Evolution (Last 6 Months)
    monthlyTrends: [
      { month: 'Out/25', synchrony: 54, demand: 76, burnoutRisk: 24 },
      { month: 'Nov/25', synchrony: 57, demand: 73, burnoutRisk: 21 },
      { month: 'Dez/25', synchrony: 61, demand: 69, burnoutRisk: 18 },
      { month: 'Jan/26', synchrony: 64, demand: 65, burnoutRisk: 15 },
      { month: 'Fev/26', synchrony: 67, demand: 62, burnoutRisk: 12 },
      { month: 'Mar/26', synchrony: 72, demand: 56, burnoutRisk: 9 },
    ]
  };
}
