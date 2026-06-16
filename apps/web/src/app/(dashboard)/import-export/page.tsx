"use client";
import { useState } from "react";
import { Database, Upload, Download } from "lucide-react";

const ENTITIES = ["Usuarios","Clientes","Candidatos","Tareas","KPIs","Auditoría","Roles"];
const FORMATS = ["CSV","Excel (.xlsx)","JSON"];
const DESTINATIONS = ["PostgreSQL","BigQuery","S3"];

export default function ImportExportPage() {
  const [tab, setTab] = useState<"import"|"export">("import");
  const [entity, setEntity] = useState(ENTITIES[0]);
  const [format, setFormat] = useState(FORMATS[0]);
  const [dest, setDest] = useState(DESTINATIONS[0]);

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-lg bg-[#0066FF]/10 flex items-center justify-center"><Database className="w-4 h-4 text-[#0066FF]" /></div>
          <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Database Import/Export Center</h2><p className="text-[#9CA3AF] text-xs">Importa, exporta y migra datos del ecosistema de forma controlada</p></div>
        </div>
        <div className="mt-3 bg-[#0066FF]/10 border border-[#0066FF]/30 rounded-lg px-3 py-2 flex items-center gap-2">
          <span className="text-[#0066FF] text-xs">Todas las operaciones pasan por revisión de agente antes de ejecutarse.</span>
        </div>
      </div>

      <div className="flex gap-2">
        {(["import","export"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${tab===t?"bg-[#0066FF] text-white":"bg-[#0E1525] border border-[#1F2937] text-[#9CA3AF] hover:text-[#E5E7EB]"}`}>
            {t==="import"?"Importar Datos":"Exportar Datos"}
          </button>
        ))}
      </div>

      {tab === "import" ? (
        <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[#9CA3AF] text-xs mb-1.5">Entidad destino</label>
              <select value={entity} onChange={e=>setEntity(e.target.value)} className="w-full bg-[#111827] border border-[#1F2937] text-[#F9FAFB] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#0066FF]">
                {ENTITIES.map(e=><option key={e}>{e}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[#9CA3AF] text-xs mb-1.5">Formato</label>
              <select value={format} onChange={e=>setFormat(e.target.value)} className="w-full bg-[#111827] border border-[#1F2937] text-[#F9FAFB] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#0066FF]">
                {FORMATS.map(f=><option key={f}>{f}</option>)}
              </select>
            </div>
          </div>
          <div className="border-2 border-dashed border-[#1F2937] rounded-xl p-8 text-center hover:border-[#374151] transition-colors">
            <Upload className="w-8 h-8 text-[#374151] mx-auto mb-2" />
            <p className="text-[#9CA3AF] text-sm">Arrastra tu archivo aquí</p>
            <p className="text-[#6B7280] text-xs mt-1">El agente HD Data Import analizará columnas y creará vista previa antes de importar.</p>
          </div>
          <button className="flex items-center gap-1.5 bg-[#0066FF] hover:bg-[#0052CC] text-white px-4 py-2 rounded-lg text-xs font-medium transition-colors"><Upload className="w-3.5 h-3.5" />Analizar archivo</button>
        </div>
      ) : (
        <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5 space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-[#9CA3AF] text-xs mb-1.5">Entidad</label>
              <select value={entity} onChange={e=>setEntity(e.target.value)} className="w-full bg-[#111827] border border-[#1F2937] text-[#F9FAFB] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#0066FF]">
                {ENTITIES.map(e=><option key={e}>{e}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[#9CA3AF] text-xs mb-1.5">Formato</label>
              <select value={format} onChange={e=>setFormat(e.target.value)} className="w-full bg-[#111827] border border-[#1F2937] text-[#F9FAFB] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#0066FF]">
                {FORMATS.map(f=><option key={f}>{f}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[#9CA3AF] text-xs mb-1.5">Destino</label>
              <select value={dest} onChange={e=>setDest(e.target.value)} className="w-full bg-[#111827] border border-[#1F2937] text-[#F9FAFB] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#0066FF]">
                {DESTINATIONS.map(d=><option key={d}>{d}</option>)}
              </select>
            </div>
          </div>
          <button className="flex items-center gap-1.5 bg-[#0066FF] hover:bg-[#0052CC] text-white px-4 py-2 rounded-lg text-xs font-medium transition-colors"><Download className="w-3.5 h-3.5" />Crear exportación</button>
        </div>
      )}
    </div>
  );
}
