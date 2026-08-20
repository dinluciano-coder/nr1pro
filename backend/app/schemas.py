from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any

class AnswersSchema(BaseModel):
    # Pilar A: Demandas e Carga Mental (4 Questões)
    q1: int = Field(default=3, ge=1, le=5, description="Ritmo inatingível / Prazos (Pilar A)")
    q2: int = Field(default=3, ge=1, le=5, description="Desconexão e recuperação noturna (Pilar A)")
    q3: int = Field(default=3, ge=1, le=5, description="Sobrecarga emocional e interrupções (Pilar A)")
    q4: int = Field(default=3, ge=1, le=5, description="Clareza de papel e diretrizes (Pilar A)")
    
    # Pilar B: Autonomia, Controle & Recursos (4 Questões)
    q5: int = Field(default=3, ge=1, le=5, description="Autonomia e controle de processos (Pilar B)")
    q6: int = Field(default=3, ge=1, le=5, description="Margem de decisão e voz ativa (Pilar B)")
    q7: int = Field(default=3, ge=1, le=5, description="Recursos, ferramentas e capacitação (Pilar B)")
    q8: int = Field(default=3, ge=1, le=5, description="Flexibilidade de tempo e pausas (Pilar B)")
    
    # Pilar C: Relacionamentos, Apoio & Segurança Psicológica (4 Questões)
    q9: int = Field(default=3, ge=1, le=5, description="Suporte e empatia da liderança (Pilar C)")
    q10: int = Field(default=3, ge=1, le=5, description="Segurança psicológica e cooperação (Pilar C)")
    q11: int = Field(default=3, ge=1, le=5, description="Reconhecimento e ausência de hostilidade (Pilar C)")
    q12: int = Field(default=3, ge=1, le=5, description="Transparência e justiça distributiva (Pilar C)")
    
    # Pilar D: Expectativa, Propósito & Felicidade (4 Questões)
    q13: int = Field(default=3, ge=1, le=5, description="Trajetória profissional vs expectativas (Pilar D)")
    q14: int = Field(default=3, ge=1, le=5, description="Conexão com propósito de vida (Pilar D)")
    q15: int = Field(default=3, ge=1, le=5, description="Perspectiva de futuro e felicidade geral (Pilar D)")
    q16: int = Field(default=3, ge=1, le=5, description="Sustentabilidade de vida e saúde pessoal (Pilar D)")

class AssessmentCreateRequest(BaseModel):
    answers: AnswersSchema
    sector: Optional[str] = "Tecnologia & Software"
    experience: Optional[str] = "Analista Pleno"
    age_group: Optional[str] = "25-34"

class RecommendationItem(BaseModel):
    tag: str
    title: str
    text: str
    category: str
    timeline: str

class DiagnosisSchema(BaseModel):
    title: str
    quadrant: str
    summary: str
    severity: str # "critical", "warning", "flow", "balanced"

class UserScoresSchema(BaseModel):
    pilarA_pct: float
    pilarB_pct: float
    pilarC_pct: float
    pilarD_pct: float
    synchronyIndex: int
    happinessIndex: int
    expectationIndex: int

class BenchmarkStatsSchema(BaseModel):
    pilarA_avg: float
    pilarB_avg: float
    pilarC_avg: float
    pilarD_avg: float
    pilarA_percentile: float
    pilarB_percentile: float
    pilarC_percentile: float
    pilarD_percentile: float
    happiness_percentile: float

class UniversePointSchema(BaseModel):
    id: str
    happiness: float
    expectation: float
    sector: str
    role: Optional[str] = None
    size: Optional[float] = 3.0

class AssessmentResponse(BaseModel):
    id: Optional[int] = None
    userScores: UserScoresSchema
    benchmarks: BenchmarkStatsSchema
    userPoint: Dict[str, Any]
    universePoints: List[UniversePointSchema]
    diagnosis: DiagnosisSchema
    recommendations: List[RecommendationItem]

class BenchmarkingOverviewResponse(BaseModel):
    totalEvaluations: int
    sectorEvaluations: int
    globalAverages: Dict[str, float]
    universePoints: List[UniversePointSchema]
