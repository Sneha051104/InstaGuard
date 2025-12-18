import re

def clean_username(username: str) -> str:
    if not username:
        return ""
    return re.sub(r"[^0-9A-Za-z._]", "", username).lstrip("@")
