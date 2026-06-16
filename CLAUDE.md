# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

`heavenly-central-command-center` is the **super-admin command center** of the Heavenly Dreams (HD)
ecosystem (`central.heavenlydreams.com.mx`): a cross-platform control panel for ecosystem health,
KPIs, risk signals, users, roles, audit log, secrets vault, and agent skill registry.

Unlike the other HD apps this repo is **standalone** — it does not depend on `@hd/core-*` packages,
so there is no `../HD-CORE` sibling-checkout requirement.

## Commands

All commands run from the repo root using npm workspaces.

```bash
npm install
npm run dev          # API (port 3006) + Next.js web (port 4000) in parallel via concurrently
npm run build        # tsc build for api + next build for web
npm run typecheck    # tsc --noEmit in both workspaces — the CI quality gate
npm run start        # production: API on 3006, Next.js on 4001
```

Workspace-scoped commands:
```bash
npm run dev --workspace=apps/api    # API only (tsx watch)
npm run dev --workspace=apps/web    # Next.js only
npm run lint --workspace=apps/web   # next lint (web only — no ESLint in api)
```

No test runner is wired up. `typecheck` is the gate CI enforces.

## Config

Copy `apps/api/.env.example` → `apps/api/.env`. Key vars:
- `JWT_SECRET` — required in production (server exits if unset).
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` — single admin credentials; `ADMIN_PASSWORD` is required in
  production (server exits if unset); in dev it falls back to `admin123`.
- `EVENT_BUS_SECRET` — must match the shared secret used across HD apps.
- `BRAIN_EVENTS_URL` — HD-BRAIN ingest endpoint (default `http://localhost:3003/api/events/ingest`).

No `.env` in `apps/web` — the web app calls the local API at build/runtime.

## Architecture

### Monorepo layout

```
apps/
  api/   — Fastify 4 API, single-file server (apps/api/src/main.ts)
  web/   — Next.js 15 App Router front-end
nginx/   — production reverse-proxy config
```

### apps/api — Fastify API

The **entire API** lives in `apps/api/src/main.ts` (single file, no router splitting). It is a
TypeScript ESM module (`"type": "module"`) run with `tsx watch` in dev and compiled to
`dist/main.js` with `tsc` for production.

**Auth:** credential-based login at `POST /api/auth/login` issues a JWT (`@fastify/jwt`, 8 h
expiry). Protected routes use the `requireJwt` preHandler. There is exactly one user (the admin),
defined by env vars — no database for users in this service.

**Ecosystem aggregation:** the API pulls live data from sibling HD services using `safeFetch()`
(2 s timeout, graceful fallback). Services it queries:
- HD-BRAIN `localhost:3003/api/digest` — KPIs and risk signals
- HD-CRM `localhost:3002/api/clients/summary`
- HD-OPERATIONS `localhost:3005/api/tasks/summary`
- All registered services via `localhost:<port><path>` for `/api/ecosystem/health`

Registered ecosystem services (ports):
| Service | Port | Health path |
|---------|------|-------------|
| HD-WEB | 3000 | `/` |
| HD-ADMIN | 3001 | `/api/ping` |
| HD-CRM | 3002 | `/api/ping` |
| HD-BRAIN | 3003 | `/api/ping` |
| HD-OPERATIONS | 3005 | `/api/ping` |
| HD-RH | 3004 | `/health` |
| HD-DATA-UNIFIER | 3010 | `/api/ping` |
| HD-CORE | — | (library, no server) |

**SSE:** `GET /api/events/stream` — persistent text/event-stream with a simulated event every
15 s and a heartbeat comment every 30 s. Real production events should replace the static
`SSE_EVENTS` array with actual subscriptions to HD-BRAIN or the event bus.

**Current data stubs:** `/api/users`, `/api/roles`, `/api/audit`, `/api/vault`, `/api/skills`,
`/api/apps` return **hardcoded arrays** — they do not hit a database. Connecting Prisma
(the `DATABASE_URL` env var is already declared in `.env.example`) is the next integration step.

### apps/web — Next.js 15 App Router

Tailwind CSS 3 + lucide-react icons. No UI component library.

Route groups:
- `(auth)` — login page outside the dashboard shell
- `(dashboard)` — protected pages sharing the dashboard layout (sidebar + topbar)

`apps/web/src/lib/` — API client utilities that proxy calls to `apps/api` (`localhost:3006`).
`apps/web/src/components/` — shared UI components.

### Important constraints

- The API's `JWT_SECRET` fallback (`"hd-central-dev-secret"`) is only for dev. In production the
  server hard-exits if `JWT_SECRET` or `ADMIN_PASSWORD` are missing — this is intentional and
  correct; do not add permissive fallbacks.
- `safeFetch` silently returns a fallback value on network error — degraded sibling services never
  crash the command center, but they will show stale or zero data.
- The API has no rate limiting on `/api/auth/login` yet; add `@fastify/rate-limit` before production.
