export const PILLARS_INFO = {
  A: {
    id: 'A',
    name: 'Demandas e Carga Mental',
    nr1Ref: 'NR-1 Item 1.5.3 (GRO) - Cargas Cognitivas, Ritmo e Sobrecarga',
    color: '#f43f5e',
    glowColor: 'rgba(244, 63, 94, 0.4)',
    accentClass: 'text-rose-400 border-rose-500/30 bg-rose-500/10',
    description: 'Avalia o volume de trabalho, intensidade de ritmo, clareza de papéis e a capacidade de desconexão e recuperação neuropsíquica.'
  },
  B: {
    id: 'B',
    name: 'Autonomia, Controle & Recursos',
    nr1Ref: 'NR-1 Item 1.5.4 (GRO) - Organização do Trabalho e Tomada de Decisão',
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.4)',
    accentClass: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
    description: 'Mede o grau de liberdade de decisão, flexibilidade metodológica, voz ativa, adequação de recursos e flexibilidade de tempo.'
  },
  C: {
    id: 'C',
    name: 'Relacionamentos, Apoio & Segurança',
    nr1Ref: 'NR-1 Item 1.5.5 (GRO) - Clima Psicossocial, Suporte e Prevenção ao Assédio',
    color: '#8b5cf6',
    glowColor: 'rgba(139, 92, 246, 0.4)',
    accentClass: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
    description: 'Mapeia a segurança psicológica, suporte da liderança imediata, reconhecimento, transparência e ausência de hostilidade.'
  },
  D: {
    id: 'D',
    name: 'Expectativa, Propósito & Felicidade',
    nr1Ref: 'NR-1 / Fator Humano - Alinhamento Estratégico, Felicidade e Sustentabilidade de Vida',
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.4)',
    accentClass: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    description: 'Cruza a congruência entre trajetória real, projeções de carreira, utilidade do trabalho e harmonia entre vida e profissão.'
  }
};

export const QUESTIONS = [
  // --- PILAR A: DEMANDAS E CARGA MENTAL (4 QUESTÕES) ---
  {
    id: 'q1',
    pillar: 'A',
    title: 'Ritmo & Carga de Trabalho',
    question: 'Com que frequência você sente que o volume do seu trabalho exige um ritmo inatingível ou prazos irrealistas?',
    subtitle: 'Considere horas extras crônicas, acúmulo de urgências e pressão temporal constante.',
    type: 'scale',
    min: 1,
    max: 5,
    labels: {
      1: 'Raramente / Ritmo saudável e equilibrado',
      2: 'Ocasionalmente em picos normais',
      3: 'Moderado / Pressão constante semanal',
      4: 'Frequentemente intenso e acelerado',
      5: 'Constantemente inatingível / Sobrecarga diária'
    },
    emojis: ['🌿', '🌤️', '⚡', '🔥', '💥'],
    nr1Annotation: 'NR-1 GRO 1.5.3: Avaliação de estressores quantitativos de sobrecarga e risco ergonômico cognitivo.'
  },
  {
    id: 'q2',
    pillar: 'A',
    title: 'Desconexão & Recuperação Noturna',
    question: 'Você consegue se desligar mentalmente dos problemas do trabalho quando encerra seu expediente?',
    subtitle: 'Avalie a presença de insônia, ansiedade aos domingos ou necessidade de checar mensagens profissionais à noite.',
    type: 'scale',
    min: 1,
    max: 5,
    labels: {
      1: 'Nunca me desligo (Alerta crítico)',
      2: 'Raramente consigo me desligar',
      3: 'Às vezes me desligo / Parcial',
      4: 'Na maior parte do tempo consigo relaxar',
      5: 'Desligo completamente / Recuperação total'
    },
    emojis: ['🧠⚡', '📱', '🌗', '🧘', '🏖️'],
    nr1Annotation: 'NR-1 GRO: O déficit crônico de intervalo de recuperação psicofisiológica é o principal precursor de fadiga patológica.'
  },
  {
    id: 'q3',
    pillar: 'A',
    title: 'Sobrecarga Emocional & Interrupções',
    question: 'Com que frequência você lida com sobrecarga emocional, interrupções constantes ou exigência de atenção multitarefa?',
    subtitle: 'Avalie o cansaço por interrupções frequentes de chats/reuniões ou gestão de crises inesperadas.',
    type: 'scale',
    min: 1,
    max: 5,
    labels: {
      1: 'Raramente / Trabalho linear e calmo',
      2: 'Poucas interrupções',
      3: 'Interrupções moderadas',
      4: 'Frequente fragmentação de foco',
      5: 'Caos diário / Esgotamento por multitarefa'
    },
    emojis: ['🕊️', '🍃', '🔔', '🌪️', '🤯'],
    nr1Annotation: 'NR-1 GRO 1.5.3.2: Análise da fragmentação cognitiva e das demandas de regulação emocional no trabalho.'
  },
  {
    id: 'q4',
    pillar: 'A',
    title: 'Clareza de Papel & Diretrizes',
    question: 'Suas atribuições, prioridades e critérios de sucesso no trabalho são claros e livres de ordens conflitantes?',
    subtitle: 'Considere se você sabe exatamente o que é esperado de você ou se recebe metas contraditórias de diferentes líderes.',
    type: 'scale',
    min: 1,
    max: 5,
    labels: {
      1: 'Metas confusas / Conflito frequente de ordens',
      2: 'Pouca clareza / Prioridades instáveis',
      3: 'Razoavelmente claro',
      4: 'Bem definido e estruturado',
      5: 'Total clareza e transparência de papel'
    },
    emojis: ['🌫️', '❓', '🧭', '🎯', '✨'],
    nr1Annotation: 'NR-1 GRO: A ambiguidade de papéis é um fator de risco psicossocial primário que potencializa a ansiedade ocupacional.'
  },

  // --- PILAR B: AUTONOMIA, CONTROLE & RECURSOS (4 QUESTÕES) ---
  {
    id: 'q5',
    pillar: 'B',
    title: 'Autonomia & Controle de Processos',
    question: 'Quanto controle você tem sobre a forma, métodos e o ritmo em que executa suas tarefas?',
    subtitle: 'Considere a capacidade de priorizar sua própria esteira de entregas e propor abordagens inovadoras.',
    type: 'scale',
    min: 1,
    max: 5,
    labels: {
      1: 'Nenhum / Microgestão rígida',
      2: 'Baixo controle sobre métodos',
      3: 'Autonomia moderada em tarefas cotidianas',
      4: 'Alta autonomia e flexibilidade',
      5: 'Total liberdade e domínio sobre meu tempo'
    },
    emojis: ['🔒', '📋', '⚙️', '🚀', '👑'],
    nr1Annotation: 'NR-1 GRO 1.5.4: O controle sobre a tarefa é a barreira protetora mais sólida contra o desgaste da alta demanda (Karasek).'
  },
  {
    id: 'q6',
    pillar: 'B',
    title: 'Margem de Decisão & Voz Ativa',
    question: 'Quando ocorrem mudanças estruturais ou problemas operacionais, sua opinião é ouvida e considerada?',
    subtitle: 'Avalie se sua experiência é valorizada nas decisões ou se apenas imposições chegam de cima para baixo.',
    type: 'scale',
    min: 1,
    max: 5,
    labels: {
      1: 'Nunca ouvida / Decisões 100% impostas',
      2: 'Raramente consultada',
      3: 'Ouvida em questões menores',
      4: 'Frequentemente consultada e respeitada',
      5: 'Participação ativa nas decisões estratégicas'
    },
    emojis: ['🤐', '🗣️', '💬', '💡', '🏆'],
    nr1Annotation: 'NR-1 GRO: A participação nas decisões reforça a dignidade e a agência psicológica do trabalhador.'
  },
  {
    id: 'q7',
    pillar: 'B',
    title: 'Recursos, Ferramentas & Capacitação',
    question: 'Você tem à disposição ferramentas, capacitação e suporte técnico suficientes para realizar suas entregas com qualidade?',
    subtitle: 'Considere sistemas, equipamentos, treinamentos adequados e equipe suficiente.',
    type: 'scale',
    min: 1,
    max: 5,
    labels: {
      1: 'Recursos precários / Falta de tudo',
      2: 'Ferramentas deficientes e obsoletas',
      3: 'Recursos suficientes para o básico',
      4: 'Bons recursos e tecnologia estável',
      5: 'Excelente infraestrutura e capacitação contínua'
    },
    emojis: ['🏚️', '🛠️', '💻', '⚡', '💎'],
    nr1Annotation: 'NR-1 Item 1.5.4.4: Garantia de meios operacionais e condições ambientais compatíveis com a exigência das tarefas.'
  },
  {
    id: 'q8',
    pillar: 'B',
    title: 'Flexibilidade de Tempo & Gestão de Pausas',
    question: 'Você possui liberdade para fazer pequenas pausas necessárias ao longo do dia e flexibilizar seus horários em imprevistos?',
    subtitle: 'Avalie a rigidez no controle de minutos/pausas sanitárias e a flexibilidade para emergências pessoais.',
    type: 'scale',
    min: 1,
    max: 5,
    labels: {
      1: 'Controle punitivo e rígido de minutos',
      2: 'Baixa flexibilidade para pausas',
      3: 'Flexibilidade razoável em casos específicos',
      4: 'Boa flexibilidade e respeito aos limites',
      5: 'Total maturidade e gestão livre de pausas'
    },
    emojis: ['⏱️', '⛓️', '☕', '🌿', '🕊️'],
    nr1Annotation: 'NR-1 / NR-17: A autorregulação de pausas ergonômicas e cognitivas é mandatória para conservação da saúde mental.'
  },

  // --- PILAR C: RELACIONAMENTOS, APOIO & SEGURANÇA PSICOLÓGICA (4 QUESTÕES) ---
  {
    id: 'q9',
    pillar: 'C',
    title: 'Suporte & Empatia da Liderança',
    question: 'Em momentos de alta pressão ou quando surgem erros, sua liderança oferece orientação construtiva e suporte genuíno?',
    subtitle: 'Avalie se o foco da gestão é encontrar soluções colaborativas ou culpar indivíduos.',
    type: 'scale',
    min: 1,
    max: 5,
    labels: {
      1: 'Cultura de culpa / Abandono da liderança',
      2: 'Pouco apoio e postura defensiva',
      3: 'Apoio neutro / Apenas cobrança formal',
      4: 'Bom suporte e postura compreensiva',
      5: 'Liderança empática, protetora e incentivadora'
    },
    emojis: ['🌧️', '🛡️', '🤝', '💙', '🌟'],
    nr1Annotation: 'NR-1 GRO 1.5.5: O suporte da chefia imediata é o principal fator atenuante de absenteísmo e adoecimento ocupacional.'
  },
  {
    id: 'q10',
    pillar: 'C',
    title: 'Segurança Psicológica & Cooperação',
    question: 'Você se sente seguro para expressar dúvidas, discordâncias ou vulnerabilidades com seus pares sem medo de retaliação?',
    subtitle: 'Avalie se o clima da equipe é de cooperação mútua ou de competição predatória.',
    type: 'scale',
    min: 1,
    max: 5,
    labels: {
      1: 'Ambiente hostil / Medo de retaliação',
      2: 'Baixa confiança interpessoal',
      3: 'Relações profissionais neutras',
      4: 'Boa cooperação e respeito mútuo',
      5: 'Alta segurança psicológica e time muito unido'
    },
    emojis: ['🚧', '⚠️', '👥', '🤝', '🌈'],
    nr1Annotation: 'NR-1 GRO / Portaria MTP 4.219: Promoção de ambientes cooperativos e prevenção de comportamentos tóxicos/assédio.'
  },
  {
    id: 'q11',
    pillar: 'C',
    title: 'Reconhecimento & Ausência de Hostilidade',
    question: 'O seu esforço e contribuições são devidamente reconhecidos, e o ambiente é livre de fofocas, assédio ou condutas abusivas?',
    subtitle: 'Considere o reconhecimento formal/informal e a existência de um ambiente saudável e ético.',
    type: 'scale',
    min: 1,
    max: 5,
    labels: {
      1: 'Invisibilidade / Ambiente tóxico frequente',
      2: 'Pouco reconhecimento e desrespeito pontual',
      3: 'Reconhecimento apenas protocolar',
      4: 'Ambiente ético e bom reconhecimento',
      5: 'Cultura de valorização contínua e respeito absoluto'
    },
    emojis: ['🥀', '🧱', '🎖️', '👏', '⭐'],
    nr1Annotation: 'NR-1 / NR-17: A valorização do fator humano e integridade moral é direito fundamental no ambiente laboral.'
  },
  {
    id: 'q12',
    pillar: 'C',
    title: 'Transparência & Justiça de Tratamento',
    question: 'As decisões da empresa e critérios de avaliação, promoções e distribuição de tarefas são justos e transparentes?',
    subtitle: 'Considere se prevalece o mérito e a equidade ou o favorecimento arbitrário de pessoas.',
    type: 'scale',
    min: 1,
    max: 5,
    labels: {
      1: 'Total favoritismo e falta de transparência',
      2: 'Critérios obscuros e desiguais',
      3: 'Razoavelmente transparente',
      4: 'Critérios claros e boa justiça de distribuição',
      5: 'Transparência absoluta e equidade exemplar'
    },
    emojis: ['🎲', '🎭', '⚖️', '🔎', '💎'],
    nr1Annotation: 'Justiça Organizacional (Distributiva e Procedural): O senso de injustiça é um dos maiores gatilhos de estresse crônico.'
  },

  // --- PILAR D: EXPECTATIVA, PROPÓSITO & FELICIDADE (4 QUESTÕES) ---
  {
    id: 'q13',
    pillar: 'D',
    title: 'Trajetória vs. Expectativas',
    question: 'Onde você está hoje profissionalmente (desafios, remuneração e evolução) reflete o que você esperava há 2 anos?',
    subtitle: 'Considere se sua carreira está progredindo de acordo com seus planos e aspirações pessoais.',
    type: 'scale',
    min: 1,
    max: 5,
    labels: {
      1: 'Muito distante / Sensação de estagnação',
      2: 'Abaixo do esperado / Frustração',
      3: 'Parcialmente alinhado aos planos',
      4: 'Atende bem às minhas expectativas',
      5: 'Superou minhas metas e expectativas'
    },
    emojis: ['📉', '🧭', '⚖️', '📈', '✨'],
    nr1Annotation: 'Fator Humano: A frustração crônica de expectativas gera dissonância cognitiva e desengajamento progressivo.'
  },
  {
    id: 'q14',
    pillar: 'D',
    title: 'Conexão com Propósito de Vida',
    question: 'Quão conectado o seu trabalho atual está com seus valores e seu senso de utilidade e vocação pessoal?',
    subtitle: 'Considere se suas entregas geram orgulho ou se você opera apenas no piloto automático para pagar contas.',
    type: 'scale',
    min: 1,
    max: 5,
    labels: {
      1: 'Desconexão total / Apenas sobrevivência',
      2: 'Pouco significado e vazio de propósito',
      3: 'Significado moderado',
      4: 'Bem alinhado com meus princípios',
      5: 'Profunda vocação e propósito realizador'
    },
    emojis: ['🔌', '🌱', '💡', '💎', '🔥'],
    nr1Annotation: 'Fator Protetor: O senso de significado intrínseco amortece os impactos somáticos do estresse no organismo.'
  },
  {
    id: 'q15',
    pillar: 'D',
    title: 'Perspectiva de Futuro & Felicidade Geral',
    question: 'Ao olhar para os próximos 12 meses na sua trajetória atual, qual é o seu nível de entusiasmo e felicidade geral?',
    subtitle: 'Considere seu ânimo diário ao acordar para trabalhar e o otimismo com seu futuro profissional.',
    type: 'scale',
    min: 1,
    max: 5,
    labels: {
      1: 'Desânimo profundo / Vontade de sair imediatamente',
      2: 'Apreensão e baixo entusiasmo',
      3: 'Neutro / Um dia de cada vez',
      4: 'Animado e confiante no progresso',
      5: 'Extremamente entusiasmado e realizado'
    },
    emojis: ['🌧️', '⏳', '🌤️', '🚀', '💖'],
    nr1Annotation: 'Saúde Emocional: O otimismo prospectivo está diretamente correlacionado com a longevidade e equilíbrio psicossocial.'
  },
  {
    id: 'q16',
    pillar: 'D',
    title: 'Sustentabilidade de Vida & Saúde Pessoal',
    question: 'Sua rotina profissional permite manter hábitos saudáveis (sono de qualidade, exercícios, vida familiar e lazer)?',
    subtitle: 'Considere se o trabalho consome sua energia a ponto de prejudicar sua saúde física e relacionamentos pessoais.',
    type: 'scale',
    min: 1,
    max: 5,
    labels: {
      1: 'Prejuízo grave à saúde física e pessoal',
      2: 'Pouquíssimo tempo para vida pessoal',
      3: 'Equilíbrio instável / Sacrifícios frequentes',
      4: 'Bom equilíbrio na maior parte do tempo',
      5: 'Excelente integração e vida plena em todas as áreas'
    },
    emojis: ['⚠️', '🔋', '⚖️', '🥗', '🌟'],
    nr1Annotation: 'NR-1 GRO / Saúde Integral: A preservação do estilo de vida fora do trabalho é requisito para evitar o adoecimento crônico.'
  }
];

export const SECTORS = [
  'Tecnologia & Software',
  'Finanças & Bancário',
  'Saúde & Farmacêutica',
  'Marketing, Design & Criativo',
  'Indústria & Manufatura',
  'Consultoria & Serviços',
  'Educação & Academia',
  'Varejo & E-commerce',
  'Jurídico & Compliance',
  'Agronegócio & Energia',
  'Outro Setor'
];

export const EXPERIENCE_LEVELS = [
  'Estagiário / Trainee',
  'Assistente / Operacional',
  'Analista Júnior',
  'Analista Pleno',
  'Analista Sênior / Especialista',
  'Coordenador / Supervisor',
  'Gerente',
  'Diretor / C-Level / Sócio-Fundador'
];

export const AGE_GROUPS = [
  { value: '18-24', label: '18 a 24 anos (Início de carreira / Geração Z)', phase: 'Construção de Identidade & Alta Reatividade a Feedback' },
  { value: '25-34', label: '25 a 34 anos (Desenvolvimento & Consolidação)', phase: 'Pico de Ambição & Risco de Conflito Trabalho-Vida' },
  { value: '35-44', label: '35 a 44 anos (Maturidade & Liderança)', phase: 'Alta Carga de Responsabilidade & Gestão de Complexidade' },
  { value: '45-54', label: '45 a 54 anos (Plenitude & Consolidação Estratégica)', phase: 'Maior Resiliência & Foco em Estabilidade com Sentido' },
  { value: '55+', label: '55+ anos (Especialista Sênior / Mentoria & Legado)', phase: 'Sabedoria Acumulada, Mentoria & Proteção de Saúde' }
];

export const IDEAL_GRO_TARGETS = {
  pilarA: {
    target: 25,
    range: '20% - 30%',
    status: 'Demanda Controlada & Sustentável',
    idealDesc: 'Volume que permite reflexão estratégica, intervalos regulares de descanso, 0 horas extras crônicas e total desconexão após as 19h.'
  },
  pilarB: {
    target: 85,
    range: '80% - 95%',
    status: 'Alta Autonomia & Recursos',
    idealDesc: 'Poder de decisão sobre métodos e ritmo, voz ouvida em mudanças estruturais e ferramentas tecnológicas modernas sem retrabalho.'
  },
  pilarC: {
    target: 90,
    range: '85% - 100%',
    status: 'Máxima Segurança Psicológica',
    idealDesc: 'Liderança acolhedora e orientadora, tolerância construtiva ao erro pedagógico, equipe cooperativa e ausência total de assédio.'
  },
  pilarD: {
    target: 88,
    range: '80% - 95%',
    status: 'Propósito & Felicidade Harmônica',
    idealDesc: 'Trabalho com utilidade real para a sociedade, alinhamento com valores pessoais, entusiasmo com os próximos 12 meses e saúde física protegida.'
  },
  synchrony: {
    target: 88,
    range: '85% - 100%',
    status: 'Zona de Fluxo & Alta Sincronia',
    idealDesc: 'O estado da arte no GRO: alto rendimento sustentável sem desgaste patológico.'
  }
};
