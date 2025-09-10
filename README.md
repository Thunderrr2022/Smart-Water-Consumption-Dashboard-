# Smart Water Consumption Dashboard (MERN + FastAPI)

Minimal scaffold with runnable stubs:
- Express API (JWT-ready)
- FastAPI ML service (predict stub)
- Static React dashboard (CDN) with health checks

## Quick start

### Prerequisites
- Node.js 18+
- Python 3.10+

### Backend (Express)
```bash
cd backend
npm install
npm run dev
```

### ML Service (FastAPI)
```bash
cd ml-service
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8001
```

### Frontend (static)
Open `frontend/index.html` in a browser, or serve:
```bash
cd frontend
python -m http.server 5500
```

### Environment
Copy `.env.example` (or `env.example` if dotfiles are blocked) to `.env` in `backend/`.

## Structure
```
backend/
ml-service/
frontend/
```
