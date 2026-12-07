# Bitnology Solutions — Company Website & Admin Dashboard

Studio-grade company website and `/admin` operations console for **Bitnology Solutions** ("from bits to impact"), built with **React + TypeScript + Vite** and **Python FastAPI + SQLAlchemy 2.0**.

## Quick Start (Local Development)

### 1. Python Backend (`http://localhost:8000`)
```powershell
cd backend
python -m app.seed
python -m uvicorn app.main:app --reload --port 8000
```
Run automated tests:
```powershell
cd backend
python -m pytest -v
```

### 2. React Frontend (`http://localhost:5173`)
```powershell
cd frontend
npm install
npm run dev
```

### 3. Admin Login (`/admin`)
- **Admin**: `admin@bitnologysolutions.com` / `Bitnology@2026`
- **Editor**: `editor@bitnologysolutions.com` / `Editor@2026`
- **Viewer**: `viewer@bitnologysolutions.com` / `Viewer@2026`

## Docker Compose
```powershell
docker compose up --build
```
