import os
from pydantic import BaseModel

class Settings(BaseModel):
    PROJECT_NAME: str = "NR1pro by Luciano API"
    VERSION: str = "2.0.0"
    API_V1_STR: str = "/api/v1"
    
    # SQLite by default for instant local execution, or PostgreSQL if DATABASE_URL is set
    DATABASE_URL: str = os.getenv(
        "DATABASE_URL", 
        "sqlite:///./mindwork_sync.db"
    )
    
    CORS_ORIGINS: list[str] = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://localhost:8080",
        "*"
    ]

settings = Settings()
