# HD Central — Command Center

`central.heavenlydreams.com.mx` — Panel de control centralizado del ecosistema Heavenly Dreams.

## Stack

- **apps/web** — Next.js 15 App Router (puerto dev 4000, prod 4001)
- **apps/api** — Fastify API (puerto 3006)

## Desarrollo local

```bash
npm install
npm run dev          # levanta API (3006) + Next.js (4000) en paralelo
```

## Producción

```bash
npm run build
npm run start        # API en 3006, Next.js en 4001
```

## Variables de entorno

Copia `.env.example` → `.env` en `apps/api/`.
