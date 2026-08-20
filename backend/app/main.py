from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from contextlib import asynccontextmanager

from .config import settings
from .database import engine, Base, SessionLocal
from .seed_data import seed_benchmark_data
from .routes.assessment import router as assessment_router
from .routes.benchmarking import router as benchmarking_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Create tables and seed initial benchmark data
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_benchmark_data(db)
    finally:
        db.close()
    yield
    # Shutdown logic

app = FastAPI(
    title="NR1pro by Luciano API",
    version="2.0.0",
    description="API Especialista de Autoavaliação de Riscos Psicossociais NR-1 GRO & Sincronia Profissional",
    lifespan=lifespan
)

# Network Compression Middleware (reduces payload by up to 75% on LAN)
app.add_middleware(GZipMiddleware, minimum_size=500)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routes
app.include_router(assessment_router, prefix=settings.API_V1_STR)
app.include_router(benchmarking_router, prefix=settings.API_V1_STR)

@app.get("/")
def root():
    return {
        "message": "NR1pro by Luciano API is running",
        "docs": "/docs",
        "version": "2.0.0",
        "compliance": "NR-1 GRO (Portaria MTP 4.219 / CLT)"
    }

@app.get("/api/v1/health")
def health_check():
    return {"status": "healthy", "service": "NR1pro by Luciano"}
