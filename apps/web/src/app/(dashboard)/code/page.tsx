import { Code2, ExternalLink } from "lucide-react";

const ECOSYSTEM = [
  { name: "HD-CORE",         role: "Source of truth — types, RBAC, events", port: null, color: "#F59E0B" },
  { name: "HD-CRM",          role: "Gestión de clientes y cobranza",         port: 3002, color: "#10B981" },
  { name: "HD-RH",           role: "Reclutamiento y recursos humanos",       port: null, color: "#A78BFA" },
  { name: "HD-BRAIN",        role: "KPIs, riesgos e inteligencia",           port: 3003, color: "#0066FF" },
  { name: "HD-OPERATIONS",   role: "Operaciones diarias y productividad",    port: 3005, color: "#F59E0B" },
  { name: "HD-ADMIN",        role: "Usuarios, roles y finanzas",             port: 3001, color: "#0066FF" },
  { name: "HD-WEB",          role: "Portal público — captación de leads",    port: 3000, color: "#10B981" },
  { name: "HD-DATA-UNIFIER", role: "Unificación inteligente de datos",       port: 3010, color: "#06B6D4" },
  { name: "HD-CENTRAL",      role: "Esta app — Command Center",              port: 4000, color: "#0066FF" },
];

export default function CodePage() {
  return (
    <div className="space-y-6">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#0066FF]/10 flex items-center justify-center"><Code2 className="w-4 h-4 text-[#0066FF]" /></div>
          <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Ecosystem Code Viewer</h2><p className="text-[#9CA3AF] text-xs">Vista del ecosistema completo — 8 repositorios, branch activo y estado de CI</p></div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {ECOSYSTEM.map((app) => (
          <div key={app.name} className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold font-mono" style={{ color: app.color }}>{app.name}</span>
              {app.port && <span className="text-[#4B5563] text-[10px] font-mono">:{app.port}</span>}
            </div>
            <p className="text-[#9CA3AF] text-xs">{app.role}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-4">
        <div className="flex items-center gap-2 mb-3"><Code2 className="w-3.5 h-3.5 text-[#0066FF]" /><span className="text-[#F9FAFB] text-xs font-semibold">Branch activo en todos los repos</span></div>
        <code className="text-[#0066FF] text-xs font-mono bg-[#111827] px-3 py-1.5 rounded-lg block">main</code>
        <p className="text-[#6B7280] text-xs mt-2">Conecta GitHub App para ver diff, commits y CI status en tiempo real.</p>
      </div>
    </div>
  );
}
