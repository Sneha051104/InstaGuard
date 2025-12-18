from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .api.routes_analyze import router as analyze_router
from .db import session as db_session
from .config import settings
from pydantic import BaseModel
import instaloader

app = FastAPI(title="Instagram Profile Analyzer", version="1.0")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Change in production to allowed domains
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
)

# Include existing analyze router if you have other routes
app.include_router(analyze_router)

# Instaloader instance
L = instaloader.Instaloader()

# Request model for quick analysis
class ProfileRequest(BaseModel):
    username: str

# New /analyze/ endpoint (Instaloader-based)
@app.post("/analyze/")
def analyze_profile(data: ProfileRequest):
    username = data.username
    try:
        profile = instaloader.Profile.from_username(L.context, username)

        followers = profile.followers
        following = profile.followees
        posts = profile.mediacount
        is_verified = profile.is_verified

        # Simple logic to mark REAL/FAKE/SUSPICIOUS
        if followers > 1000 and posts > 10:
            status = "REAL"
        elif followers < 100 and posts == 0:
            status = "FAKE"
        else:
            status = "SUSPICIOUS"

        return {
            "username": username,
            "followers": followers,
            "following": following,
            "posts": posts,
            "is_verified": is_verified,
            "status": status
        }

    except Exception as e:
        raise HTTPException(status_code=400, detail="Could not fetch profile. Maybe username is invalid or private.")

# Startup event to initialize DB
@app.on_event("startup")
def startup_event():
    db_session.init_db()

# Root endpoint
@app.get("/")
def root():
    return {"message": "Instagram Profile Analyzer API is running 🚀"}
