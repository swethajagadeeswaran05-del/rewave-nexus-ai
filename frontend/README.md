# ReWave Nexus AI frontend

Responsive React + Vite prototype for the ReWave Nexus circular textile platform.

## Run locally

```powershell
npm install
npm run dev
```

Configure the backend base URL in `.env.local` with the public Vite setting:

```text
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

Only public configuration belongs in `VITE_*` variables; Vite exposes them to browser code. Never put API keys or other secrets in frontend environment files.

## Quality checks

```powershell
npm run lint
npm run build
```

## Routes

- `/` landing page
- `/login`, `/register` account forms
- `/dashboard` workspace overview
- `/fabric-analysis`, `/fabric-verification`, `/label-ocr`
- `/recommendations`, `/assistant`
- `/marketplace`, `/products/:productId`, `/cart`, `/orders`
- `/artisan`, `/traceability`, `/sustainability`, `/admin`

AI, OCR, identity, order, and payment services are not implemented in the frontend scaffold. Requests to unconfigured API endpoints display actionable errors; no prediction or AI response is fabricated. Dashboard charts and sample marketplace listings are labeled as demo/illustrative data.
