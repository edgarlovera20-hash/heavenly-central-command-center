"use client";
import { useEffect, useState } from "react";
import { Database, ExternalLink, Upload, CheckCircle, XCircle, Clock, RefreshCw, FileSpreadsheet } from "lucide-react";
import { apiFetch } from "@/lib/api";

interface ServiceHealth {
  id: string;
  status: "operational" | "degraded" | "offline" | "unknown";
  latency: number | null;
}

const RECENT_JOBS = [
  { id: "bbaa7619", name: "BASE_UNIFICADA_HEAVENLY_DREAMS", files: 2, rows: 1842, status: "done", createdAt: "2026-06-14T10:30:00Z", format: "xlsx" },
  { id: "c3f9aa12", name: "Clientes_Q2_2026_merged",        files: 3, rows: 943,  status: "done", createdAt: "2026-06-12T14:15:00Z", format: "csv"  },
  { id: "a7d2bc55", name: "Candidatos_mayo_unificado",       files: 2, rows: 530,  status: "done", createdAt: "2026-06-10T09:00:00Z", format: "xlsx" },
];

function statusIcon(s: string) {
  if (s === "done") return <CheckCircle className="w-3.5 h-3.5 text-[#10B981]" />;
  if (s === "error") return <XCircle className="w-3.5 h-3.5 text-[#EF4444]" />;
  return <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />;
}

export default function DataUnifierPage() {
  const [svcStatus, setSvcStatus] = useState<ServiceHealth | null>(null);
  const [loading, setLoading] = useState(true);

  function load() {
    setLoading(true);
    apiFetch<{ services: ServiceHealth[] }>("/ecosystem/health")
      .then((d) => {
        const svc = d.services.find((s) => s.id === "HD-DATA-UNIFIER");
        setSvcStatus(svc ?? null);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  const isOnline = svcStatus?.status === "operational";

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#06B6D4]/10 flex items-center justify-center">
              <Database className="w-4 h-4 text-[#06B6D4]" />
            </div>
            <div>
              <h2 className="text-[#F9FAFB] font-semibold text-sm">HD-DATA-UNIFIER</h2>
              <p className="text-[#9CA3AF] text-xs">Unificación inteligente de bases de datos — CSV y Excel</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={load} className="p-2 bg-[#111827] border border-[#1F2937] rounded-lg text-[#9CA3AF] hover:text-[#E5E7EB] transition-colors">
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            </button>
            <a
              href="http://localhost:3010"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-[#06B6D4] hover:bg-[#0891B2] text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Abrir app
            </a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className={`bg-[#0E1525] border rounded-xl p-4 ${isOnline ? "border-[#10B981]/30" : "border-[#EF4444]/30"}`}>
          <p className="text-[#9CA3AF] text-xs mb-1">Estado del servicio</p>
          <div className="flex items-center gap-2 mt-2">
            {loading ? (
              <span className="text-[#6B7280] text-sm">Verificando...</span>
            ) : isOnline ? (
              <><CheckCircle className="w-5 h-5 text-[#10B981]" /><span className="text-[#10B981] font-semibold text-sm">Operacional</span></>
            ) : (
              <><XCircle className="w-5 h-5 text-[#EF4444]" /><span className="text-[#EF4444] font-semibold text-sm">Sin conexión</span></>
            )}
          </div>
          {svcStatus?.latency && (
            <p className="text-[#4B5563] text-[10px] mt-1">{svcStatus.latency}ms latencia</p>
          )}
        </div>
        <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-4">
          <p className="text-[#9CA3AF] text-xs mb-1">Puerto</p>
          <p className="text-[#F9FAFB] text-2xl font-bold">3010</p>
        </div>
        <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-4">
          <p className="text-[#9CA3AF] text-xs mb-1">Trabajos históricos</p>
          <p className="text-[#F9FAFB] text-2xl font-bold">{RECENT_JOBS.length}</p>
        </div>
      </div>

      {!isOnline && !loading && (
        <div className="bg-[#F59E0B]/5 border border-[#F59E0B]/20 rounded-xl p-4 flex items-start gap-3">
          <Clock className="w-4 h-4 text-[#F59E0B] mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-[#F59E0B] text-xs font-medium">Servicio no disponible</p>
            <p className="text-[#9CA3AF] text-[10px] mt-1">
              HD-DATA-UNIFIER no está corriendo. Inícialo con{" "}
              <code className="text-[#06B6D4] bg-[#111827] px-1 rounded">npm run dev</code>{" "}
              en la carpeta <code className="text-[#06B6D4] bg-[#111827] px-1 rounded">HD-DATA-UNIFIER/</code>
            </p>
          </div>
        </div>
      )}

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-[#1F2937] flex items-center justify-between">
          <p className="text-[#6B7280] text-[10px] font-semibold uppercase tracking-widest">Últimas Unificaciones</p>
          <a href="http://localhost:3010" target="_blank" rel="noopener noreferrer" className="text-[#06B6D4] text-[10px] hover:underline flex items-center gap-1">
            <ExternalLink className="w-2.5 h-2.5" />Ver todas
          </a>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1F2937]">
              {["Archivo generado", "Archivos fusionados", "Filas", "Formato", "Fecha", "Estado"].map((h) => (
                <th key={h} className="text-left text-[#6B7280] text-[10px] font-semibold uppercase tracking-wider px-5 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {RECENT_JOBS.map((job) => (
              <tr key={job.id} className="border-b border-[#1F2937] last:border-0 hover:bg-[#111827]/50 transition-colors">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheet className="w-3.5 h-3.5 text-[#10B981] flex-shrink-0" />
                    <span className="text-[#F9FAFB] text-xs font-medium truncate max-w-48">{job.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3 text-[#9CA3AF] text-xs">{job.files} archivos</td>
                <td className="px-5 py-3 text-[#9CA3AF] text-xs font-mono">{job.rows.toLocaleString()}</td>
                <td className="px-5 py-3">
                  <span className="px-2 py-0.5 bg-[#10B981]/10 text-[#10B981] text-[10px] rounded-full uppercase font-mono">{job.format}</span>
                </td>
                <td className="px-5 py-3 text-[#6B7280] text-xs">
                  {new Date(job.createdAt).toLocaleDateString("es-MX", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-1.5">
                    {statusIcon(job.status)}
                    <span className="text-xs text-[#9CA3AF]">{job.status}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <p className="text-[#6B7280] text-[10px] font-semibold uppercase tracking-widest mb-4">Capacidades del Agente Archivista</p>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { title: "Fusión inteligente",        desc: "Combina múltiples CSV/Excel detectando columnas equivalentes automáticamente" },
            { title: "Control de calidad",         desc: "Valida emails, teléfonos y fechas con reglas de negocio configurables" },
            { title: "Deduplicación",              desc: "Elimina registros duplicados manteniendo la versión más completa" },
            { title: "Exportación flexible",       desc: "Genera el resultado en XLSX o CSV listo para importar a cualquier plataforma" },
            { title: "Reporte de fusión",          desc: "Detalla qué columnas se mapearon, cuántas filas se descartaron y por qué" },
            { title: "Historial de trabajos",      desc: "Guarda todos los archivos de entrada y resultados para auditoría y reproducibilidad" },
          ].map(({ title, desc }) => (
            <div key={title} className="bg-[#111827] border border-[#1F2937] rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1.5">
                <Upload className="w-3.5 h-3.5 text-[#06B6D4]" />
                <p className="text-[#E5E7EB] text-xs font-medium">{title}</p>
              </div>
              <p className="text-[#6B7280] text-[10px] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
