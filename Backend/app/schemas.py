from pydantic import BaseModel, Field
from typing import Optional, Dict, Any, List

class AnalyzeRequest(BaseModel):
    username: str = Field(..., example="cristiano")

class ProfileSummary(BaseModel):
    username: str
    full_name: Optional[str] = None
    biography: Optional[str] = None
    is_private: bool = False
    is_verified: bool = False
    followers: Optional[int] = None
    following: Optional[int] = None
    posts: Optional[int] = None
    profile_pic_url: Optional[str] = None

class AnalyzeResponse(BaseModel):
    ok: bool
    score: float
    risk: str
    reasons: List[str]
    profile: ProfileSummary
