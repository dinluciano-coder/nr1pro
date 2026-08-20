from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import Optional
from ..database import get_db
from ..models import Assessment
from ..schemas import BenchmarkingOverviewResponse, UniversePointSchema

router = APIRouter(prefix="", tags=["Benchmarking"])

@router.get("/benchmarking", response_model=BenchmarkingOverviewResponse)
def get_benchmarking_overview(
    sector: Optional[str] = Query(None, description="Filtrar métricas por setor"),
    db: Session = Depends(get_db)
):
    """
    Returns global statistics, sector breakdowns, and starfield universe points.
    """
    total_evaluations = db.query(func.count(Assessment.id)).scalar() or 0
    
    sector_count = 0
    if sector:
        sector_count = db.query(func.count(Assessment.id)).filter(Assessment.sector == sector).scalar() or 0

    avg_a = db.query(func.avg(Assessment.pilar_a_pct)).scalar() or 58.0
    avg_b = db.query(func.avg(Assessment.pilar_b_pct)).scalar() or 56.0
    avg_c = db.query(func.avg(Assessment.pilar_c_pct)).scalar() or 64.0
    avg_d = db.query(func.avg(Assessment.pilar_d_pct)).scalar() or 59.0
    avg_sync = db.query(func.avg(Assessment.synchrony_index)).scalar() or 62.0

    # Fetch star map points
    query = db.query(Assessment)
    if sector:
        query = query.filter(Assessment.sector == sector)
    records = query.order_by(Assessment.id.desc()).limit(150).all()

    points = [
        UniversePointSchema(
            id=f"anon-{rec.id}",
            happiness=rec.happiness_index,
            expectation=rec.expectation_index,
            sector=rec.sector,
            role=rec.experience,
            size=3.2,
        )
        for rec in records
    ]

    return BenchmarkingOverviewResponse(
        totalEvaluations=total_evaluations,
        sectorEvaluations=sector_count,
        globalAverages={
            "pilarA": round(float(avg_a), 1),
            "pilarB": round(float(avg_b), 1),
            "pilarC": round(float(avg_c), 1),
            "pilarD": round(float(avg_d), 1),
            "synchrony": round(float(avg_sync), 1),
        },
        universePoints=points,
    )
