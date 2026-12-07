# Bitnology Solutions — Company Website & Admin Dashboard

Modern single-page portfolio website and `/admin` operations console for **Bitnology Solutions** (*"Intelligent Automation & Custom Software"*), built with **React 18 + TypeScript + Vite + Tailwind CSS v4** and **Python FastAPI + SQLAlchemy 2.0**.

## Key Features
- **Single-Page Smooth Scrolling**: Smooth anchor navigation (`#home`, `#services`, `#work`, `#about`, `#faq`, `#contact`) powered by `lenis` and `framer-motion` with automatic active-tab highlighting.
- **Interactive Hero & Before → After Flow**: Visual automation flow with animated data pulses and light/dark theme support.
- **Case Studies & FAQ**: Filterable project showcase with interactive modal popups and a 6-item FAQ accordion.
- **Low-Friction Contact & Direct Channels**: 5-field inquiry form connected to `/api/v1/contact`, plus 1-click email copy (`bitnology01@gmail.com`) and WhatsApp quick-chat links.
- **Admin Console (`/admin`)**: Role-based dashboard (`Admin`, `Editor`, `Viewer`) for managing leads, case studies, services, and analytics.

## Quick Start (Local Development)

### 1. Python Backend (`http://localhost:8000`)
```powershell
cd backend
python -m app.seed
python -m uvicorn app.main:app --reload --port 8000
```

### 2. React Frontend (`http://localhost:5173`)
```powershell
cd frontend
npm install
npm run dev
```

### 3. Production Build (Frontend)
```powershell
cd frontend
npm run build
```

## Docker Compose
```powershell
docker compose up --build
```
