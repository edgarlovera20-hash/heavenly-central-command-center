import { Globe, Settings } from "lucide-react";

const DOMAINS = [
  { label: "Central Command Center", value: "central.heavenlydreams.com.mx", note: "Esta app — dominio exclusivo" },
  { label: "Admin Básico",           value: "admin.heavenlydreams.com.mx",   note: "App básica existente — separada" },
  { label: "CRM",                    value: "crm.heavenlydreams.com.mx",     note: "Plataforma de clientes" },
  { label: "Recursos Humanos",       value: "rh.heavenlydreams.com.mx",      note: "Reclutamiento y RRHH" },
  { label: "Operaciones",            value: "ops.heavenlydreams.com.mx",     note: "Plataforma operativa" },
  { label: "Control Tower",          value: "brain.heavenlydreams.com.mx",   note: "KPIs y riesgo" },
  { label: "Portal Público",         value: "heavenlydreams.com.mx",         note: "Sitio web corporativo" },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#0066FF]/10 flex items-center justify-center"><Settings className="w-4 h-4 text-[#0066FF]" /></div>
          <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Configuración del Sistema</h2><p className="text-[#9CA3AF] text-xs">Ajustes globales del Central Command Center</p></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-2 mb-3"><Globe className="w-4 h-4 text-[#0066FF]" /><h3 className="text-[#F9FAFB] font-semibold text-sm">Dominios</h3></div>
          {DOMAINS.map((d) => (
            <div key={d.value} className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[#E5E7EB] text-xs font-medium">{d.label}</p>
                <p className="text-[#6B7280] text-[10px]">{d.note}</p>
              </div>
              <code className="text-[#0066FF] text-[10px] font-mono bg-[#111827] px-2 py-0.5 rounded flex-shrink-0">{d.value}</code>
            </div>
          ))}
        </div>

        <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4"><Settings className="w-4 h-4 text-[#9CA3AF]" /><h3 className="text-[#F9FAFB] font-semibold text-sm">Variables de entorno</h3></div>
          <div className="space-y-3">
            {[
              { key: "API_BASE_URL",        val: "http://localhost:3006" },
              { key: "JWT_SECRET",          val: "••••••••" },
              { key: "ADMIN_EMAIL",         val: "admin@heavenlydreams.com.mx" },
              { key: "BRAIN_EVENTS_URL",    val: "http://localhost:3003/api/events/ingest" },
            ].map(({ key, val }) => (
              <div key={key} className="flex items-center gap-3">
                <code className="text-[#9CA3AF] text-[10px] font-mono w-40 flex-shrink-0">{key}</code>
                <code className="text-[#6B7280] text-[10px] font-mono">{val}</code>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
