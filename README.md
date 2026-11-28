# Hallmark Altus — Kondapur, Hyderabad (Nexhouz)

Official marketing landing experience for **Hallmark Altus**, presented by **Nexhouz** (`Authorized Marketing Partner`).

- **Project Site:** Narne Estate Road, Kondapur, Serilingampalle, Hyderabad 500084
- **TS RERA Registration:** `P02400008439` (Hallmark Infra Heights LLP)
- **Nexhouz Advisory Desk:** `+91 98858 58529` / `+91 85858 54853` · `admin@nexhouz.com`
- **Nexhouz Office:** B-609, B Block, Asian Sun City, Kothaguda X Road, Kondapur, Hyderabad 500084

## Tech Stack

- Next.js App Router (`next@16.4.6`, Turbopack, Cache Components)
- React 19 & TypeScript
- Tailwind CSS v4
- Framer Motion & Lucide React
- Self-hosted fonts (`Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`) via `next/font/local`

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Deployment (Vercel / Node.js)

1. Push the `main` branch to GitHub and import the repository in Vercel (or deploy to any Node.js 20+/24+ host running `npm run build && npm run start`).
2. Configure environment variables (see `.env.example`):
   - `NEXT_PUBLIC_SITE_URL` — Production domain (optional on Vercel; falls back automatically to `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`)
   - `GOOGLE_SHEETS_WEBHOOK_URL` — Optional Google Apps Script Web App URL for lead capture
   - `CRM_WEBHOOK_URL` & `CRM_API_KEY` — Optional CRM webhook endpoint and bearer token
   - `NEXT_PUBLIC_BROCHURE_PDF_URL` — Optional official PDF path (e.g. `/docs/hallmark-altus-brochure.pdf`) once placed under `public/docs/`

## Central Project Configuration

All project details, residence bands (`1,760 – 4,685 sq. ft.`), configurable pricing/approval placeholders, landmarks, and Nexhouz contact endpoints live in `src/data/project.ts`.
