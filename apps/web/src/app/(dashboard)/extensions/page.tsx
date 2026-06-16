"use client";
import { useState } from "react";
import { Puzzle, ToggleLeft, ToggleRight, ExternalLink } from "lucide-react";

const EXTENSIONS = [
  { id: "ext-1", name: "HD Data Importer", description: "Importa CSV/Excel a cualquier entidad del ecosistema con validación automática.", version: "1.2.0", category: "Data", enabled: true },
  { id: "ext-2", name: "WhatsApp Notifier", description: "Envía notificaciones automáticas via WhatsApp Business cuando ocurren eventos críticos.", version: "0.9.1", category: "Comunicación", enabled: true },
  { id: "ext-3", name: "Google Workspace Sync", description: "Sincroniza usuarios y calendarios con Google Workspace.", version: "2.0.3", category: "Integración", enabled: false },
  { id: "ext-4", name: "AI Finance Analyzer", description: "Analiza transacciones y genera reportes con IA.", version: "1.0.0", category: "IA", enabled: true },
  { id: "ext-5", name: "Audit Reporter", description: "Genera reportes de auditoría en PDF y los envía por email automáticamente.", version: "1.1.2", category: "Auditoría", enabled: false },
  { id: "ext-6", name: "Slack Integration", description: "Envía alertas del ecosistema a canales de Slack.", version: "1.3.0", category: "Comunicación", enabled: false },
  { id: "ext-7", name: "KPI Forecaster", description: "Predice tendencias de KPIs con modelos de ML entrenados en datos históricos.", version: "0.8.0", category: "IA", enabled: false },
  { id: "ext-8", name: "GDPR Compliance Tool", description: "Audita y gestiona datos personales conforme a regulaciones de privacidad.", version: "1.0.1", category: "Compliance", enabled: true },
];

const CATEGORY_COLOR: Record<string, string> = {
  Data: "#0066FF",
  Comunicación: "#25D366",
  Integración: "#F59E0B",
  IA: "#A855F7",
  Auditoría: "#9CA3AF",
  Compliance: "#EF4444",
};

export default function ExtensionsPage() {
  const [extensions, setExtensions] = useState(EXTENSIONS);

  function toggle(id: string) {
    setExtensions((prev) => prev.map((e) => e.id === id ? { ...e, enabled: !e.enabled } : e));
  }

  const enabled = extensions.filter((e) => e.enabled).length;

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#A855F7]/10 flex items-center justify-center"><Puzzle className="w-4 h-4 text-[#A855F7]" /></div>
            <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Extensiones del Ecosistema</h2><p className="text-[#9CA3AF] text-xs">Módulos adicionales y plugins del Central Command Center</p></div>
          </div>
          <div className="text-right">
            <p className="text-[#F9FAFB] text-sm font-bold">{enabled}<span className="text-[#9CA3AF] font-normal text-xs"> / {extensions.length} activas</span></p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {extensions.map((ext) => {
          const color = CATEGORY_COLOR[ext.category] ?? "#9CA3AF";
          return (
            <div key={ext.id} className={`bg-[#0E1525] border rounded-xl p-4 transition-colors ${ext.enabled ? "border-[#1F2937]" : "border-[#1F2937] opacity-60"}`}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-[#F9FAFB] text-xs font-semibold">{ext.name}</p>
                    <span className="text-[#6B7280] text-[9px] font-mono">v{ext.version}</span>
                  </div>
                  <span className="px-1.5 py-0.5 text-[9px] rounded-full" style={{ backgroundColor: `${color}20`, color }}>{ext.category}</span>
                </div>
                <button onClick={() => toggle(ext.id)} className="ml-2 flex-shrink-0">
                  {ext.enabled
                    ? <ToggleRight className="w-5 h-5 text-[#0066FF]" />
                    : <ToggleLeft className="w-5 h-5 text-[#374151]" />}
                </button>
              </div>
              <p className="text-[#6B7280] text-[10px] leading-relaxed">{ext.description}</p>
              <div className="mt-3 flex items-center gap-2">
                <a href="#" className="text-[#0066FF] text-[10px] flex items-center gap-1 hover:underline"><ExternalLink className="w-2.5 h-2.5" />Documentación</a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
