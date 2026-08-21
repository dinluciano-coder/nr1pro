import datetime
from sqlalchemy import Column, Integer, Float, String, DateTime, Text
from .database import Base

class Assessment(Base):
    __tablename__ = "avaliacoes"

    id = Column(Integer, primary_key=True, index=True)
    
    # 16 Raw answers (1 - 5) - 4x4 Matrix
    # Pilar A
    q1 = Column(Integer, default=3, nullable=False)
    q2 = Column(Integer, default=3, nullable=False)
    q3 = Column(Integer, default=3, nullable=False)
    q4 = Column(Integer, default=3, nullable=False)
    
    # Pilar B
    q5 = Column(Integer, default=3, nullable=False)
    q6 = Column(Integer, default=3, nullable=False)
    q7 = Column(Integer, default=3, nullable=False)
    q8 = Column(Integer, default=3, nullable=False)
    
    # Pilar C
    q9 = Column(Integer, default=3, nullable=False)
    q10 = Column(Integer, default=3, nullable=False)
    q11 = Column(Integer, default=3, nullable=False)
    q12 = Column(Integer, default=3, nullable=False)
    
    # Pilar D
    q13 = Column(Integer, default=3, nullable=False)
    q14 = Column(Integer, default=3, nullable=False)
    q15 = Column(Integer, default=3, nullable=False)
    q16 = Column(Integer, default=3, nullable=False)
    
    # Calculated Pillar Percentages (0 - 100%)
    pilar_a_pct = Column(Float, nullable=False) # Carga Mental
    pilar_b_pct = Column(Float, nullable=False) # Autonomia & Recursos
    pilar_c_pct = Column(Float, nullable=False) # Relacionamentos & Apoio
    pilar_d_pct = Column(Float, nullable=False) # Expectativa, Propósito & Vida
    
    # Composite Indices (0 - 100)
    synchrony_index = Column(Float, nullable=False)
    happiness_index = Column(Float, nullable=False)
    expectation_index = Column(Float, nullable=False)
    
    # Metadata (Anonymized)
    sector = Column(String(100), index=True, default="Geral")
    experience = Column(String(100), default="Analista Pleno")
    age_group = Column(String(50), default="25-34")
    
    # Diagnosis summary & Audit Verification (LGPD Masked)
    diagnosis_quadrant = Column(String(100), nullable=True)
    client_ip_masked = Column(String(50), nullable=True)
    verification_hash = Column(String(64), nullable=True)
    
    created_at = Column(DateTime, default=datetime.datetime.utcnow, index=True)
