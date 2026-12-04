# abhijit

Full-stack app: **Next.js (React + JavaScript)** frontend, **Python FastAPI** backend, **PostgreSQL** database.

```
abhijit/
├── frontend/          Next.js app (App Router, JavaScript)
├── backend/           FastAPI app
│   ├── app/           main.py, config, database, models, routers/
│   ├── alembic/       database migrations
│   └── tests/         pytest tests
└── docker-compose.yml PostgreSQL for local development
```

## Getting started

### 1. Database

```bash
docker compose up -d db
```

### 2. Backend (http://localhost:8000, API docs at /docs)

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
alembic upgrade head
uvicorn app.main:app --reload
```

### 3. Frontend (http://localhost:3000)

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

## Deploying

See [DEPLOY.md](DEPLOY.md): Vercel (frontend), Render (backend), Neon (PostgreSQL).

## Tests

```bash
cd backend && pytest
```
