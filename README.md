# Combat Awareness Simulator (MVP)

Simulation-only training app for combat awareness, planning, and action integration.

Quick start (Windows PowerShell):

Backend:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r backend/requirements.txt
uvicorn backend.app.main:app --reload --port 8000
```

Frontend:

```powershell
cd frontend
npm install
npm run dev
```

Run tests:

```powershell
# in the project root after activating .venv
pip install pytest
pytest -q
```

License: MIT
