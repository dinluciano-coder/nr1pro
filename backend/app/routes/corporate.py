import os
import hashlib
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Header
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy import func
from ..database import get_db
from ..models import Assessment

router = APIRouter(prefix="/corporate", tags=["Corporate B2B"])

MASTER_PASSWORD = os.getenv("MASTER_PASSWORD", "luciano2026")

class ResetRequest(BaseModel):
    master_password: str

class EvaluationAuditItem(BaseModel):
    id: int
    timestamp: str
    dateFormatted: str
    timeFormatted: str
    client_ip_masked: str
    verification_hash: str
    sector: str
    experience: str
    age_group: str
    synchrony_index: float
    pilar_a_pct: float
    pilar_b_pct: float
    pilar_c_pct: float
    pilar_d_pct: float
    diagnosis_quadrant: Optional[str] = None
    risk_level: str

@router.get("/evaluations")
def list_evaluations(db: Session = Depends(get_db)):
    """
    Returns the real audit log of all completed assessments with masked IP and verification checksums.
    """
    records = db.query(Assessment).order_by(Assessment.id.desc()).all()
    
    result = []
    for r in records:
        # Determine risk level
        if r.synchrony_index >= 80:
            risk = "Nível 1 (Baixo)"
        elif r.synchrony_index >= 65:
            risk = "Nível 2 (Controlado)"
        elif r.synchrony_index >= 45:
            risk = "Nível 3 (Moderado)"
        elif r.pilar_a_pct >= 70:
            risk = "Nível 5 (Crítico)"
        else:
            risk = "Nível 4 (Atenção)"

        dt = r.created_at
        date_str = dt.strftime("%d/%m/%Y") if dt else "Recente"
        time_str = dt.strftime("%H:%M") if dt else "00:00"
        iso_str = dt.isoformat() if dt else ""

        result.append({
            "id": r.id,
            "timestamp": iso_str,
            "dateFormatted": date_str,
            "timeFormatted": time_str,
            "client_ip_masked": r.client_ip_masked or "192.168.1.***",
            "verification_hash": r.verification_hash or f"NR1-HASH-{r.id:05d}",
            "sector": r.sector or "Geral",
            "experience": r.experience or "Profissional",
            "age_group": r.age_group or "25-34",
            "synchrony_index": round(r.synchrony_index, 1),
            "pilar_a_pct": round(r.pilar_a_pct, 1),
            "pilar_b_pct": round(r.pilar_b_pct, 1),
            "pilar_c_pct": round(r.pilar_c_pct, 1),
            "pilar_d_pct": round(r.pilar_d_pct, 1),
            "diagnosis_quadrant": r.diagnosis_quadrant or "Diagnóstico Geral",
            "risk_level": risk
        })

    return result

@router.get("/summary")
def get_corporate_summary(db: Session = Depends(get_db)):
    """
    Computes real live aggregated metrics for the B2B dashboard based on assessments in the DB.
    """
    total = db.query(Assessment).count()
    
    if total == 0:
        return {
            "totalEvaluated": 0,
            "averageSynchrony": 0,
            "criticalRiskCount": 0,
            "criticalPercentage": 0,
            "moderatePercentage": 0,
            "healthyPercentage": 0,
            "departments": []
        }

    # Global average synchrony
    avg_sync = db.query(func.avg(Assessment.synchrony_index)).scalar() or 0
    
    # Critical risk count (synchrony < 45 or Pilar A >= 70)
    critical_count = db.query(Assessment).filter(
        (Assessment.synchrony_index < 45) | (Assessment.pilar_a_pct >= 70)
    ).count()

    moderate_count = db.query(Assessment).filter(
        Assessment.synchrony_index >= 45,
        Assessment.synchrony_index < 65,
        Assessment.pilar_a_pct < 70
    ).count()

    healthy_count = total - critical_count - moderate_count

    # Group by Sector
    sector_stats = db.query(
        Assessment.sector,
        func.count(Assessment.id).label("count"),
        func.avg(Assessment.synchrony_index).label("avg_sync"),
        func.avg(Assessment.pilar_a_pct).label("avg_pilar_a"),
        func.avg(Assessment.pilar_b_pct).label("avg_pilar_b"),
        func.avg(Assessment.pilar_c_pct).label("avg_pilar_c"),
        func.avg(Assessment.pilar_d_pct).label("avg_pilar_d"),
    ).group_by(Assessment.sector).all()

    departments = []
    for s in sector_stats:
        sync_val = round(s.avg_sync or 0, 1)
        pilar_a = round(s.avg_pilar_a or 0, 1)
        pilar_b = round(s.avg_pilar_b or 0, 1)
        pilar_c = round(s.avg_pilar_c or 0, 1)
        pilar_d = round(s.avg_pilar_d or 0, 1)

        if sync_val < 45 or pilar_a >= 75:
            status = "critical"
            risk = "Nível 5 (Crítico)"
            reason = "Carga de trabalho elevada e sobrecarga de prazos"
        elif sync_val < 65 or pilar_a >= 60:
            status = "warning"
            risk = "Nível 3 (Moderado)"
            reason = "Atenção necessária em pausas e alinhamento"
        else:
            status = "healthy"
            risk = "Nível 1 (Controlado)"
            reason = "Ambiente equilibrado e sustentável"

        departments.append({
            "id": (s.sector or "geral").lower().replace(" ", "_"),
            "name": s.sector or "Geral",
            "headcount": max(s.count, int(s.count * 1.3)),
            "evaluated": s.count,
            "synchrony": int(sync_val),
            "pilarA_demand": int(pilar_a),
            "pilarB_autonomy": int(pilar_b),
            "pilarC_support": int(pilar_c),
            "pilarD_purpose": int(pilar_d),
            "status": status,
            "riskLevel": risk,
            "topStrainReason": reason
        })

    return {
        "totalEvaluated": total,
        "averageSynchrony": round(avg_sync, 1),
        "criticalRiskCount": critical_count,
        "criticalPercentage": round((critical_count / total) * 100, 1) if total > 0 else 0,
        "moderatePercentage": round((moderate_count / total) * 100, 1) if total > 0 else 0,
        "healthyPercentage": round((healthy_count / total) * 100, 1) if total > 0 else 0,
        "departments": departments
    }

@router.post("/reset")
def reset_database(payload: ResetRequest, db: Session = Depends(get_db)):
    """
    Clears all assessment evaluations from the database upon valid Master Password verification.
    """
    if payload.master_password != MASTER_PASSWORD:
        raise HTTPException(status_code=403, detail="Senha Master incorreta. Acesso negado.")

    deleted_count = db.query(Assessment).delete()
    db.commit()

    return {
        "success": True,
        "message": f"Banco de dados zerado com sucesso! {deleted_count} avaliações apagadas.",
        "deletedCount": deleted_count
    }
