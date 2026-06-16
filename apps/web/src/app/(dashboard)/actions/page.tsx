"use client";
import { useState } from "react";
import { Zap, Plus, Play, CheckCircle, Clock, XCircle } from "lucide-react";

const ACTIONS = [
  { id: "1", name: "Sincronizar CRM → BRAIN", trigger: "Manual", status: "success", last: "hace 2h", category: "Sync" },
  { id: "2", name: "Backup PostgreSQL diario", trigger: "Cron 02:00", status: "success", last: "hace 8h", category: "Backup" },
  { id: "3", name: "Notificar candidatos pendientes", trigger: "Manual", status: "pending", last: "Nunca", category: "HR" },
  { id: "4", name: "Reindexar búsqueda de clientes", trigger: "Manual", status: "error", last: "hace 1d", category: "CRM" },
  { id: "5", name: "Purgar logs > 90 días", trigger: "Cron domingo", status: "success", last: "hace 3d", category: "Mantenimiento" },
  { id: "6", name: "Exportar KPIs a BigQuery", trigger: "Cron 06:00", status: "pending", last: "hace 12h", category: "Analytics" },
];

const STATUS_ICON: Record<string, React.ReactNode> = {
  success: <CheckCircle className="w-3.5 h-3.5 text-[#10B981]" />,
  pending: <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />,
  error: <XCircle className="w-3.5 h-3.5 text-[#EF4444]" />,
};

export default function ActionsPage() {
  const [running, setRunning] = useState<string | null>(null);

  function runAction(id: string) {
    setRunning(id);
    setTimeout(() => setRunning(null), 2000);
  }

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0066FF]/10 flex items-center justify-center"><Zap className="w-4 h-4 text-[#0066FF]" /></div>
            <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Acciones del Sistema</h2><p className="text-[#9CA3AF] text-xs">Automatizaciones y tareas ejecutables del ecosistema</p></div>
          </div>
          <button className="flex items-center gap-1.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors">
            <Plus className="w-3.5 h-3.5" />Nueva Acción
          </button>
        </div>
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1F2937]">
              <th className="text-left text-[#6B7280] text-[10px] font-semibold uppercase tracking-wider px-5 py-3">Acción</th>
              <th className="text-left text-[#6B7280] text-[10px] font-semibold uppercase tracking-wider px-5 py-3">Categoría</th>
              <th className="text-left text-[#6B7280] text-[10px] font-semibold uppercase tracking-wider px-5 py-3">Trigger</th>
              <th className="text-left text-[#6B7280] text-[10px] font-semibold uppercase tracking-wider px-5 py-3">Estado</th>
              <th className="text-left text-[#6B7280] text-[10px] font-semibold uppercase tracking-wider px-5 py-3">Última ejecución</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody>
            {ACTIONS.map((a) => (
              <tr key={a.id} className="border-b border-[#1F2937] last:border-0 hover:bg-[#111827]/50 transition-colors">
                <td className="px-5 py-3 text-[#F9FAFB] text-xs font-medium">{a.name}</td>
                <td className="px-5 py-3">
                  <span className="px-2 py-0.5 bg-[#0066FF]/10 text-[#0066FF] text-[10px] rounded-full">{a.category}</span>
                </td>
                <td className="px-5 py-3 text-[#9CA3AF] text-xs font-mono">{a.trigger}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-1.5">
                    {STATUS_ICON[a.status]}
                    <span className="text-xs text-[#9CA3AF] capitalize">{a.status}</span>
                  </div>
                </td>
                <td className="px-5 py-3 text-[#6B7280] text-xs">{a.last}</td>
                <td className="px-5 py-3">
                  <button
                    onClick={() => runAction(a.id)}
                    disabled={running === a.id}
                    className="flex items-center gap-1 px-2.5 py-1 bg-[#111827] border border-[#1F2937] text-[#9CA3AF] hover:text-[#0066FF] hover:border-[#0066FF]/30 rounded-lg text-xs transition-colors disabled:opacity-50"
                  >
                    <Play className="w-3 h-3" />
                    {running === a.id ? "Ejecutando..." : "Ejecutar"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
