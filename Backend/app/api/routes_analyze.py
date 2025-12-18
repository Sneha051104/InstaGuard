from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from ..schemas import AnalyzeRequest, AnalyzeResponse, ProfileSummary
from ..services.instagram import get_profile
from ..services.scoring import compute_score
from ..db import crud, session as db_session

router = APIRouter(tags=["Analysis"], prefix="/analyze")

def get_db():
    db = db_session.SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/", response_model=AnalyzeResponse)
async def analyze(req: AnalyzeRequest, db: Session = Depends(get_db)):
    username = req.username.strip().lstrip("@")

    if not username:
        raise HTTPException(status_code=400, detail="username is required")

    # Fetch Instagram profile
    try:
        profile = await get_profile(username)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

    # Compute risk score
    score, risk, reasons = compute_score(profile)

    # Save to DB (ignore errors)
    try:
        crud.save_analysis(db, username, score, risk, reasons, profile)
    except Exception:
        pass

    summary = ProfileSummary(**profile)

    return AnalyzeResponse(
        ok=True,
        score=score,
        risk=risk,
        reasons=reasons,
        profile=summary
    )
