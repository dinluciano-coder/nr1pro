import hashlib
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Assessment
from ..schemas import (
    AssessmentCreateRequest,
    AssessmentResponse,
    UserScoresSchema,
    UniversePointSchema,
)
from ..algorithm import (
    calculate_pillars,
    generate_diagnosis_and_advice,
    calculate_percentiles_and_benchmarks,
)

router = APIRouter(prefix="", tags=["Assessment"])

def mask_ip(ip: str) -> str:
    if not ip:
        return "192.168.1.***"
    parts = ip.split(".")
    if len(parts) == 4:
        return f"{parts[0]}.{parts[1]}.{parts[2]}.***"
    return f"{ip[:8]}***"

@router.post("/assess", response_model=AssessmentResponse)
def submit_assessment(payload: AssessmentCreateRequest, request: Request, db: Session = Depends(get_db)):
    """
    Submits user answers (16 NR-1 questions), calculates GRO risk pillars, creates an anonymous record with masked IP and verification hash,
    and returns personalized diagnosis, advice, and benchmarking percentiles.
    """
    answers_dict = payload.answers.model_dump()

    # 1. Calculate Pillars and Composite Indices
    calc = calculate_pillars(answers_dict)

    # 2. Cross-Analysis Diagnosis and Action Plan
    diagnosis, recommendations = generate_diagnosis_and_advice(
        pilar_a_pct=calc["pilar_a_pct"],
        pilar_b_pct=calc["pilar_b_pct"],
        pilar_c_pct=calc["pilar_c_pct"],
        pilar_d_pct=calc["pilar_d_pct"],
        synchrony_index=calc["synchrony_index"],
        happiness_index=calc["happiness_index"],
    )

    # 3. Calculate Dynamic Percentiles vs DB
    benchmarks = calculate_percentiles_and_benchmarks(
        db=db,
        pilar_a_pct=calc["pilar_a_pct"],
        pilar_b_pct=calc["pilar_b_pct"],
        pilar_c_pct=calc["pilar_c_pct"],
        pilar_d_pct=calc["pilar_d_pct"],
        happiness_index=calc["happiness_index"],
        sector=payload.sector,
    )

    # 4. Extract and Mask Client IP for LGPD-compliant audit validation
    client_ip = request.client.host if request.client else "192.168.1.111"
    masked_ip = mask_ip(client_ip)

    # Compute tamper-proof SHA-256 verification hash
    raw_signature = f"{masked_ip}-{calc['synchrony_index']}-{payload.sector}-{str(answers_dict)}"
    verification_hash = f"NR1-{hashlib.sha256(raw_signature.encode('utf-8')).hexdigest()[:12].upper()}"

    # 5. Save Anonymous Record into DB
    new_assessment = Assessment(
        q1=answers_dict.get("q1", 3),
        q2=answers_dict.get("q2", 3),
        q3=answers_dict.get("q3", 3),
        q4=answers_dict.get("q4", 3),
        q5=answers_dict.get("q5", 3),
        q6=answers_dict.get("q6", 3),
        q7=answers_dict.get("q7", 3),
        q8=answers_dict.get("q8", 3),
        q9=answers_dict.get("q9", 3),
        q10=answers_dict.get("q10", 3),
        q11=answers_dict.get("q11", 3),
        q12=answers_dict.get("q12", 3),
        q13=answers_dict.get("q13", 3),
        q14=answers_dict.get("q14", 3),
        q15=answers_dict.get("q15", 3),
        q16=answers_dict.get("q16", 3),
        pilar_a_pct=calc["pilar_a_pct"],
        pilar_b_pct=calc["pilar_b_pct"],
        pilar_c_pct=calc["pilar_c_pct"],
        pilar_d_pct=calc["pilar_d_pct"],
        synchrony_index=calc["synchrony_index"],
        happiness_index=calc["happiness_index"],
        expectation_index=calc["expectation_index"],
        sector=payload.sector or "Geral",
        experience=payload.experience or "Analista Pleno",
        age_group=payload.age_group or "25-34",
        diagnosis_quadrant=diagnosis.quadrant,
        client_ip_masked=masked_ip,
        verification_hash=verification_hash,
    )
    db.add(new_assessment)
    db.commit()
    db.refresh(new_assessment)

    # 6. Fetch sample universe points for the Star Map (up to 140 anonymous points)
    sample_records = db.query(Assessment).order_by(Assessment.id.desc()).limit(140).all()
    universe_points = [
        UniversePointSchema(
            id=f"anon-{rec.id}",
            happiness=rec.happiness_index,
            expectation=rec.expectation_index,
            sector=rec.sector,
            role=rec.experience,
            size=3.0,
        )
        for rec in sample_records
    ]

    return AssessmentResponse(
        id=new_assessment.id,
        userScores=UserScoresSchema(
            pilarA_pct=calc["pilar_a_pct"],
            pilarB_pct=calc["pilar_b_pct"],
            pilarC_pct=calc["pilar_c_pct"],
            pilarD_pct=calc["pilar_d_pct"],
            synchronyIndex=calc["synchrony_index"],
            happinessIndex=calc["happiness_index"],
            expectationIndex=calc["expectation_index"],
        ),
        benchmarks=benchmarks,
        userPoint={
            "happiness": calc["happiness_index"],
            "expectation": calc["expectation_index"],
            "sector": payload.sector,
            "experience": payload.experience,
            "ageGroup": payload.age_group,
        },
        universePoints=universe_points,
        diagnosis=diagnosis,
        recommendations=recommendations,
    )
