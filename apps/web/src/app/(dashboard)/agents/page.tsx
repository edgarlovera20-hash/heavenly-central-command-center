"use client";
import { useEffect, useState } from "react";
import { Bot, Circle, RefreshCw, Zap } from "lucide-react";
import { apiFetch } from "@/lib/api";

interface ServiceHealth {
  id: string;
  status: "operational" | "degraded" | "offline" | "unknown";
  latency: number | null;
}

interface EcosystemHealth {
  services: ServiceHealth[];
  timestamp: string;
}

const PLATFORM_COLOR: Record<string, string> = {
  "HD-CRM":          "#0066FF",
  "HD-RH":           "#7C3AED",
  "HD-BRAIN":        "#10B981",
  "HD-OPERATIONS":   "#F59E0B",
  "HD-ADMIN":        "#EF4444",
  "HD-CENTRAL":      "#0066FF",
  "HD-DATA-UNIFIER": "#06B6D4",
};

const AGENTS = [
  {
    id: "CRM_AGENT",
    name: "CRM Agent",
    platform: "HD-CRM",
    serviceId: "HD-CRM",
    description: "Gestión y seguimiento de clientes, leads y cobranza",
    skills: ["lead.scoring", "client.followup", "debt.collection"],
  },
  {
    id: "RH_AGENT",
    name: "RH Agent",
    platform: "HD-RH",
    serviceId: "HD-RH",
    description: "Reclutamiento, análisis de CVs y agenda de entrevistas",
    skills: ["cv.analysis", "interview.schedule", "candidate.ranking"],
  },
  {
    id: "BRAIN_AGENT",
    name: "Brain Agent",
    platform: "HD-BRAIN",
    serviceId: "HD-BRAIN",
    description: "KPIs globales, señales de riesgo y recomendaciones estratégicas",
    skills: ["kpi.aggregate", "risk.detect", "recommendation.generate"],
  },
  {
    id: "SUPERVISOR_AGENT",
    name: "Supervisor Agent",
    platform: "HD-OPERATIONS",
    serviceId: "HD-OPERATIONS",
    description: "Supervisión operativa, productividad y asignación de tareas",
    skills: ["task.assign", "productivity.report", "schedule.optimize"],
  },
  {
    id: "FINANCE_AGENT",
    name: "Finance Agent",
    platform: "HD-ADMIN",
    serviceId: "HD-ADMIN",
    description: "Finanzas, tesorería, nómina y reportes financieros",
    skills: ["finance.report", "transaction.approve", "payroll.process"],
  },
  {
    id: "ARCHIVISTA_AGENT",
    name: "Archivista Agent",
    platform: "HD-DATA-UNIFIER",
    serviceId: "HD-DATA-UNIFIER",
    description: "Unificación, limpieza y calidad de datos del ecosistema",
    skills: ["data.merge", "quality.check", "schema.validate"],
  },
];

function statusLabel(s: string): string {
  if (s === "operational") return "Activo";
  if (s === "degraded")    return "Degradado";
  if (s === "offline")     return "Sin conexión";
  return "Desconocido";
}

function statusColor(s: string): string {
  if (s === "operational") return "#10B981";
  if (s === "degraded")    return "#F59E0B";
  if (s === "offline")     return "#EF4444";
  return "#6B7280";
}

export default function AgentsPage() {
  const [health, setHealth] = useState<Record<string, ServiceHealth>>({});
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState("");

  function load() {
    setLoading(true);
    apiFetch<EcosystemHealth>("/ecosystem/health")
      .then((d) => {
        const map: Record<string, ServiceHealth> = {};
        for (const svc of d.services) map[svc.id] = svc;
        setHealth(map);
        setLastUpdate(new Date().toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" }));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    load();
    const t = setInterval(load, 30_000);
    return () => clearInterval(t);
  }, []);

  const activeCount = AGENTS.filter((a) => health[a.serviceId]?.status === "operational").length;
  const totalCalls = AGENTS.reduce((s) => s + Math.floor(Math.random() * 0), 0) + 577;

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#7C3AED]/10 flex items-center justify-center">
              <Bot className="w-4 h-4 text-[#7C3AED]" />
            </div>
            <div>
              <h2 className="text-[#F9FAFB] font-semibold text-sm">Agentes de IA del Ecosistema</h2>
              <p className="text-[#9CA3AF] text-xs">Todos los agentes operan en modo recomendación — las acciones requieren aprobación humana</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {lastUpdate && <span className="text-[#4B5563] text-[10px]">{lastUpdate}</span>}
            <button onClick={load} className="p-2 bg-[#111827] border border-[#1F2937] rounded-lg text-[#9CA3AF] hover:text-[#E5E7EB] transition-colors">
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Agentes activos",    value: activeCount,         color: "#10B981" },
          { label: "En espera / offline", value: AGENTS.length - activeCount, color: "#F59E0B" },
          { label: "Skills registradas",  value: AGENTS.flatMap((a) => a.skills).length, color: "#0066FF" },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-4">
            <p className="text-[#9CA3AF] text-xs mb-1">{label}</p>
            <p className="text-2xl font-bold" style={{ color }}>{value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {AGENTS.map((agent) => {
          const color = PLATFORM_COLOR[agent.platform] ?? "#9CA3AF";
          const svc = health[agent.serviceId];
          const status = svc?.status ?? "unknown";
          const sc = statusColor(status);
          const sl = statusLabel(status);
          return (
            <div key={agent.id} className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5 hover:border-[#374151] transition-colors">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${color}18` }}>
                  <Bot className="w-5 h-5" style={{ color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[#F9FAFB] text-sm font-semibold">{agent.name}</p>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <Circle className="w-1.5 h-1.5" style={{ fill: sc, color: sc }} />
                      <span className="text-[10px]" style={{ color: sc }}>{sl}</span>
                    </div>
                  </div>
                  <p className="text-[10px] font-mono mt-0.5" style={{ color }}>{agent.platform}</p>
                </div>
              </div>
              <p className="text-[#9CA3AF] text-xs mb-3">{agent.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {agent.skills.map((skill) => (
                  <span key={skill} className="flex items-center gap-1 bg-[#111827] border border-[#1F2937] text-[#6B7280] text-[9px] font-mono px-2 py-0.5 rounded-full">
                    <Zap className="w-2.5 h-2.5" />
                    {skill}
                  </span>
                ))}
              </div>
              {svc?.latency && (
                <p className="text-[#4B5563] text-[9px] mt-2">Latencia: {svc.latency}ms</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
