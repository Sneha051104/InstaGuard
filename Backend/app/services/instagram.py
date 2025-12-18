import httpx

BASE_URL = "https://instagram-api-fast-reliable-data-scraper.p.rapidapi.com"
API_KEY = "508ece24eemsh4b59b4bb9fbdfbfp1ad7ffjsnfe7ac16a19df"   # <-- Put your real key here

HEADERS = {
    "x-rapidapi-key": API_KEY,
    "x-rapidapi-host": "instagram-api-fast-reliable-data-scraper.p.rapidapi.com"
}


# STEP 1: convert username → user_id
async def get_user_id(username: str):
    url = f"{BASE_URL}/user_id_by_username"
    params = {"username": username}

    async with httpx.AsyncClient() as client:
        res = await client.get(url, headers=HEADERS, params=params)

    if res.status_code != 200:
        raise ValueError("Failed to fetch user_id")

    data = res.json()
    user_id = data.get("user_id")

    if not user_id:
        raise ValueError("Invalid username or user not found")

    return user_id


# STEP 2: fetch full profile using user_id
async def get_profile(username: str):
    # First get user_id from username
    user_id = await get_user_id(username)

    url = f"{BASE_URL}/profile"
    params = {"user_id": user_id}

    async with httpx.AsyncClient() as client:
        res = await client.get(url, headers=HEADERS, params=params)

    if res.status_code != 200:
        raise ValueError("Failed to fetch profile data")

    data = res.json()

    # Normalize into your expected format
    return {
        "username": data.get("username", ""),
        "full_name": data.get("full_name", ""),
        "biography": data.get("biography", ""),
        "followers": data.get("followers", 0),
        "following": data.get("following", 0),
        "posts": data.get("posts_count", 0),
        "is_private": data.get("is_private", False),
        "is_verified": data.get("is_verified", False),
        "profile_pic_url": data.get("profile_pic_url", "")
    }
