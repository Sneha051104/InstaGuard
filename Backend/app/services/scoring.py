import re
from typing import Tuple, List

def username_suspicious(username: str) -> bool:
    if not username:
        return False
    if re.search(r"\d{4,}", username):
        return True
    if username.count("_") > 3:
        return True
    if len(username) < 3:
        return True
    return False

def compute_score(profile: dict) -> Tuple[float, str, List[str]]:
    reasons = []
    score = 0.6  # neutral base

    if profile.get("profile_pic_url"):
        score += 0.08
    else:
        reasons.append("No profile picture")

    if profile.get("biography"):
        score += 0.05
    else:
        reasons.append("No biography")

    if profile.get("is_verified"):
        score += 0.15
        reasons.append("Verified account")

    f = profile.get("followers") or 0
    g = profile.get("following") or 0
    posts = profile.get("posts") or 0

    # Followers & posts heuristics
    if f < 50 and posts < 5:
        reasons.append("Low followers and few posts")
        score -= 0.2

    # follower/following ratio
    ratio = (f / g) if (g > 0) else (f if f>0 else 0)
    if g > 0:
        if ratio < 0.1:
            reasons.append("Very low follower-to-following ratio (possible bot/follow-for-follow)")
            score -= 0.15
        elif ratio > 100:
            score += 0.05

    if username_suspicious(profile.get("username", "")):
        reasons.append("Suspicious username pattern")
        score -= 0.1

    # clamp
    score = max(0.0, min(1.0, score))

    risk = "low" if score >= 0.7 else ("medium" if score >= 0.4 else "high")
    return score, risk, reasons
