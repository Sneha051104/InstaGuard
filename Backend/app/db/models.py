from sqlalchemy import Column, Integer, String, DateTime, JSON
from datetime import datetime
from .base import Base

class AnalysisHistory(Base):
    __tablename__ = "analysis_history"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, index=True)
    score = Column(Integer)  # store score*100
    risk = Column(String)
    reasons = Column(String)  # pipe-separated reasons
    profile = Column(JSON)
    created_at = Column(DateTime, default=datetime.utcnow)
