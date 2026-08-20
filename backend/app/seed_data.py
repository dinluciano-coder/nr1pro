import random
from sqlalchemy.orm import Session
from .models import Assessment
from .algorithm import calculate_pillars

SECTORS = [
    "Tecnologia & Software",
    "Finanças & Bancário",
    "Saúde & Farmacêutica",
    "Marketing, Design & Criativo",
    "Indústria & Manufatura",
    "Consultoria & Serviços",
    "Educação & Academia",
    "Varejo & E-commerce",
    "Jurídico & Compliance",
]

EXPERIENCES = [
    "Estagiário / Trainee",
    "Assistente / Operacional",
    "Analista Júnior",
    "Analista Pleno",
    "Analista Sênior / Especialista",
    "Coordenador / Supervisor",
    "Gerente",
    "Diretor / C-Level / Sócio-Fundador",
]

AGE_GROUPS = ["18-24", "25-34", "35-44", "45-54", "55+"]

def seed_benchmark_data(db: Session, count: int = 150):
    """
    Seeds anonymous sample assessments to populate the NR1pro galaxy star map and percentiles.
    """
    existing_count = db.query(Assessment).count()
    if existing_count >= 50:
        return

    random.seed(42)
    records = []

    for i in range(count):
        answers = {}
        for q_num in range(1, 17):
            answers[f"q{q_num}"] = random.choices([1, 2, 3, 4, 5], weights=[0.1, 0.22, 0.36, 0.22, 0.1])[0]

        calc = calculate_pillars(answers)
        sector = random.choice(SECTORS)
        experience = random.choice(EXPERIENCES)
        age_group = random.choice(AGE_GROUPS)

        record = Assessment(
            q1=answers["q1"],
            q2=answers["q2"],
            q3=answers["q3"],
            q4=answers["q4"],
            q5=answers["q5"],
            q6=answers["q6"],
            q7=answers["q7"],
            q8=answers["q8"],
            q9=answers["q9"],
            q10=answers["q10"],
            q11=answers["q11"],
            q12=answers["q12"],
            q13=answers["q13"],
            q14=answers["q14"],
            q15=answers["q15"],
            q16=answers["q16"],
            pilar_a_pct=calc["pilar_a_pct"],
            pilar_b_pct=calc["pilar_b_pct"],
            pilar_c_pct=calc["pilar_c_pct"],
            pilar_d_pct=calc["pilar_d_pct"],
            synchrony_index=calc["synchrony_index"],
            happiness_index=calc["happiness_index"],
            expectation_index=calc["expectation_index"],
            sector=sector,
            experience=experience,
            age_group=age_group,
            diagnosis_quadrant="Amostragem Anônima NR1pro",
        )
        records.append(record)

    db.bulk_save_objects(records)
    db.commit()
    print(f"Successfully seeded {len(records)} anonymous NR1pro benchmark records.")
