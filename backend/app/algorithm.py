from sqlalchemy.orm import Session
from sqlalchemy import func
from .models import Assessment
from .schemas import (
    UserScoresSchema,
    DiagnosisSchema,
    RecommendationItem,
    BenchmarkStatsSchema,
)

def calculate_pillars(answers: dict):
    """
    Calculates the 4 pillars based on NR-1 Psychosocial Risk Mapping (GRO) across 16 questions (4x4 matrix).
    Returns raw and normalized percentage scores (0 - 100%).
    """
    def val(k, default=3):
        return float(answers.get(k, default) or default)

    # --- PILAR A: Demandas e Carga Mental (4 Questões: q1, q2, q3, q4) ---
    # q1: Ritmo inatingível (1-5, direct strain)
    # q2: Desconexão noturna (1-5, protective -> (6 - q2) is strain)
    # q3: Sobrecarga emocional/interrupções (1-5, direct strain)
    # q4: Clareza de papel (1-5, protective -> (6 - q4) is strain from ambiguity)
    q1 = val('q1')
    q2 = val('q2')
    q3 = val('q3')
    q4 = val('q4')
    pilar_a_raw = (q1 + (6.0 - q2) + q3 + (6.0 - q4)) / 4.0
    pilar_a_pct = min(100.0, max(0.0, ((pilar_a_raw - 1.0) / 4.0) * 100.0))

    # --- PILAR B: Autonomia, Controle & Recursos (4 Questões: q5, q6, q7, q8) ---
    # q5: Autonomia de processos e ritmo (1-5)
    # q6: Margem de decisão e voz ativa (1-5)
    # q7: Recursos, ferramentas e capacitação (1-5)
    # q8: Flexibilidade de tempo e pausas (1-5)
    q5 = val('q5')
    q6 = val('q6')
    q7 = val('q7')
    q8 = val('q8')
    pilar_b_raw = (q5 + q6 + q7 + q8) / 4.0
    pilar_b_pct = min(100.0, max(0.0, ((pilar_b_raw - 1.0) / 4.0) * 100.0))

    # --- PILAR C: Relacionamentos, Apoio & Segurança Psicológica (4 Questões: q9, q10, q11, q12) ---
    # q9: Suporte da chefia imediata (1-5)
    # q10: Segurança psicológica e cooperação (1-5)
    # q11: Reconhecimento e ausência de hostilidade (1-5)
    # q12: Transparência e justiça distributiva (1-5)
    q9 = val('q9')
    q10 = val('q10')
    q11 = val('q11')
    q12 = val('q12')
    pilar_c_raw = (q9 + q10 + q11 + q12) / 4.0
    pilar_c_pct = min(100.0, max(0.0, ((pilar_c_raw - 1.0) / 4.0) * 100.0))

    # --- PILAR D: Expectativa, Propósito & Felicidade (4 Questões: q13, q14, q15, q16) ---
    # q13: Trajetória profissional vs expectativas de 2 anos (1-5)
    # q14: Conexão com propósito de vida (1-5)
    # q15: Perspectiva de futuro e felicidade geral (1-5)
    # q16: Sustentabilidade de vida e saúde pessoal (1-5)
    q13 = val('q13')
    q14 = val('q14')
    q15 = val('q15')
    q16 = val('q16')
    pilar_d_raw = (q13 + q14 + q15 + q16) / 4.0
    pilar_d_pct = min(100.0, max(0.0, ((pilar_d_raw - 1.0) / 4.0) * 100.0))

    # Índice de Sincronia Profissional (0 - 100)
    strain_protection = 100.0 - pilar_a_pct
    synchrony_index = min(100, max(0, int(round(
        (strain_protection * 0.30) + 
        (pilar_b_pct * 0.25) + 
        (pilar_c_pct * 0.20) + 
        (pilar_d_pct * 0.25)
    ))))

    # Happiness & Expectation Indices for the Galaxy Map
    happiness_index = min(100, max(0, int(round(
        (pilar_c_pct * 0.35) + (pilar_d_pct * 0.45) + (strain_protection * 0.20)
    ))))
    expectation_index = int(round(pilar_d_pct))

    return {
        "pilar_a_pct": round(pilar_a_pct, 1),
        "pilar_b_pct": round(pilar_b_pct, 1),
        "pilar_c_pct": round(pilar_c_pct, 1),
        "pilar_d_pct": round(pilar_d_pct, 1),
        "synchrony_index": synchrony_index,
        "happiness_index": happiness_index,
        "expectation_index": expectation_index,
    }

def generate_diagnosis_and_advice(
    pilar_a_pct: float,
    pilar_b_pct: float,
    pilar_c_pct: float,
    pilar_d_pct: float,
    synchrony_index: int,
    happiness_index: int,
):
    """
    Comprehensive Hierarchical Diagnostic Engine for GRO / NR-1.
    """
    # =========================================================================
    # TIER 1: CRITICAL RISK / HEALTH ALERTS (Score < 45% or individual critical pillars)
    # =========================================================================
    if synchrony_index < 45 or (pilar_a_pct >= 70.0 and pilar_b_pct <= 45.0) or pilar_c_pct <= 35.0 or pilar_d_pct <= 35.0:
        
        # Case 1A: Karasek Burnout
        if pilar_a_pct >= 70.0 and pilar_b_pct <= 45.0:
            diagnosis = DiagnosisSchema(
                title="🚨 SINAL DE ALERTA CRÍTICO: Alto Risco de Burnout (Sobrecarga + Baixo Controle)",
                quadrant="Alto Risco Psicossocial (NR-1)",
                summary=f"ALERTA DE SAÚDE MENTAL: Sua Sincronia Geral é de apenas {synchrony_index}%. A sobrecarga mental crônica ({round(pilar_a_pct)}%) somada à baixa autonomia ({round(pilar_b_pct)}%) configura o padrão clássico de risco máximo de Burnout (Modelo Karasek). É indispensável intervenção no Gerenciamento de Riscos Ocupacionais (GRO).",
                severity="critical",
            )
            recommendations = [
                RecommendationItem(
                    tag="Ação Imediata NR-1",
                    title="Pactuação Imediata de Limites & Prioridades",
                    text="A NR-1 exige o controle de cargas cognitivas. Agende nas próximas 48h uma reunião com sua gestão para renegociar prazos e congelar entregas excedentes.",
                    category="NR-1 Item 1.5.3 (GRO)",
                    timeline="Imediato (48h)",
                ),
                RecommendationItem(
                    tag="Higiene de Recuperação",
                    title="Protocolo Rígido de Desconexão Noturna",
                    text="Desative todos os canais de mensagens e e-mails corporativos fora do horário. O esgotamento do sistema nervoso exige descanso sem alertas para evitar colapso biológico.",
                    category="Saúde Ocupacional",
                    timeline="Hoje mesmo",
                ),
                RecommendationItem(
                    tag="Apoio Especializado",
                    title="Avaliação de Saúde / Apoio Psicológico",
                    text="Procure suporte médico/psicológico para avaliar sintomas somáticos (insônia, taquicardia, exaustão emocional) e prevenir o afastamento por incapacidade.",
                    category="Suporte Clínico",
                    timeline="Semana 1",
                ),
            ]
        # Case 1B: Toxic Environment / Harassment / Isolation (Pilar C <= 35%)
        elif pilar_c_pct <= 35.0:
            diagnosis = DiagnosisSchema(
                title="🚨 ALERTA CRÍTICO: Insegurança Psicológica Severa & Clima Hostil",
                quadrant="Risco Interpessoal Grave (GRO)",
                summary=f"ALERTA DE SAÚDE MENTAL: Sua Sincronia é de {synchrony_index}% e seu suporte interpessoal é criticamente baixo ({round(pilar_c_pct)}%). O ambiente indica isolamento, medo de retaliação ou ausência de apoio da liderança, violando as diretrizes da NR-1 e Portaria MTP 4.219.",
                severity="critical",
            )
            recommendations = [
                RecommendationItem(
                    tag="Segurança & NR-1",
                    title="Ativação dos Canais de Compliance / RH / CIPA",
                    text="Situações de hostilidade, assédio ou abandono de liderança devem ser reportadas nos canais formais da empresa sob proteção do compliance da NR-1 / Portaria MTP 4.219.",
                    category="NR-1 Item 1.5.5 (Clima)",
                    timeline="Imediato (48h)",
                ),
                RecommendationItem(
                    tag="Rede de Apoio",
                    title="Construção de Alianças Protetoras",
                    text="Evite o isolamento total. Busque interlocução com colegas de confiança e mentores fora da área para validar percepções e proteger sua integridade emocional.",
                    category="Suporte Social",
                    timeline="Semana 1",
                ),
                RecommendationItem(
                    tag="Orientação Externa",
                    title="Orientação Especializada de Carreira e Saúde",
                    text="Consulte aconselhamento psicológico ou jurídico ocupacional para planejar seus próximos passos com segurança e resguardar seus direitos.",
                    category="Proteção Individual",
                    timeline="Próximos 15 dias",
                ),
            ]
        # Case 1C: Severe General Burnout / Existential Distress (Pilar D <= 35% or synchrony < 45%)
        else:
            diagnosis = DiagnosisSchema(
                title="🚨 ALERTA MÁXIMO: Vulnerabilidade Psicossocial Severa",
                quadrant="Emergência de Saúde Ocupacional (NR-1)",
                summary=f"Sua pontuação de {synchrony_index}% indica um estado crítico de esgotamento e desequilíbrio profundo entre o trabalho e sua saúde física/emocional. Este resultado exige atenção prioritária imediata para evitar adoecimento incapacitante.",
                severity="critical",
            )
            recommendations = [
                RecommendationItem(
                    tag="Intervenção Imediata",
                    title="Pausa Estratégica & Avaliação de Afastamento/Férias",
                    text="Com níveis de energia e saúde tão comprometidos, avalie com urgência a necessidade de dias de descanso, antecipação de férias ou licença médica para recomposição neuropsíquica.",
                    category="NR-1 GRO Emergência",
                    timeline="Imediato (24h - 48h)",
                ),
                RecommendationItem(
                    tag="Redução de Carga",
                    title="Redução Radical de Carga Extrínseca",
                    text="Corte imediatamente todas as atividades e demandas não essenciais. Foque estritamente no básico contratual enquanto recupera sua estabilidade biológica.",
                    category="Preservação de Saúde",
                    timeline="Semana 1",
                ),
                RecommendationItem(
                    tag="Plano de Mudança",
                    title="Reavaliação Estrutural de Carreira / PDI",
                    text="Um trabalho que consome sua saúde não é sustentável. Inicie um plano prático com apoio profissional para transição de projeto, área ou recolocação no mercado.",
                    category="PDI & Reposicionamento",
                    timeline="Mês 1",
                ),
            ]

    # =========================================================================
    # TIER 2: MODERATE RISK / WARNING & ADJUSTMENT (Score 45% - 64%)
    # =========================================================================
    elif synchrony_index < 65 or pilar_a_pct >= 60.0 or pilar_b_pct < 50.0 or pilar_c_pct < 55.0 or pilar_d_pct < 50.0:
        
        # Case 2A: Purpose Crisis & High Frustration
        if pilar_d_pct >= 65.0 and happiness_index <= 45:
            diagnosis = DiagnosisSchema(
                title="⚠️ Alerta de Atenção: Crise de Propósito & Desalinhamento de Carreira",
                quadrant="Dissonância de Expectativas",
                summary=f"Sua Sincronia geral é moderada ({synchrony_index}%), mas existe uma forte discrepância entre suas aspirações e a realidade da sua função atual, gerando desmotivação crônica e sensação de estagnação.",
                severity="warning",
            )
            recommendations = [
                RecommendationItem(
                    tag="Carreira & PDI",
                    title="Reestruturação do Plano de Desenvolvimento Individual",
                    text="Suas expectativas estão distantes da realidade atual. É o momento de buscar um Plano de Desenvolvimento Individual (PDI) ou reavaliar se a cultura atual atende aos seus objetivos.",
                    category="PDI Estratégico",
                    timeline="Próximos 15 dias",
                ),
                RecommendationItem(
                    tag="Diálogo de Alinhamento",
                    title="Conversa 1-on-1 de Calibração com a Liderança",
                    text="Agende uma conversa franca com sua gestão para revisitar os critérios de progressão e novos projetos que converjam com seus reais pontos fortes.",
                    category="Gestão de Expectativas",
                    timeline="Semana 2",
                ),
                RecommendationItem(
                    tag="Expansão de Competências",
                    title="Mapeamento de Competências do Futuro",
                    text="Identifique quais competências você deseja desenvolver e busque projetos transversais dentro ou fora da sua área de atuação imediata.",
                    category="Autodesenvolvimento",
                    timeline="Semana 3",
                ),
            ]
        # Case 2B: High Cognitive Overload but moderate control
        elif pilar_a_pct >= 60.0:
            diagnosis = DiagnosisSchema(
                title="⚠️ Alerta de Atenção: Carga Mental Elevada & Risco de Fadiga",
                quadrant="Sobrecarga em Alerta (GRO)",
                summary=f"Sua pontuação de {synchrony_index}% indica que as demandas e a fragmentação do ritmo diário estão em nível de risco ({round(pilar_a_pct)}%). Sem intervenção preventiva, o quadro pode evoluir para esgotamento crônico.",
                severity="warning",
            )
            recommendations = [
                RecommendationItem(
                    tag="Gestão de Foco",
                    title="Estruturação de Blocos Protegidos de Foco",
                    text="Bloqueie períodos diários de 90 minutos sem reuniões ou interrupções de chat para executar tarefas complexas sem estresse de alternância.",
                    category="NR-1 Organização",
                    timeline="Semana 1",
                ),
                RecommendationItem(
                    tag="Negociação de Prazos",
                    title="Realinhamento de Entregas com a Liderança",
                    text="Apresente para sua gestão a lista de demandas concorrentes e defina conjuntamente uma ordem rigorosa de prioridades.",
                    category="Gestão de Carga",
                    timeline="Semana 2",
                ),
                RecommendationItem(
                    tag="Pausas Cognitivas",
                    title="Implementação de Micropausas Ergonômicas",
                    text="Faça pausas de 5 minutos a cada hora de trabalho em tela para descanso visual e relaxamento muscular.",
                    category="Ergonomia NR-17",
                    timeline="Diário",
                ),
            ]
        # Case 2C: Autonomy deficit
        elif pilar_b_pct < 50.0:
            diagnosis = DiagnosisSchema(
                title="⚠️ Alerta de Atenção: Baixa Autonomia & Rigidez de Processos",
                quadrant="Restrição de Controle (Karasek)",
                summary=f"Sua Sincronia é de {synchrony_index}%. A principal fonte de atrito é a restrição de autonomia e poder de decisão ({round(pilar_b_pct)}%), gerando frustração operacional e sensação de microgestão.",
                severity="warning",
            )
            recommendations = [
                RecommendationItem(
                    tag="Autonomia Operacional",
                    title="Ampliação da Margem de Escolha Metodológica",
                    text="Proponha à sua liderança formatos de entrega baseados em objetivos e resultados (OKRs), conquistando maior liberdade sobre o método de execução.",
                    category="NR-1 Item 1.5.4",
                    timeline="Semana 2",
                ),
                RecommendationItem(
                    tag="Recursos & Ferramentas",
                    title="Auditoria de Gargalos Operacionais",
                    text="Mapeie as ferramentas obsoletas ou processos burocráticos que consomem tempo indevido e solicite melhorias técnicas.",
                    category="Eficiência de Processos",
                    timeline="Semana 3",
                ),
                RecommendationItem(
                    tag="Flexibilidade",
                    title="Pactuação de Flexibilidade de Horários",
                    text="Negocie maior flexibilidade de jornada ou pausas para compromissos essenciais, fortalecendo a relação de confiança mútua.",
                    category="Cultura de Trabalho",
                    timeline="Mês 1",
                ),
            ]
        # Case 2D: General Moderate Strain
        else:
            diagnosis = DiagnosisSchema(
                title="⚠️ Atenção: Estado de Vulnerabilidade e Desajuste Moderado",
                quadrant="Atenção e Reajuste (GRO)",
                summary=f"Sua pontuação de {synchrony_index}% revela sinais claros de estresse e atrito em múltiplos pilares. Requer ajustes preventivos na rotina e no alinhamento de expectativas antes que evolua para risco severo.",
                severity="warning",
            )
            recommendations = [
                RecommendationItem(
                    tag="Organização de Rotina",
                    title="Otimização de Rituais e Redução de Reuniões",
                    text="Revise sua agenda semanal e elimine reuniões desnecessárias, criando espaço para trabalho estratégico e recuperação mental.",
                    category="NR-1 Organização",
                    timeline="Semana 1",
                ),
                RecommendationItem(
                    tag="Clima & Relações",
                    title="Fortalecimento do Diálogo com Pares",
                    text="Estabeleça canais rápidos de colaboração para compartilhar dúvidas e reduzir a sensação de isolamento em projetos complexos.",
                    category="Suporte Social",
                    timeline="Semana 2",
                ),
                RecommendationItem(
                    tag="Revisão de Metas",
                    title="Check-in Trimestral de Metas Pessoais",
                    text="Cruze os resultados do seu trabalho recente com suas aspirações de médio prazo para manter clareza de rumo e motivação intrínseca.",
                    category="Alinhamento Estratégico",
                    timeline="Mês 1",
                ),
            ]

    # =========================================================================
    # TIER 3: FLOW ZONE & EXCELLENCE (Score >= 80)
    # =========================================================================
    elif synchrony_index >= 80:
        diagnosis = DiagnosisSchema(
            title="🌟 Zona de Fluxo: Alta Felicidade + Expectativas Alinhadas",
            quadrant="Fluxo Cósmico & Harmonia",
            summary=f"Excelente sustentabilidade ocupacional ({synchrony_index}%). Você desfruta de alto controle, suporte de liderança robusto, forte senso de realização e saúde plena preservada.",
            severity="flow",
        )
        recommendations = [
            RecommendationItem(
                tag="Sustentabilidade",
                title="Preservação de Hábitos de Alto Rendimento",
                text="Documente suas rotinas atuais de foco e relacionamento que sustentam este estado para mantê-las durante eventuais picos sazonais de demanda.",
                category="Preservação de Fluxo",
                timeline="Contínuo",
            ),
            RecommendationItem(
                tag="Mentoria & Apoio",
                title="Disseminação de Boas Práticas na Equipe",
                text="Seu clima psicossocial positivo pode ser compartilhado como catalisador de segurança psicológica para colegas de equipe com maior sobrecarga.",
                category="Liderança Compartilhada",
                timeline="Semana 2",
            ),
            RecommendationItem(
                tag="Inovação",
                title="Exploração de Novos Desafios de Alto Impacto",
                text="Aproveite seu momento de estabilidade emocional e autoconfiança para liderar projetos estratégicos ou inovações de maior complexidade.",
                category="Crescimento Acelerado",
                timeline="Mês 1",
            ),
        ]

    # =========================================================================
    # TIER 4: BALANCED FUNCTIONAL STABILITY (Score 65% - 79%)
    # =========================================================================
    else:
        diagnosis = DiagnosisSchema(
            title="🛡️ Equilíbrio e Sincronia Funcional",
            quadrant="Zona de Estabilidade",
            summary=f"Seu perfil indica sustentabilidade psicológica adequada no trabalho ({synchrony_index}%), com níveis de demanda gerenciáveis e suporte interpessoal favorável.",
            severity="balanced",
        )
        recommendations = [
            RecommendationItem(
                tag="Gestão de Foco",
                title="Otimização de Rituais e Blocos de Trabalho",
                text="Estruture blocos protegidos de 90 minutos para trabalho focado sem reuniões, reduzindo a sensação de fragmentação mental ao longo do expediente.",
                category="NR-1 Organização",
                timeline="Semana 1",
            ),
            RecommendationItem(
                tag="Clima & Relações",
                title="Fortalecimento do Diálogo com Pares",
                text="Estabeleça canais rápidos de colaboração para compartilhar dúvidas e reduzir a sensação de isolamento em projetos complexos.",
                category="Suporte Social",
                timeline="Semana 2",
            ),
            RecommendationItem(
                tag="Revisão de Metas",
                title="Check-in Trimestral de Metas Pessoais",
                text="Cruze os resultados do seu trabalho recente com suas aspirações de médio prazo para manter clareza de rumo e motivação intrínseca.",
                category="Alinhamento Estratégico",
                timeline="Mês 1",
            ),
        ]

    return diagnosis, recommendations

def calculate_percentiles_and_benchmarks(
    db: Session,
    pilar_a_pct: float,
    pilar_b_pct: float,
    pilar_c_pct: float,
    pilar_d_pct: float,
    happiness_index: int,
    sector: str = None,
):
    """
    Computes percentiles and averages against the database.
    Query logic: percentile = (count(x <= val) / total) * 100.
    """
    total_count = db.query(func.count(Assessment.id)).scalar() or 1
    
    # Global Averages
    avg_a = db.query(func.avg(Assessment.pilar_a_pct)).scalar() or 58.0
    avg_b = db.query(func.avg(Assessment.pilar_b_pct)).scalar() or 56.0
    avg_c = db.query(func.avg(Assessment.pilar_c_pct)).scalar() or 64.0
    avg_d = db.query(func.avg(Assessment.pilar_d_pct)).scalar() or 59.0

    # Percentiles
    count_a = db.query(func.count(Assessment.id)).filter(Assessment.pilar_a_pct <= pilar_a_pct).scalar() or 1
    count_b = db.query(func.count(Assessment.id)).filter(Assessment.pilar_b_pct <= pilar_b_pct).scalar() or 1
    count_c = db.query(func.count(Assessment.id)).filter(Assessment.pilar_c_pct <= pilar_c_pct).scalar() or 1
    count_d = db.query(func.count(Assessment.id)).filter(Assessment.pilar_d_pct <= pilar_d_pct).scalar() or 1
    count_hap = db.query(func.count(Assessment.id)).filter(Assessment.happiness_index <= happiness_index).scalar() or 1

    pct_a = min(99.0, max(1.0, (count_a / total_count) * 100.0))
    pct_b = min(99.0, max(1.0, (count_b / total_count) * 100.0))
    pct_c = min(99.0, max(1.0, (count_c / total_count) * 100.0))
    pct_d = min(99.0, max(1.0, (count_d / total_count) * 100.0))
    pct_hap = min(99.0, max(1.0, (count_hap / total_count) * 100.0))

    return BenchmarkStatsSchema(
        pilarA_avg=round(float(avg_a), 1),
        pilarB_avg=round(float(avg_b), 1),
        pilarC_avg=round(float(avg_c), 1),
        pilarD_avg=round(float(avg_d), 1),
        pilarA_percentile=round(pct_a, 1),
        pilarB_percentile=round(pct_b, 1),
        pilarC_percentile=round(pct_c, 1),
        pilarD_percentile=round(pct_d, 1),
        happiness_percentile=round(pct_hap, 1),
    )
