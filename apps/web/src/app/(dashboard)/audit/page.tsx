"use client";
import { useEffect, useState } from "react";
import { ClipboardList } from "lucide-react";
import { apiFetch } from "@/lib/api";

interface AuditEntry { id: string; actorType: string; action: string; resourceType: string; module: string | null; riskLevel: string; createdAt: string; userId: string | null; }

const RISK_COLORS: Record<string, string> = {
  info:     "bg-[#0066FF]/20 text-[#0066FF]",
  warning:  "bg-[#F59E0B]/20 text-[#F59E0B]",
  critical: "bg-[#EF4444]/20 text-[#EF4444]",
  security: "bg-[#A78BFA]/20 text-[#A78BFA]",
};

export default function AuditPage() {
  const [logs, setLogs] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ logs: AuditEntry[] }>("/audit").then((d) => setLogs(d.logs)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#0066FF]/10 flex items-center justify-center"><ClipboardList className="w-4 h-4 text-[#0066FF]" /></div>
          <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Registro de Auditoría</h2><p className="text-[#9CA3AF] text-xs">Historial de acciones sensibles del ecosistema</p></div>
        </div>
      </div>
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl overflow-hidden">
        {loading ? <div className="p-8 text-center text-[#6B7280] text-sm">Cargando...</div>
        : logs.length === 0 ? <div className="p-8 text-center text-[#6B7280] text-sm">Sin registros de auditoría.</div>
        : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-[#1F2937]">
              {["Acción","Recurso","Módulo","Riesgo","Fecha"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-[#6B7280] font-medium text-xs">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="border-b border-[#1F2937] last:border-0 hover:bg-[#111827] transition-colors">
                  <td className="px-4 py-3 text-[#F9FAFB] text-xs font-medium">{log.action}</td>
                  <td className="px-4 py-3 text-[#9CA3AF] text-xs">{log.resourceType}</td>
                  <td className="px-4 py-3 text-[#6B7280] text-xs">{log.module ?? "—"}</td>
                  <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full ${RISK_COLORS[log.riskLevel] ?? "bg-[#374151] text-[#9CA3AF]"}`}>{log.riskLevel}</span></td>
                  <td className="px-4 py-3 text-[#6B7280] text-xs">{new Date(log.createdAt).toLocaleString("es-MX")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
