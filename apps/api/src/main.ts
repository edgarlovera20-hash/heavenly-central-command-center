import Fastify, { type FastifyRequest, type FastifyReply } from "fastify";
import cors from "@fastify/cors";
import jwt from "@fastify/jwt";
import "dotenv/config";

const app = Fastify({ logger: true });
const PORT = Number(process.env.PORT ?? 3006);
const isDev = process.env.NODE_ENV !== "production";

if (!isDev && !process.env.JWT_SECRET) {
  console.error("[FATAL] JWT_SECRET no está configurado en producción. HD-CENTRAL-API no puede arrancar.");
  process.exit(1);
}
if (!isDev && !process.env.ADMIN_PASSWORD) {
  console.error("[FATAL] ADMIN_PASSWORD no está configurado en producción. HD-CENTRAL-API no puede arrancar.");
  process.exit(1);
}

const JWT_SECRET = process.env.JWT_SECRET ?? "hd-central-dev-secret";

await app.register(cors, { origin: true });
await app.register(jwt, { secret: JWT_SECRET });

async function requireJwt(req: FastifyRequest, reply: FastifyReply) {
  try {
    await req.jwtVerify();
  } catch {
    return reply.status(401).send({ error: "No autorizado" });
  }
}

// ─── Auth ───────────────────────────────────────────────────────────────────

const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@heavenlydreams.com.mx";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? (isDev ? "admin123" : "");

app.post("/api/auth/login", async (req, reply) => {
  const { email, password } = req.body as { email: string; password: string };
  if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
    return reply.status(401).send({ error: "Credenciales incorrectas" });
  }
  const token = app.jwt.sign(
    { sub: "admin", email, role: "superadmin", name: "Administrador" },
    { expiresIn: "8h" }
  );
  return { token, user: { email, role: "superadmin", name: "Administrador" } };
});

app.get("/api/auth/me", async (req, reply) => {
  try {
    await req.jwtVerify();
    return req.user;
  } catch {
    return reply.status(401).send({ error: "No autorizado" });
  }
});

// ─── Ecosystem Health ─────────────────────────────────────────────────────────

const ECOSYSTEM_SERVICES = [
  { id: "HD-WEB",          port: 3000 as number | null, path: "/" as string | null },
  { id: "HD-ADMIN",        port: 3001 as number | null, path: "/api/ping" as string | null },
  { id: "HD-CRM",          port: 3002 as number | null, path: "/api/ping" as string | null },
  { id: "HD-BRAIN",        port: 3003 as number | null, path: "/api/ping" as string | null },
  { id: "HD-OPERATIONS",   port: 3005 as number | null, path: "/api/ping" as string | null },
  { id: "HD-RH",           port: 3004 as number | null, path: "/health" as string | null   },
  { id: "HD-DATA-UNIFIER", port: 3010 as number | null, path: "/api/ping" as string | null },
  { id: "HD-CORE",         port: null,                  path: null                          },
];

app.get("/api/ecosystem/health", async () => {
  const results = await Promise.allSettled(
    ECOSYSTEM_SERVICES.map(async (svc) => {
      if (!svc.port || !svc.path) {
        return { id: svc.id, status: "unknown" as const, latency: null };
      }
      const start = Date.now();
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 2000);
        const res = await fetch(`http://localhost:${svc.port}${svc.path}`, {
          signal: ctrl.signal,
        });
        clearTimeout(timer);
        return {
          id: svc.id,
          status: res.ok ? ("operational" as const) : ("degraded" as const),
          latency: Date.now() - start,
        };
      } catch {
        return { id: svc.id, status: "offline" as const, latency: null };
      }
    })
  );
  return {
    services: results.map((r) =>
      r.status === "fulfilled" ? r.value : { id: "unknown", status: "offline" as const, latency: null }
    ),
    timestamp: new Date().toISOString(),
  };
});

// ─── KPIs + Riesgos (desde HD-BRAIN y servicios del ecosistema) ───────────────

interface KpiData { id: string; displayName: string; value: number; unit: string; trend: "up" | "down" | "stable"; deltaPct?: number; platform: string; }
interface RiskSignal { id: string; title: string; severity: "low" | "medium" | "high" | "critical"; sourcePlatform: string; detectedAt: string; }

async function safeFetch<T>(url: string, fallback: T): Promise<T> {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 2000);
    const res = await fetch(url, { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) return fallback;
    return await res.json() as T;
  } catch {
    return fallback;
  }
}

app.get("/api/kpis", { preHandler: requireJwt }, async () => {
  const [brain, crmSummary, opsSummary] = await Promise.all([
    safeFetch<{ kpis: KpiData[] }>("http://localhost:3003/api/digest", { kpis: [] }),
    safeFetch<{ total: number; active: number; overdue: number }>("http://localhost:3002/api/clients/summary", { total: 0, active: 0, overdue: 0 }),
    safeFetch<{ total: number; done: number; inProgress: number; todo: number }>("http://localhost:3005/api/tasks/summary", { total: 0, done: 0, inProgress: 0, todo: 0 }),
  ]);

  if (brain.kpis.length > 0) {
    return { kpis: brain.kpis };
  }

  return {
    kpis: [
      { id: "crm_clients",   displayName: "Clientes Activos",  value: crmSummary.active,      unit: "clientes",   trend: "stable" as const, platform: "HD-CRM"        },
      { id: "crm_overdue",   displayName: "Cuentas Vencidas",  value: crmSummary.overdue,     unit: "cuentas",    trend: "down"   as const, platform: "HD-CRM"        },
      { id: "ops_tareas",    displayName: "Tareas en Progreso", value: opsSummary.inProgress,  unit: "tareas",     trend: "stable" as const, platform: "HD-OPERATIONS" },
      { id: "ops_pendientes",displayName: "Tareas Pendientes",  value: opsSummary.todo,        unit: "tareas",     trend: "up"     as const, platform: "HD-OPERATIONS" },
    ],
  };
});

app.get("/api/risks", { preHandler: requireJwt }, async () => {
  const digest = await safeFetch<{ kpis: KpiData[]; topRisks: RiskSignal[]; pendingRecommendations: number }>(
    "http://localhost:3003/api/digest",
    { kpis: [], topRisks: [], pendingRecommendations: 0 }
  );
  return { risks: digest.topRisks, pendingRecommendations: digest.pendingRecommendations };
});

// ─── Roles ───────────────────────────────────────────────────────────────────

app.get("/api/roles", { preHandler: requireJwt }, async () => ({
  roles: [
    { id: "superadmin", name: "Super Admin",    description: "Acceso completo al ecosistema HD",           permissions: ["*"],                                    userCount: 1  },
    { id: "admin",      name: "Administrador",  description: "Gestión de usuarios y configuración",         permissions: ["users:read", "users:write", "vault:read"], userCount: 3  },
    { id: "operator",   name: "Operador",       description: "Acceso operativo a CRM y Operaciones",        permissions: ["crm:read", "ops:read", "ops:write"],       userCount: 8  },
    { id: "viewer",     name: "Visualizador",   description: "Solo lectura en todos los módulos",           permissions: ["*:read"],                               userCount: 12 },
  ],
}));

// ─── Users ───────────────────────────────────────────────────────────────────

app.get("/api/users", { preHandler: requireJwt }, async () => ({
  users: [
    { id: "1", name: "Administrador",      email: ADMIN_EMAIL,                      role: "superadmin", status: "active",   createdAt: new Date("2026-01-01").toISOString(), lastLogin: new Date().toISOString() },
    { id: "2", name: "Edgar Lovera",       email: "edgar@heavenlydreams.com.mx",    role: "admin",      status: "active",   createdAt: new Date("2026-01-10").toISOString(), lastLogin: new Date(Date.now() - 3_600_000).toISOString() },
    { id: "3", name: "María González",     email: "crm@heavenlydreams.com.mx",      role: "operator",   status: "active",   createdAt: new Date("2026-01-15").toISOString(), lastLogin: new Date(Date.now() - 7_200_000).toISOString() },
    { id: "4", name: "Luis Hernández",     email: "ops@heavenlydreams.com.mx",      role: "operator",   status: "active",   createdAt: new Date("2026-02-01").toISOString(), lastLogin: new Date(Date.now() - 86_400_000).toISOString() },
    { id: "5", name: "Ana Martínez",       email: "rh@heavenlydreams.com.mx",       role: "operator",   status: "active",   createdAt: new Date("2026-02-10").toISOString(), lastLogin: null },
    { id: "6", name: "Brain Analyst",      email: "brain@heavenlydreams.com.mx",    role: "viewer",     status: "inactive", createdAt: new Date("2026-03-01").toISOString(), lastLogin: null },
  ],
}));

// ─── SSE — Notificaciones en tiempo real ──────────────────────────────────────

const SSE_EVENTS = [
  { type: "risk",    title: "Anomalía de tesorería detectada",          source: "HD-BRAIN",      level: "critical" },
  { type: "warning", title: "Cuenta vencida — Carlos Méndez ($12,500)", source: "HD-CRM",        level: "warning"  },
  { type: "info",    title: "Tarea #4821 completada por Lucía Mendoza", source: "HD-OPERATIONS", level: "info"     },
  { type: "success", title: "KPI semanal calculado correctamente",       source: "HD-BRAIN",      level: "success"  },
  { type: "warning", title: "JWT expira pronto para 8 sesiones activas", source: "HD-CORE",       level: "warning"  },
];

app.get("/api/events/stream", (req, reply) => {
  reply.raw.setHeader("Content-Type", "text/event-stream");
  reply.raw.setHeader("Cache-Control", "no-cache");
  reply.raw.setHeader("Connection", "keep-alive");
  reply.raw.setHeader("Access-Control-Allow-Origin", "*");
  reply.raw.flushHeaders();

  const send = (data: object) => {
    reply.raw.write(`data: ${JSON.stringify(data)}\n\n`);
  };

  send({ type: "connected", ts: new Date().toISOString(), message: "Conectado al bus de eventos HD Central" });

  let idx = 0;
  const interval = setInterval(() => {
    const evt = SSE_EVENTS[idx % SSE_EVENTS.length];
    send({ ...evt, id: `evt_${Date.now()}`, ts: new Date().toISOString() });
    idx++;
  }, 15000);

  const heartbeat = setInterval(() => {
    reply.raw.write(": heartbeat\n\n");
  }, 30000);

  req.raw.on("close", () => {
    clearInterval(interval);
    clearInterval(heartbeat);
  });

  reply.hijack();
});

// ─── Audit ───────────────────────────────────────────────────────────────────

app.get("/api/audit", { preHandler: requireJwt }, async () => ({
  logs: [
    { id: "1", action: "auth.login",         actorType: "user",   resourceType: "session",  module: "auth",  riskLevel: "info",     userId: ADMIN_EMAIL,                    createdAt: new Date().toISOString() },
    { id: "2", action: "vault.secret.read",  actorType: "user",   resourceType: "secret",   module: "vault", riskLevel: "warning",  userId: ADMIN_EMAIL,                    createdAt: new Date(Date.now() - 3_600_000).toISOString() },
    { id: "3", action: "user.created",       actorType: "user",   resourceType: "user",     module: "admin", riskLevel: "info",     userId: "edgar@heavenlydreams.com.mx",  createdAt: new Date(Date.now() - 7_200_000).toISOString() },
    { id: "4", action: "role.assigned",      actorType: "user",   resourceType: "role",     module: "admin", riskLevel: "warning",  userId: ADMIN_EMAIL,                    createdAt: new Date(Date.now() - 10_800_000).toISOString() },
    { id: "5", action: "kpi.aggregated",     actorType: "system", resourceType: "kpi",      module: "brain", riskLevel: "info",     userId: null,                           createdAt: new Date(Date.now() - 14_400_000).toISOString() },
    { id: "6", action: "decision.logged",    actorType: "user",   resourceType: "decision", module: "brain", riskLevel: "security", userId: "brain@heavenlydreams.com.mx",  createdAt: new Date(Date.now() - 18_000_000).toISOString() },
  ],
}));

// ─── Vault ───────────────────────────────────────────────────────────────────

app.get("/api/vault", { preHandler: requireJwt }, async () => ({
  secrets: [
    { id: "1", name: "JWT_SECRET",       description: "Token de autenticación central",       platform: "production", updatedAt: new Date(Date.now() - 86_400_000 * 7).toISOString()  },
    { id: "2", name: "ADMIN_EMAIL",      description: "Email del administrador principal",     platform: "production", updatedAt: new Date(Date.now() - 86_400_000).toISOString()       },
    { id: "3", name: "OPENAI_API_KEY",   description: "Clave API OpenAI para agentes de IA",  platform: "production", updatedAt: new Date(Date.now() - 86_400_000 * 30).toISOString() },
    { id: "4", name: "WHATSAPP_TOKEN",   description: "Token de WhatsApp Business API",       platform: "production", updatedAt: new Date(Date.now() - 86_400_000 * 14).toISOString() },
    { id: "5", name: "DATABASE_URL",     description: "Conexión a PostgreSQL producción",      platform: "production", updatedAt: new Date(Date.now() - 86_400_000 * 3).toISOString()  },
    { id: "6", name: "SENDGRID_API_KEY", description: "Clave SendGrid para emails transaccionales", platform: "staging", updatedAt: new Date(Date.now() - 86_400_000 * 5).toISOString() },
  ],
}));

// ─── Skills ──────────────────────────────────────────────────────────────────

app.get("/api/skills", { preHandler: requireJwt }, async () => ({
  skills: [
    { id: "1", name: "crm.lead_scoring",        agent: "CRMAgent",       description: "Califica leads entrantes por probabilidad de conversión",          calls_today: 142, status: "active"   },
    { id: "2", name: "crm.send_whatsapp",        agent: "CRMAgent",       description: "Envía mensaje WhatsApp Business a cliente con template aprobado",  calls_today: 88,  status: "active"   },
    { id: "3", name: "hr.screen_candidate",      agent: "HRAgent",        description: "Analiza CV de candidato y genera evaluación inicial con score",     calls_today: 34,  status: "active"   },
    { id: "4", name: "hr.schedule_interview",    agent: "HRAgent",        description: "Agenda entrevista en Google Calendar con notificación WhatsApp",    calls_today: 12,  status: "active"   },
    { id: "5", name: "brain.aggregate_kpis",     agent: "BrainAgent",     description: "Agrega KPIs de todas las plataformas y actualiza el dashboard",     calls_today: 234, status: "active"   },
    { id: "6", name: "brain.detect_risk",        agent: "BrainAgent",     description: "Detecta anomalías en patrones de datos del ecosistema",             calls_today: 67,  status: "active"   },
    { id: "7", name: "ops.assign_task",          agent: "OpsAgent",       description: "Asigna tareas a usuarios basándose en carga de trabajo actual",     calls_today: 45,  status: "active"   },
    { id: "8", name: "ops.sync_event",           agent: "OpsAgent",       description: "Emite evento cross-platform al event bus del ecosistema",           calls_today: 89,  status: "active"   },
    { id: "9", name: "finance.generate_report",  agent: "FinanceAgent",   description: "Genera reporte financiero en PDF con KPIs del período",             calls_today: 23,  status: "active"   },
    { id: "10", name: "archivista.merge_data",   agent: "ArchivistaAgent", description: "Fusiona múltiples CSV/Excel detectando columnas equivalentes",      calls_today: 8,   status: "active"   },
    { id: "11", name: "core.check_permissions",  agent: "CoreAgent",      description: "Verifica permisos RBAC del usuario para una acción específica",     calls_today: 0,   status: "inactive" },
  ],
}));

// ─── Apps registry ───────────────────────────────────────────────────────────

const ECOSYSTEM_APPS = [
  { id: "hd-web",          name: "HD-WEB",          url: "https://heavenlydreams.com.mx",          status: "operational", port: 3000 },
  { id: "hd-admin",        name: "HD-ADMIN",        url: "https://admin.heavenlydreams.com.mx",    status: "operational", port: 3001 },
  { id: "hd-crm",          name: "HD-CRM",          url: "https://crm.heavenlydreams.com.mx",      status: "operational", port: 3002 },
  { id: "hd-brain",        name: "HD-BRAIN",        url: "https://brain.heavenlydreams.com.mx",    status: "operational", port: 3003 },
  { id: "hd-operations",   name: "HD-OPERATIONS",   url: "https://ops.heavenlydreams.com.mx",      status: "operational", port: 3005 },
  { id: "hd-data-unifier", name: "HD-DATA-UNIFIER", url: "http://localhost:3010",                  status: "operational", port: 3010 },
  { id: "hd-rh",           name: "HD-RH",           url: "https://rh.heavenlydreams.com.mx",       status: "operational", port: null },
];

app.get("/api/apps", { preHandler: requireJwt }, async () => ({ apps: ECOSYSTEM_APPS }));

// ─── Google / Microsoft integrations ─────────────────────────────────────────

app.get("/api/integrations/google/status",    async () => ({ connected: false, scopes: [] }));
app.get("/api/integrations/microsoft/status", async () => ({ connected: false, scopes: [] }));

// ─── Events ingest ───────────────────────────────────────────────────────────

app.post("/api/events/ingest", { preHandler: requireJwt }, async (req) => {
  app.log.info({ event: req.body }, "event received");
  return { ok: true };
});

// ─── Health ──────────────────────────────────────────────────────────────────

app.get("/api/health", async () => ({
  ok: true,
  service: "hd-central-api",
  version: "1.0.0",
  timestamp: new Date().toISOString(),
}));

await app.listen({ port: PORT, host: "0.0.0.0" });
