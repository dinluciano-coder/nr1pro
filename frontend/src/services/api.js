// Client API service with dynamic network host support and local scoring fallback

const getApiBaseUrl = () => {
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }
  if (typeof window !== 'undefined' && window.location.hostname) {
    return `http://${window.location.hostname}:8000/api/v1`;
  }
  return 'http://127.0.0.1:8000/api/v1';
};

const API_BASE_URL = getApiBaseUrl();

export async function submitAssessment(answers, metadata) {
  try {
    const response = await fetch(`${API_BASE_URL}/assess`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        answers,
        sector: metadata.sector,
        experience: metadata.experience,
        age_group: metadata.ageGroup || '25-34',
      }),
    });

    if (!response.ok) {
      throw new Error(`API responded with status ${response.status}`);
    }

    return await response.json();
  } catch (err) {
    console.warn('Backend API offline or unreachable, using client-side computation engine:', err.message);
    return computeClientAssessment(answers, metadata);
  }
}

export async function fetchCorporateSummaryAPI() {
  try {
    const response = await fetch(`${API_BASE_URL}/corporate/summary`);
    if (!response.ok) throw new Error('Failed to fetch corporate summary');
    return await response.json();
  } catch (err) {
    console.warn('Backend corporate summary offline, using local storage aggregation:', err.message);
    return null;
  }
}

export async function fetchCorporateEvaluationsAPI() {
  try {
    const response = await fetch(`${API_BASE_URL}/corporate/evaluations`);
    if (!response.ok) throw new Error('Failed to fetch corporate evaluations');
    return await response.json();
  } catch (err) {
    console.warn('Backend corporate evaluations offline, using local storage log:', err.message);
    return null;
  }
}

export async function resetCorporateDatabaseAPI(masterPassword) {
  try {
    const response = await fetch(`${API_BASE_URL}/corporate/reset`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ master_password: masterPassword }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.detail || 'Senha Master incorreta ou falha no reset.');
    }

    return await response.json();
  } catch (err) {
    throw err;
  }
}

// Client-Side NR1pro GRO / NR-1 Algorithmic Engine (16 Questions - 4x4 Matrix)
export function computeClientAssessment(answers, metadata) {
  const getVal = (key, defaultVal = 3) => Number(answers[key] || defaultVal);

  // --- PILAR A: Demandas e Carga Mental (4 Questões: q1, q2, q3, q4) ---
  // q1: Ritmo inatingível (1-5, direct strain)
  // q2: Desconexão noturna (1-5 -> (6 - q2) is strain)
  // q3: Sobrecarga emocional e interrupções (1-5, direct strain)
  // q4: Clareza de papel (1-5 -> (6 - q4) is strain from ambiguity)
  const q1 = getVal('q1');
  const q2 = getVal('q2');
  const q3 = getVal('q3');
  const q4 = getVal('q4');
  const pilarA_raw = (q1 + (6.0 - q2) + q3 + (6.0 - q4)) / 4.0;
  const pilarA_pct = Math.min(100, Math.max(0, ((pilarA_raw - 1.0) / 4.0) * 100.0));

  // --- PILAR B: Autonomia, Controle & Recursos (4 Questões: q5, q6, q7, q8) ---
  // q5: Autonomia de processos e tempo (1-5)
  // q6: Margem de decisão e voz ativa (1-5)
  // q7: Recursos e infraestrutura (1-5)
  // q8: Flexibilidade de tempo e pausas (1-5)
  const q5 = getVal('q5');
  const q6 = getVal('q6');
  const q7 = getVal('q7');
  const q8 = getVal('q8');
  const pilarB_raw = (q5 + q6 + q7 + q8) / 4.0;
  const pilarB_pct = Math.min(100, Math.max(0, ((pilarB_raw - 1.0) / 4.0) * 100.0));

  // --- PILAR C: Relacionamentos, Apoio & Segurança Psicológica (4 Questões: q9, q10, q11, q12) ---
  // q9: Suporte e empatia da chefia imediata (1-5)
  // q10: Segurança psicológica e cooperação (1-5)
  // q11: Reconhecimento e ausência de hostilidade (1-5)
  // q12: Transparência e justiça distributiva (1-5)
  const q9 = getVal('q9');
  const q10 = getVal('q10');
  const q11 = getVal('q11');
  const q12 = getVal('q12');
  const pilarC_raw = (q9 + q10 + q11 + q12) / 4.0;
  const pilarC_pct = Math.min(100, Math.max(0, ((pilarC_raw - 1.0) / 4.0) * 100.0));

  // --- PILAR D: Expectativa, Propósito & Felicidade (4 Questões: q13, q14, q15, q16) ---
  // q13: Trajetória vs expectativas de 2 anos (1-5)
  // q14: Conexão com propósito de vida (1-5)
  // q15: Entusiasmo e perspectiva de futuro (1-5)
  // q16: Sustentabilidade de vida e saúde pessoal (1-5)
  const q13 = getVal('q13');
  const q14 = getVal('q14');
  const q15 = getVal('q15');
  const q16 = getVal('q16');
  const pilarD_raw = (q13 + q14 + q15 + q16) / 4.0;
  const pilarD_pct = Math.min(100, Math.max(0, ((pilarD_raw - 1.0) / 4.0) * 100.0));

  // Índice de Sincronia Profissional (0 - 100)
  // Quanto maior o Pilar A (Carga), menor a proteção contra estresse (100 - A)
  const strainProtection = 100.0 - pilarA_pct;
  const synchronyIndex = Math.min(100, Math.max(0, Math.round(
    (strainProtection * 0.30) + (pilarB_pct * 0.25) + (pilarC_pct * 0.20) + (pilarD_pct * 0.25)
  )));

  // Felicidade e Alinhamento de Expectativas
  const happinessIndex = Math.min(100, Math.max(0, Math.round(
    (pilarC_pct * 0.35) + (pilarD_pct * 0.45) + (strainProtection * 0.20)
  )));
  const expectationIndex = Math.round(pilarD_pct);

  let diagnosis = {};
  let recommendations = [];

  // =========================================================================
  // MATRIZ DIAGNÓSTICA HIERÁRQUICA DO GRO / NR-1 (CLINICAMENTE CALIBRADA)
  // =========================================================================

  // --- TIER 1: ALERTA CRÍTICO / EMERGÊNCIA DE SAÚDE MENTAL (Score < 45% ou Pilares Críticos) ---
  if (synchronyIndex < 45 || (pilarA_pct >= 70 && pilarB_pct <= 45) || pilarC_pct <= 35 || pilarD_pct <= 35) {
    
    // Caso 1A: Alto Risco de Burnout Clássico (Alta Demanda + Baixo Controle)
    if (pilarA_pct >= 70 && pilarB_pct <= 45) {
      diagnosis = {
        title: '🚨 SINAL DE ALERTA CRÍTICO: Alto Risco de Burnout (Sobrecarga + Baixo Controle)',
        quadrant: 'Alto Risco Psicossocial (NR-1)',
        summary: `ALERTA DE SAÚDE MENTAL: Sua Sincronia Geral é de apenas ${synchronyIndex}%. A sobrecarga mental crônica (${Math.round(pilarA_pct)}%) somada à baixa autonomia (${Math.round(pilarB_pct)}%) configura o padrão clássico de risco máximo de Burnout (Modelo Karasek). É indispensável intervenção no Gerenciamento de Riscos Ocupacionais (GRO).`,
        severity: 'critical'
      };
      recommendations = [
        {
          tag: 'Ação Imediata NR-1',
          title: 'Pactuação Imediata de Limites & Prioridades',
          text: 'A NR-1 exige o controle de cargas cognitivas. Agende nas próximas 48h uma reunião com sua gestão para renegociar prazos e congelar entregas excedentes.',
          category: 'NR-1 Item 1.5.3 (GRO)',
          timeline: 'Imediato (48h)'
        },
        {
          tag: 'Higiene de Recuperação',
          title: 'Protocolo Rígido de Desconexão Noturna',
          text: 'Desative todos os canais de mensagens e e-mails corporativos fora do horário. O esgotamento do sistema nervoso exige descanso sem alertas para evitar colapso biológico.',
          category: 'Saúde Ocupacional',
          timeline: 'Hoje mesmo'
        },
        {
          tag: 'Apoio Especializado',
          title: 'Avaliação de Saúde / Apoio Psicológico',
          text: 'Procure suporte médico/psicológico para avaliar sintomas somáticos (insônia, taquicardia, exaustão emocional) e prevenir o afastamento por incapacidade.',
          category: 'Suporte Clínico',
          timeline: 'Semana 1'
        }
      ];
    }
    // Caso 1B: Clima Tóxico / Insegurança Psicológica / Assédio / Isolamento (Pilar C <= 35%)
    else if (pilarC_pct <= 35) {
      diagnosis = {
        title: '🚨 ALERTA CRÍTICO: Insegurança Psicológica Severa & Clima Hostil',
        quadrant: 'Risco Interpessoal Grave (GRO)',
        summary: `ALERTA DE SAÚDE MENTAL: Sua Sincronia é de ${synchronyIndex}% e seu suporte interpessoal é criticamente baixo (${Math.round(pilarC_pct)}%). O ambiente indica isolamento, medo de retaliação ou ausência de apoio da liderança, violando as diretrizes da NR-1 e Portaria MTP 4.219.`,
        severity: 'critical'
      };
      recommendations = [
        {
          tag: 'Segurança & NR-1',
          title: 'Ativação dos Canais de Compliance / RH / CIPA',
          text: 'Situações de hostilidade, assédio ou abandono de liderança devem ser reportadas nos canais formais da empresa sob proteção do compliance da NR-1 / Portaria MTP 4.219.',
          category: 'NR-1 Item 1.5.5 (Clima)',
          timeline: 'Imediato (48h)'
        },
        {
          tag: 'Rede de Apoio',
          title: 'Construção de Alianças Protetoras',
          text: 'Evite o isolamento total. Busque interlocução com colegas de confiança e mentores fora da área para validar percepções e proteger sua integridade emocional.',
          category: 'Suporte Social',
          timeline: 'Semana 1'
        },
        {
          tag: 'Orientação Externa',
          title: 'Orientação Especializada de Carreira e Saúde',
          text: 'Consulte aconselhamento psicológico ou jurídico ocupacional para planejar seus próximos passos com segurança e resguardar seus direitos.',
          category: 'Proteção Individual',
          timeline: 'Próximos 15 dias'
        }
      ];
    }
    // Caso 1C: Esgotamento Geral Severo / Desânimo / Impacto na Saúde (Pilar D <= 35% ou Sincronia < 45%)
    else {
      diagnosis = {
        title: '🚨 ALERTA MÁXIMO: Vulnerabilidade Psicossocial Severa',
        quadrant: 'Emergência de Saúde Ocupacional (NR-1)',
        summary: `Sua pontuação de ${synchronyIndex}% indica um estado crítico de esgotamento e desequilíbrio profundo entre o trabalho e sua saúde física/emocional. Este resultado exige atenção prioritária imediata para evitar adoecimento incapacitante.`,
        severity: 'critical'
      };
      recommendations = [
        {
          tag: 'Intervenção Imediata',
          title: 'Pausa Estratégica & Avaliação de Afastamento/Férias',
          text: 'Com níveis de energia e saúde tão comprometidos, avalie com urgência a necessidade de dias de descanso, antecipação de férias ou licença médica para recomposição neuropsíquica.',
          category: 'NR-1 GRO Emergência',
          timeline: 'Imediato (24h - 48h)'
        },
        {
          tag: 'Redução de Carga',
          title: 'Redução Radical de Carga Extrínseca',
          text: 'Corte imediatamente todas as atividades e demandas não essenciais. Foque estritamente no básico contratual enquanto recupera sua estabilidade biológica.',
          category: 'Preservação de Saúde',
          timeline: 'Semana 1'
        },
        {
          tag: 'Plano de Mudança',
          title: 'Reavaliação Estrutural de Carreira / PDI',
          text: 'Um trabalho que consome sua saúde não é sustentável. Inicie um plano prático com apoio profissional para transição de projeto, área ou recolocação no mercado.',
          category: 'PDI & Reposicionamento',
          timeline: 'Mês 1'
        }
      ];
    }
  }

  // --- TIER 2: ALERTA MODERADO / ATENÇÃO E REAJUSTE (Score 45% - 64% ou atrito intermediário) ---
  else if (synchronyIndex < 65 || pilarA_pct >= 60 || pilarB_pct < 50 || pilarC_pct < 55 || pilarD_pct < 50) {
    
    // Caso 2A: Crise de Propósito & Frustração de Carreira
    if (pilarD_pct >= 65 && happinessIndex <= 45) {
      diagnosis = {
        title: '⚠️ Alerta de Atenção: Crise de Propósito & Desalinhamento de Carreira',
        quadrant: 'Dissonância de Expectativas',
        summary: `Sua Sincronia geral é moderada (${synchronyIndex}%), mas existe uma forte discrepância entre suas aspirações e a realidade da sua função atual, gerando desmotivação crônica e sensação de estagnação.`,
        severity: 'warning'
      };
      recommendations = [
        {
          tag: 'Carreira & PDI',
          title: 'Reestruturação do Plano de Desenvolvimento Individual',
          text: 'Suas expectativas estão distantes da realidade atual. É o momento de buscar um Plano de Desenvolvimento Individual (PDI) ou reavaliar se a cultura atual atende aos seus objetivos.',
          category: 'PDI Estratégico',
          timeline: 'Próximos 15 dias'
        },
        {
          tag: 'Diálogo de Alinhamento',
          title: 'Conversa 1-on-1 de Calibração com a Liderança',
          text: 'Agende uma conversa franca com sua gestão para revisitar os critérios de progressão e novos projetos que converjam com seus reais pontos fortes.',
          category: 'Gestão de Expectativas',
          timeline: 'Semana 2'
        },
        {
          tag: 'Expansão de Competências',
          title: 'Mapeamento de Competências do Futuro',
          text: 'Identifique quais competências você deseja desenvolver e busque projetos transversais dentro ou fora da sua área de atuação imediata.',
          category: 'Autodesenvolvimento',
          timeline: 'Semana 3'
        }
      ];
    }
    // Caso 2B: Sobrecarga Elevada mas controle moderado
    else if (pilarA_pct >= 60) {
      diagnosis = {
        title: '⚠️ Alerta de Atenção: Carga Mental Elevada & Risco de Fadiga',
        quadrant: 'Sobrecarga em Alerta (GRO)',
        summary: `Sua pontuação de ${synchronyIndex}% indica que as demandas e a fragmentação do ritmo diário estão em nível de risco (${Math.round(pilarA_pct)}%). Sem intervenção preventiva, o quadro pode evoluir para esgotamento crônico.`,
        severity: 'warning'
      };
      recommendations = [
        {
          tag: 'Gestão de Foco',
          title: 'Estruturação de Blocos Protegidos de Foco',
          text: 'Bloqueie períodos diários de 90 minutos sem reuniões ou interrupções de chat para executar tarefas complexas sem estresse de alternância.',
          category: 'NR-1 Organização',
          timeline: 'Semana 1'
        },
        {
          tag: 'Negociação de Prazos',
          title: 'Realinhamento de Entregas com a Liderança',
          text: 'Apresente para sua gestão a lista de demandas concorrentes e defina conjuntamente uma ordem rigorosa de prioridades.',
          category: 'Gestão de Carga',
          timeline: 'Semana 2'
        },
        {
          tag: 'Pausas Cognitivas',
          title: 'Implementação de Micropausas Ergonômicas',
          text: 'Faça pausas de 5 minutos a cada hora de trabalho em tela para descanso visual e relaxamento muscular.',
          category: 'Ergonomia NR-17',
          timeline: 'Diário'
        }
      ];
    }
    // Caso 2C: Baixa Autonomia e Microgestão
    else if (pilarB_pct < 50) {
      diagnosis = {
        title: '⚠️ Alerta de Atenção: Baixa Autonomia & Rigidez de Processos',
        quadrant: 'Restrição de Controle (Karasek)',
        summary: `Sua Sincronia é de ${synchronyIndex}%. A principal fonte de atrito é a restrição de autonomia e poder de decisão (${Math.round(pilarB_pct)}%), gerando frustração operacional e sensação de microgestão.`,
        severity: 'warning'
      };
      recommendations = [
        {
          tag: 'Autonomia Operacional',
          title: 'Ampliação da Margem de Escolha Metodológica',
          text: 'Proponha à sua liderança formatos de entrega baseados em objetivos e resultados (OKRs), conquistando maior liberdade sobre o método de execução.',
          category: 'NR-1 Item 1.5.4',
          timeline: 'Semana 2'
        },
        {
          tag: 'Recursos & Ferramentas',
          title: 'Auditoria de Gargalos Operacionais',
          text: 'Mapeie as ferramentas obsoletas ou processos burocráticos que consomem tempo indevido e solicite melhorias técnicas.',
          category: 'Eficiência de Processos',
          timeline: 'Semana 3'
        },
        {
          tag: 'Flexibilidade',
          title: 'Pactuação de Flexibilidade de Horários',
          text: 'Negocie maior flexibilidade de jornada ou pausas para compromissos essenciais, fortalecendo a relação de confiança mútua.',
          category: 'Cultura de Trabalho',
          timeline: 'Mês 1'
        }
      ];
    }
    // Caso 2D: Vulnerabilidade Geral Moderada
    else {
      diagnosis = {
        title: '⚠️ Atenção: Estado de Vulnerabilidade e Desajuste Moderado',
        quadrant: 'Atenção e Reajuste (GRO)',
        summary: `Sua pontuação de ${synchronyIndex}% revela sinais claros de estresse e atrito em múltiplos pilares. Requer ajustes preventivos na rotina e no alinhamento de expectativas antes que evolua para risco severo.`,
        severity: 'warning'
      };
      recommendations = [
        {
          tag: 'Organização de Rotina',
          title: 'Otimização de Rituais e Redução de Reuniões',
          text: 'Revise sua agenda semanal e elimine reuniões desnecessárias, criando espaço para trabalho estratégico e recuperação mental.',
          category: 'NR-1 Organização',
          timeline: 'Semana 1'
        },
        {
          tag: 'Clima & Relações',
          title: 'Fortalecimento do Diálogo com Pares',
          text: 'Estabeleça canais rápidos de colaboração para compartilhar dúvidas e reduzir a sensação de isolamento em projetos complexos.',
          category: 'Suporte Social',
          timeline: 'Semana 2'
        },
        {
          tag: 'Revisão de Metas',
          title: 'Check-in Trimestral de Metas Pessoais',
          text: 'Cruze os resultados do seu trabalho recente com suas aspirações de médio prazo para manter clareza de rumo e motivação intrínseca.',
          category: 'Alinhamento Estratégico',
          timeline: 'Mês 1'
        }
      ];
    }
  }

  // --- TIER 3: EXCELÊNCIA & ALTO FLUXO (Score >= 80) ---
  else if (synchronyIndex >= 80) {
    diagnosis = {
      title: '🌟 Zona de Fluxo: Alta Felicidade + Expectativas Alinhadas',
      quadrant: 'Fluxo Cósmico & Harmonia',
      summary: `Excelente sustentabilidade ocupacional (${synchronyIndex}%). Você desfruta de alto controle, suporte de liderança robusto, forte senso de realização e saúde plena preservada.`,
      severity: 'flow'
    };
    recommendations = [
      {
        tag: 'Sustentabilidade',
        title: 'Preservação de Hábitos de Alto Rendimento',
        text: 'Documente suas rotinas atuais de foco e relacionamento que sustentam este estado para mantê-las durante eventuais picos sazonais de demanda.',
        category: 'Preservação de Fluxo',
        timeline: 'Contínuo'
      },
      {
        tag: 'Mentoria & Apoio',
        title: 'Disseminação de Boas Práticas na Equipe',
        text: 'Seu clima psicossocial positivo pode ser compartilhado como catalisador de segurança psicológica para colegas de equipe com maior sobrecarga.',
        category: 'Liderança Compartilhada',
        timeline: 'Semana 2'
      },
      {
        tag: 'Inovação',
        title: 'Exploração de Novos Desafios de Alto Impacto',
        text: 'Aproveite seu momento de estabilidade emocional e autoconfiança para liderar projetos estratégicos ou inovações de maior complexidade.',
        category: 'Crescimento Acelerado',
        timeline: 'Mês 1'
      }
    ];
  }

  // --- TIER 4: ESTABILIDADE FUNCIONAL EQUILIBRADA (Score 65% - 79%) ---
  else {
    diagnosis = {
      title: '🛡️ Equilíbrio e Sincronia Funcional',
      quadrant: 'Zona de Estabilidade',
      summary: `Seu perfil indica sustentabilidade psicológica adequada no trabalho (${synchronyIndex}%), com níveis de demanda gerenciáveis e suporte interpessoal favorável.`,
      severity: 'balanced'
    };
    recommendations = [
      {
        tag: 'Gestão de Foco',
        title: 'Otimização de Rituais e Blocos de Trabalho',
        text: 'Estruture blocos protegidos de 90 minutos para trabalho focado sem reuniões, reduzindo a sensação de fragmentação mental ao longo do expediente.',
        category: 'NR-1 Organização',
        timeline: 'Semana 1'
      },
      {
        tag: 'Clima & Relações',
        title: 'Fortalecimento do Diálogo com Pares',
        text: 'Estabeleça canais rápidos de colaboração para compartilhar dúvidas e reduzir a sensação de isolamento em projetos complexos.',
        category: 'Suporte Social',
        timeline: 'Semana 2'
      },
      {
        tag: 'Revisão de Metas',
        title: 'Check-in Trimestral de Metas Pessoais',
        text: 'Cruze os resultados do seu trabalho recente com suas aspirações de médio prazo para manter clareza de rumo e motivação intrínseca.',
        category: 'Alinhamento Estratégico',
        timeline: 'Mês 1'
      }
    ];
  }

  // Benchmarking averages
  const pilarA_avg = 58;
  const pilarB_avg = 56;
  const pilarC_avg = 64;
  const pilarD_avg = 59;

  return {
    userScores: {
      pilarA_pct: Math.round(pilarA_pct),
      pilarB_pct: Math.round(pilarB_pct),
      pilarC_pct: Math.round(pilarC_pct),
      pilarD_pct: Math.round(pilarD_pct),
      synchronyIndex,
      happinessIndex,
      expectationIndex,
    },
    benchmarks: {
      pilarA_avg,
      pilarB_avg,
      pilarC_avg,
      pilarD_avg,
      pilarA_percentile: Math.min(99, Math.max(5, Math.round(pilarA_pct * 0.96))),
      pilarB_percentile: Math.min(99, Math.max(5, Math.round(pilarB_pct * 1.02))),
      pilarC_percentile: Math.min(99, Math.max(5, Math.round(pilarC_pct * 1.04))),
      pilarD_percentile: Math.min(99, Math.max(5, Math.round(pilarD_pct * 0.98))),
      happiness_percentile: Math.min(99, Math.max(5, Math.round(happinessIndex * 1.01))),
    },
    userPoint: {
      happiness: happinessIndex,
      expectation: expectationIndex,
      sector: metadata.sector,
      experience: metadata.experience,
      ageGroup: metadata.ageGroup || '25-34',
    },
    diagnosis,
    recommendations,
  };
}

function generateFallbackBenchmarks(sector) {
  return {
    totalEvaluations: 1420,
    sectorEvaluations: 310,
    globalAverages: {
      pilarA: 58,
      pilarB: 56,
      pilarC: 64,
      pilarD: 59,
      synchrony: 63,
    }
  };
}
