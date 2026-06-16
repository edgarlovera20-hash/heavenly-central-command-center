"use client";
import { useEffect, useState, useCallback } from "react";
import {
  Users, Key, Plug, ShieldCheck, Bot, Database, AlertTriangle,
  Activity, TrendingUp, TrendingDown, Minus, Zap, Brain, BarChart3,
  ClipboardList, Briefcase, MessageSquare, RefreshCw, ExternalLink,
  Circle, Wifi, WifiOff, TriangleAlert,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import Link from "next/link";

interface KpiItem {
  id: string;
  displayName: string;
  value: number;
  unit: string;
  trend: "up" | "down" | "stable" | "flat";
  deltaPct?: number;
  platform: string;
}

interface RiskSignal {
  id: string;
  title: string;
  severity: "low" | "medium" | "high" | "critical";
  sourcePlatform: string;
  detectedAt: string;
}

interface ServiceHealth {
  id: string;
  status: "operational" | "offline" | "degraded" | "unknown";
  latency: number | null;
}

interface EcosystemHealth {
  services: ServiceHealth[];
  timestamp: string;
}

const PLATFORMS = [
  { id: "HD-CRM",        label: "CRM",   desc: "Clientes & Ventas",       color: "#0066FF", href: "https://crm.heavenlydreams.com.mx"   },
  { id: "HD-RH",         label: "RRHH",  desc: "Talento & Reclutamiento", color: "#7C3AED", href: "https://rh.heavenlydreams.com.mx"    },
  { id: "HD-BRAIN",      label: "BRAIN", desc: "IA & KPIs",               color: "#10B981", href: "https://brain.heavenlydreams.com.mx" },
  { id: "HD-OPERATIONS", label: "OPS",   desc: "Tareas & Proyectos",      color: "#F59E0B", href: "https://ops.heavenlydreams.com.mx"   },
  { id: "HD-ADMIN",      label: "ADMIN", desc: "Usuarios & Auditoría",    color: "#EF4444", href: "https://admin.heavenlydreams.com.mx" },
  { id: "HD-CORE",       label: "CORE",  desc: "RBAC & Contratos",        color: "#9CA3AF", href: "#"                                   },
  { id: "HD-WEB",        label: "WEB",   desc: "Portal Público",          color: "#F472B6", href: "https://heavenlydreams.com.mx"       },
];

const AGENTS = [
  { id: "CRM_AGENT",        label: "Agente CRM",       platform: "HD-CRM",        color: "#0066FF", icon: MessageSquare },
  { id: "RH_AGENT",         label: "Agente RH",        platform: "HD-RH",         color: "#7C3AED", icon: Briefcase     },
  { id: "BRAIN_AGENT",      label: "Agente Brain",     platform: "HD-BRAIN",      color: "#10B981", icon: Brain         },
  { id: "SUPERVISOR_AGENT", label: "Agente Operaciones", platform: "HD-OPERATIONS", color: "#F59E0B", icon: ClipboardList },
  { id: "FINANCE_AGENT",    label: "Agente Finanzas",  platform: "HD-ADMIN",      color: "#EF4444", icon: BarChart3     },
];

const QUICK_ACCESS = [
  { href: "/users",        icon: Users,         label: "Usuarios",      color: "#0066FF" },
  { href: "/vault",        icon: Key,           label: "Vault",         color: "#0066FF" },
  { href: "/agents",       icon: Bot,           label: "Agentes IA",    color: "#7C3AED" },
  { href: "/integrations", icon: Plug,          label: "Integraciones", color: "#10B981" },
  { href: "/import-export",icon: Database,      label: "Importar/Exportar", color: "#F59E0B" },
  { href: "/audit",        icon: ShieldCheck,   label: "Auditoría",     color: "#EF4444" },
  { href: "/errors",       icon: AlertTriangle, label: "Errores",       color: "#F59E0B" },
  { href: "/kpis",         icon: Activity,      label: "KPIs",          color: "#10B981" },
];

const SEVERITY_CONFIG = {
  critical: { label: "Crítico",  color: "#EF4444", bg: "#EF444415" },
  high:     { label: "Alto",     color: "#F59E0B", bg: "#F59E0B15" },
  medium:   { label: "Medio",    color: "#F59E0B", bg: "#F59E0B10" },
  low:      { label: "Bajo",     color: "#6B7280", bg: "#6B728010" },
};

function statusColor(status: ServiceHealth["status"]) {
  if (status === "operational") return "#10B981";
  if (status === "degraded")    return "#F59E0B";
  if (status === "offline")     return "#EF4444";
  return "#6B7280";
}

function statusLabel(status: ServiceHealth["status"]) {
  if (status === "operational") return "Activo";
  if (status === "degraded")    return "Degradado";
  if (status === "offline")     return "Offline";
  return "Desconocido";
}

function TrendIcon({ trend }: { trend: KpiItem["trend"] }) {
  if (trend === "up")   return <TrendingUp   className="w-3.5 h-3.5 text-[#10B981]" />;
  if (trend === "down") return <TrendingDown className="w-3.5 h-3.5 text-[#EF4444]" />;
  return <Minus className="w-3.5 h-3.5 text-[#9CA3AF]" />;
}

function formatKpiValue(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000)     return `${(value / 1_000).toFixed(1)}k`;
  return String(value);
}

export default function DashboardPage() {
  const [kpis, setKpis]       = useState<KpiItem[]>([]);
  const [risks, setRisks]     = useState<RiskSignal[]>([]);
  const [health, setHealth]   = useState<EcosystemHealth | null>(null);
  const [kpisLoading, setKpisLoading]     = useState(true);
  const [risksLoading, setRisksLoading]   = useState(true);
  const [healthLoading, setHealthLoading] = useState(true);
  const [lastRefresh, setLastRefresh]     = useState(new Date());

  const loadKpis = useCallback(() => {
    setKpisLoading(true);
    apiFetch<{ kpis: KpiItem[] }>("/kpis")
      .then((d) => setKpis(d.kpis))
      .catch(() => {})
      .finally(() => setKpisLoading(false));
  }, []);

  const loadRisks = useCallback(() => {
    setRisksLoading(true);
    apiFetch<{ risks: RiskSignal[]; pendingRecommendations: number }>("/risks")
      .then((d) => setRisks(d.risks))
      .catch(() => {})
      .finally(() => setRisksLoading(false));
  }, []);

  const loadHealth = useCallback(() => {
    setHealthLoading(true);
    apiFetch<EcosystemHealth>("/ecosystem/health")
      .then((d) => setHealth(d))
      .catch(() => {})
      .finally(() => setHealthLoading(false));
  }, []);

  function loadAll() {
    setLastRefresh(new Date());
    loadKpis();
    loadRisks();
    loadHealth();
  }

  useEffect(() => {
    loadAll();
    const interval = setInterval(loadHealth, 30_000);
    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function getServiceHealth(platformId: string): ServiceHealth {
    return health?.services.find((s) => s.id === platformId) ?? { id: platformId, status: "unknown", latency: null };
  }

  const operationalCount = health?.services.filter((s) => s.status === "operational").length ?? 0;
  const criticalRisks    = risks.filter((r) => r.severity === "critical" || r.severity === "high").length;

  return (
    <div className="space-y-6">
      {/* Barra superior */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <p className="text-[#9CA3AF] text-xs">
            Actualizado: {lastRefresh.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
          </p>
          {criticalRisks > 0 && (
            <span className="flex items-center gap-1 bg-[#EF444415] border border-[#EF444430] text-[#EF4444] text-[10px] font-semibold px-2 py-0.5 rounded-full">
              <TriangleAlert className="w-3 h-3" />
              {criticalRisks} {criticalRisks === 1 ? "señal crítica" : "señales críticas"}
            </span>
          )}
        </div>
        <button
          onClick={loadAll}
          className="p-2 bg-[#111827] border border-[#1F2937] rounded-lg text-[#9CA3AF] hover:text-[#E5E7EB] hover:border-[#374151] transition-all"
          title="Refrescar todo"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Estado del Ecosistema */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-[#6B7280] text-[10px] font-semibold uppercase tracking-widest">Estado del Ecosistema</p>
          {!healthLoading && health && (
            <span className="text-[10px] text-[#6B7280]">
              <span className="text-[#10B981] font-semibold">{operationalCount}</span>/{PLATFORMS.length} activos
            </span>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {PLATFORMS.map((p) => {
            const svc    = getServiceHealth(p.id);
            const sColor = statusColor(svc.status);
            return (
              <a
                key={p.id}
                href={p.href}
                target={p.href !== "#" ? "_blank" : undefined}
                rel="noreferrer"
                className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-3 hover:border-[#374151] hover:bg-[#111827] transition-all flex flex-col items-center text-center gap-1.5"
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${p.color}15` }}>
                  <Zap className="w-4 h-4" style={{ color: p.color }} />
                </div>
                <span className="text-[10px] font-bold font-mono" style={{ color: p.color }}>{p.id}</span>
                <span className="text-[#6B7280] text-[9px] leading-tight">{p.desc}</span>
                <div className="flex items-center gap-1">
                  {healthLoading
                    ? <span className="w-1.5 h-1.5 rounded-full bg-[#374151] animate-pulse" />
                    : <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: sColor }} />
                  }
                  <span className="text-[9px]" style={{ color: sColor }}>
                    {healthLoading ? "…" : statusLabel(svc.status)}
                  </span>
                </div>
                {svc.latency != null && (
                  <span className="text-[8px] text-[#4B5563]">{svc.latency}ms</span>
                )}
              </a>
            );
          })}
        </div>
      </div>

      {/* KPIs */}
      <div>
        <p className="text-[#6B7280] text-[10px] font-semibold uppercase tracking-widest mb-3">Indicadores Clave</p>
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
          {kpisLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-4 animate-pulse">
                  <div className="h-2.5 w-20 bg-[#1F2937] rounded mb-3" />
                  <div className="h-7 w-14 bg-[#1F2937] rounded mb-2" />
                  <div className="h-2 w-12 bg-[#1F2937] rounded" />
                </div>
              ))
            : kpis.length > 0
            ? kpis.map((kpi) => (
                <div key={kpi.id} className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-4 hover:border-[#0066FF]/30 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[#9CA3AF] text-[10px] leading-tight truncate pr-1">{kpi.displayName}</p>
                    <TrendIcon trend={kpi.trend} />
                  </div>
                  <p className="text-[#F9FAFB] text-xl font-bold mb-1" style={{ fontFamily: "Poppins, sans-serif" }}>
                    {formatKpiValue(kpi.value)}
                    {kpi.unit === "%" || kpi.unit === "MXN" || kpi.unit === "h" ? (
                      <span className="text-xs text-[#6B7280] font-normal ml-1">{kpi.unit}</span>
                    ) : null}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-[#6B7280] text-[10px]">{kpi.unit !== "%" && kpi.unit !== "MXN" && kpi.unit !== "h" ? kpi.unit : ""}</p>
                    {kpi.deltaPct != null && (
                      <span className={`text-[9px] font-semibold ${kpi.deltaPct >= 0 ? "text-[#10B981]" : "text-[#EF4444]"}`}>
                        {kpi.deltaPct >= 0 ? "+" : ""}{kpi.deltaPct}%
                      </span>
                    )}
                  </div>
                  <p className="text-[9px] text-[#4B5563] font-mono mt-1">{kpi.platform}</p>
                </div>
              ))
            : (
              <div className="col-span-6 bg-[#0E1525] border border-[#1F2937] rounded-xl p-8 text-center">
                <BarChart3 className="w-8 h-8 text-[#374151] mx-auto mb-2" />
                <p className="text-[#6B7280] text-sm">Sin indicadores disponibles</p>
                <Link href="/kpis" className="text-[#0066FF] text-xs hover:underline mt-1 inline-block">Ver KPIs →</Link>
              </div>
            )}
        </div>
      </div>

      {/* Señales de Riesgo + Agentes IA */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Señales de Riesgo (HD-BRAIN) */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-[#6B7280] text-[10px] font-semibold uppercase tracking-widest">Señales de Riesgo</p>
            <span className="text-[9px] text-[#4B5563]">HD-BRAIN</span>
          </div>
          <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl overflow-hidden">
            {risksLoading
              ? Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className={`px-4 py-3 animate-pulse ${i < 2 ? "border-b border-[#1F2937]" : ""}`}>
                    <div className="h-2.5 w-full bg-[#1F2937] rounded mb-2" />
                    <div className="h-2 w-24 bg-[#1F2937] rounded" />
                  </div>
                ))
              : risks.length > 0
              ? risks.map((risk, i) => {
                  const cfg = SEVERITY_CONFIG[risk.severity];
                  return (
                    <div key={risk.id} className={`flex items-start gap-3 px-4 py-3 hover:bg-[#111827] transition-colors ${i < risks.length - 1 ? "border-b border-[#1F2937]" : ""}`}>
                      <div className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: cfg.bg }}>
                        <TriangleAlert className="w-3 h-3" style={{ color: cfg.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[#E5E7EB] text-xs leading-snug">{risk.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded" style={{ color: cfg.color, backgroundColor: cfg.bg }}>
                            {cfg.label}
                          </span>
                          <span className="text-[#4B5563] text-[9px] font-mono">{risk.sourcePlatform}</span>
                        </div>
                      </div>
                    </div>
                  );
                })
              : (
                <div className="px-4 py-6 text-center">
                  <p className="text-[#4B5563] text-xs">Sin señales de riesgo detectadas</p>
                  <p className="text-[#374151] text-[10px] mt-1">HD-BRAIN no está en línea o no hay alertas activas</p>
                </div>
              )}
          </div>
          <Link href="/agents" className="text-[#0066FF] text-[10px] hover:underline mt-2 inline-block">
            Ver recomendaciones del Brain →
          </Link>
        </div>

        {/* Agentes IA */}
        <div>
          <p className="text-[#6B7280] text-[10px] font-semibold uppercase tracking-widest mb-3">Agentes de Inteligencia Artificial</p>
          <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl overflow-hidden">
            {AGENTS.map((agent, i) => {
              const svc      = getServiceHealth(agent.platform);
              const isOnline = svc.status === "operational";
              return (
                <div
                  key={agent.id}
                  className={`flex items-center gap-3 px-4 py-3 hover:bg-[#111827] transition-colors ${i < AGENTS.length - 1 ? "border-b border-[#1F2937]" : ""}`}
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${agent.color}18` }}>
                    <agent.icon className="w-4 h-4" style={{ color: agent.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[#E5E7EB] text-xs font-medium">{agent.label}</p>
                    <p className="text-[#6B7280] text-[10px]">{agent.platform}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {isOnline
                      ? <><Circle className="w-1.5 h-1.5 fill-[#10B981] text-[#10B981]" /><span className="text-[#10B981] text-[10px] font-medium">Activo</span></>
                      : <><Circle className="w-1.5 h-1.5 fill-[#6B7280] text-[#6B7280]" /><span className="text-[#6B7280] text-[10px] font-medium">En espera</span></>
                    }
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-[#4B5563] text-[10px] mt-2">
            Los agentes operan en modo lectura/recomendación. Las acciones requieren aprobación humana.
          </p>
        </div>
      </div>

      {/* Acceso Rápido */}
      <div>
        <p className="text-[#6B7280] text-[10px] font-semibold uppercase tracking-widest mb-3">Acceso Rápido</p>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {QUICK_ACCESS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-3 hover:border-[#374151] hover:bg-[#111827] transition-all flex flex-col items-center text-center gap-2"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${item.color}15` }}>
                <item.icon className="w-4 h-4" style={{ color: item.color }} />
              </div>
              <p className="text-[#E5E7EB] text-[10px] font-medium leading-tight">{item.label}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Barra de estado del sistema */}
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Wifi className="w-3.5 h-3.5 text-[#10B981]" />
            <span className="text-[#10B981] text-xs font-medium">API Central Operativa</span>
          </div>
          {health && (
            <div className="flex items-center gap-2">
              {operationalCount === PLATFORMS.length
                ? <><span className="w-2 h-2 rounded-full bg-[#10B981]" /><span className="text-[#10B981] text-xs font-medium">Ecosistema al 100%</span></>
                : operationalCount === 0
                ? <><WifiOff className="w-3.5 h-3.5 text-[#EF4444]" /><span className="text-[#EF4444] text-xs font-medium">Servicios desconectados</span></>
                : <><span className="w-2 h-2 rounded-full bg-[#F59E0B]" /><span className="text-[#F59E0B] text-xs font-medium">{operationalCount}/{PLATFORMS.length} servicios activos</span></>
              }
            </div>
          )}
          {criticalRisks > 0 && (
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse" />
              <span className="text-[#EF4444] text-xs font-medium">{criticalRisks} {criticalRisks === 1 ? "alerta activa" : "alertas activas"}</span>
            </div>
          )}
          <a
            href="https://central.heavenlydreams.com.mx"
            target="_blank"
            rel="noreferrer"
            className="ml-auto flex items-center gap-1 text-[#6B7280] text-xs hover:text-[#9CA3AF] transition-colors"
          >
            central.heavenlydreams.com.mx <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
