# ReWave Nexus AI architecture

## Goals and boundaries

The application separates the browser experience, HTTP/API layer, persistence, and AI/ML integrations. The first persistence target is local SQLite behind SQLAlchemy so that a later database change does not require coupling database details to domain services.

The current repository is a development scaffold, not a deployed product. In particular, it does not contain a textile dataset, trained weights, model evaluation, or production-ready AI integrations. Components in the AI service areas should be implemented behind small interfaces and validated with real, appropriately licensed data.

## System context

```text
Browser
  React + Vite
       | JSON over HTTP; VITE_API_BASE_URL
       v
FastAPI (/api/v1)
  |-- domain endpoints and schemas
  |-- SQLAlchemy session -> SQLite (initial local store)
  |-- vision service -> PyTorch / torchvision MobileNetV2
  |-- recommendation service -> scikit-learn
  |-- OCR service -> Tesseract via pytesseract
  |-- generative service -> Gemini API (server-side credential)
  `-- traceability service -> qrcode
```

External integrations should be called only by backend services. The browser must never receive Gemini credentials or other server secrets. API inputs such as uploaded images and OCR text require size/type validation and appropriate error handling before processing.

## Backend module responsibilities

| Module | Responsibility |
| --- | --- |
| `app/api/v1/endpoints` | Versioned HTTP routes; translate HTTP input/output to schemas and services. |
| `app/core` | Environment-backed settings and cross-cutting configuration. |
| `app/db` | SQLAlchemy base, engine, and session construction. |
| `app/models` | Persistence entities and relationships. |
| `app/schemas` | Validated request/response data contracts. |
| `app/services/vision` | Image preprocessing and MobileNetV2 inference; no model is supplied yet. |
| `app/services/ocr` | Tesseract invocation and normalized text extraction. |
| `app/services/recommendations` | Recommendation logic and scikit-learn model lifecycle. |
| `app/services/generative_ai` | Gemini client and prompt/response boundary. |
| `app/services/traceability` | QR payload construction and QR image generation. |

`app/main.py` composes the FastAPI application and middleware. Routes are versioned below `/api/v1`. Keep provider SDK details in their service modules rather than in routes or frontend code.

## Frontend module responsibilities

| Module | Responsibility |
| --- | --- |
| `src/components` | Reusable presentation components. |
| `src/features` | UI grouped by product capability: fabric classification, label OCR, recommendations, artisan assistant, traceability, and marketplace. |
| `src/services` | Network clients and browser-safe integration code. |
| `src/hooks` | Shared React hooks. |
| `src/assets` | Static frontend assets. |

Only public values belong in Vite environment variables: all `VITE_*` values are exposed in the compiled browser bundle.

## Initial request/data flow

1. A user interacts with a capability in the React application.
2. The frontend service sends a validated request to a versioned FastAPI route.
3. The route validates the input with a schema and delegates work to a domain service.
4. A service may use SQLAlchemy persistence or a configured model/provider integration.
5. The route returns a typed response; future records should preserve provenance and consent where relevant.

The current health route is an operational smoke check only. It does not check database connectivity, model availability, or provider credentials.

## Configuration and security

- Copy the repository `.env.example` to `.env` for local backend settings. Never commit `.env` or paste secrets into source files.
- Gemini keys are backend-only (`GEMINI_API_KEY`). Do not rename them to `VITE_*`.
- Set a unique, random `SECRET_KEY` outside source control before using sessions, signing, or production features. The example value is a placeholder, not a usable production key.
- Configure Tesseract on the host. `TESSERACT_CMD` is optional when the executable is already on `PATH`.
- Keep local database files, uploaded files, model weights, logs, and raw/processed datasets out of Git by default. Review dataset licenses, consent, retention, and access controls before adding data.
- Restrict CORS to known frontend origins outside local development; validate uploaded file size and content; avoid logging credentials or sensitive personal information.

## Local ports and checks

- Frontend dev server: `http://localhost:5173`
- Backend API: `http://127.0.0.1:8000`
- OpenAPI UI: `http://127.0.0.1:8000/docs`
- Backend smoke check: `python -m pytest backend/tests`
- Frontend checks: `npm run lint` and `npm run build` in `frontend/`

## Growth path

1. Add domain contracts and persistence models alongside schema migrations before storing production data.
2. Implement inference/OCR/recommendation providers behind service interfaces with explicit input, output, timeout, and failure contracts.
3. Add model and dataset provenance, reproducible training/evaluation pipelines, and measured validation before reporting model performance.
4. Add authentication, authorization, privacy/consent controls, observability, and deployment configuration before production use.
