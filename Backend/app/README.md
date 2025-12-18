# Insta Analyzer Backend

## Setup (local)

1. Create & activate virtualenv
   - Windows (PowerShell):
     python -m venv .venv
     .\.venv\Scripts\Activate.ps1
   - Mac/Linux:
     python -m venv .venv
     source .venv/bin/activate

2. Install:
   pip install -r requirements.txt

3. Copy `.env.example` to `.env` and update if needed.

4. Run server:
   cd insta-analyzer-backend
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

5. Open docs:
   http://127.0.0.1:8000/docs

## Notes
- Scraping Instagram HTML is brittle. For production use the official Instagram Graph API.
- Add rate limiting and caching in production.
