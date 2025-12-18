from sqlalchemy.orm import Session
from .models import AnalysisHistory
from datetime import datetime
import json

def save_analysis(db: Session, username: str, score: float, risk: str, reasons: list, profile: dict):
    rec = AnalysisHistory(
        username=username,
        score=int(score * 100),
        risk=risk,
        reasons="|".join(reasons),
        profile=profile,
        created_at=datetime.utcnow()
    )
    db.add(rec)
    db.commit()
    db.refresh(rec)
    return rec
