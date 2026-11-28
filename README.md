# ReWave Nexus AI

## AI-Powered Circular Textile Upcycling Platform

ReWave Nexus AI is an AI-enabled circular textile upcycling platform designed to help transform textile waste into valuable products while supporting rural women artisans. The project is structured as a modular full-stack application; machine-learning capabilities are integration points and must be backed by validated data and measured results before being presented as production-ready.

## Main Features

- AI-based fabric classification
- Textile label OCR
- ML-based upcycling recommendations
- Generative AI stitching assistant
- Artisan marketplace
- QR-based product traceability
- Sustainability analytics

## Technology Stack

| Area | Technology |
| --- | --- |
| Frontend | React, Vite |
| Backend | Python, FastAPI |
| Database | SQLite initially, SQLAlchemy |
| Deep learning | PyTorch, torchvision MobileNetV2 |
| Machine learning | scikit-learn |
| OCR | Tesseract, pytesseract |
| Generative AI | Gemini API (server-side integration) |
| Traceability | Python `qrcode` |
| Version control | Git and GitHub |

## Repository layout

```text
backend/
  app/
    api/v1/endpoints/       Versioned HTTP endpoints
    core/                   Settings and application configuration
    db/                     SQLAlchemy engine and session
    models/                 Persistence models
    schemas/                Request/response schemas
    services/               Vision, OCR, recommendations, Gemini, QR
  tests/
docs/
  ARCHITECTURE.md
frontend/
  src/
    components/             Shared UI
    features/               Domain-oriented UI modules
    services/               API clients and integrations
    hooks/
requirements.txt
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for component boundaries and data flow.

## Local development

### Prerequisites

- Node.js and npm compatible with the generated Vite scaffold.
- Python 3.10 or newer and pip.
- Tesseract OCR installed on the host if OCR is used. Set `TESSERACT_CMD` only when the executable is not on `PATH`.
- Git (and a GitHub remote, when publishing the repository).

### Configure environment

Copy `.env.example` to `.env` at the repository root. `frontend/.env.example` documents the frontend-specific Vite setting; copy it to `frontend/.env.local` if it needs to be customized. Never commit local environment files or put provider keys in frontend variables.

### Start the backend

From the repository root, create and activate a virtual environment, then install dependencies:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --app-dir backend --reload
```

The API health check is available at `http://127.0.0.1:8000/api/v1/health`; interactive API documentation is at `http://127.0.0.1:8000/docs`.

### Start the frontend

```powershell
cd frontend
npm install
npm run dev
```

The frontend reads `VITE_API_BASE_URL` (default: `http://localhost:8000/api/v1`). Only public configuration belongs in Vite environment variables; Vite values are bundled into browser code.

### Checks

```powershell
python -m pytest backend/tests
cd frontend
npm run lint
npm run build
```

## Configuration and data integrity

- Keep Gemini credentials in the backend environment (`GEMINI_API_KEY`); do not use a `VITE_` prefix for secrets.
- The default SQLite database is local and is excluded from Git.
- No dataset, trained weights, inference quality, or model evaluation results are included. Add datasets and model artifacts only with appropriate provenance, permissions, and validation.
- `MobileNetV2` is an intended model architecture, not a claim that a trained textile classifier is present.

## Project status

Under development. Integrations are modular scaffolding until implemented and validated with real, appropriately licensed data.