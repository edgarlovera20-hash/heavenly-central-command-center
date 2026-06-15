"use client";
import { useEffect, useState } from "react";
import { AlertOctagon, RefreshCw, XCircle, AlertTriangle } from "lucide-react";
import { apiFetch } from "@/lib/api";

interface ErrorLog {
  id: string;
  level: "error" | "warning";
  service: string;
  message: string;
  count: number;
  last_seen: string;
  resolved: boolean;
}

const MOCK: ErrorLog[] = [
  { id: "1", level: "error", service: "HD-CRM", message: "Database connection timeout after 5000ms", count: 12, last_seen: "hace 5m", resolved: false },
  { id: "2", level: "error", service: "HD-OPERATIONS", message: "Failed to sync task with HD-BRAIN: 503 Service Unavailable", count: 3, last_seen: "hace 18m", resolved: false },
  { id: "3", level: "warning", service: "HD-RH", message: "JWT token expiring in 24h for 8 active sessions", count: 1, last_seen: "hace 1h", resolved: false },
  { id: "4", level: "error", service: "HD-CORE", message: "Permission check failed for route /admin/vault — RBAC cache miss", count: 5, last_seen: "hace 2h", resolved: true },
  { id: "5", level: "warning", service: "HD-DATA-UNIFIER", message: "CSV import skipped 4 rows due to missing required fields", count: 4, last_seen: "hace 3h", resolved: true },
  { id: "6", level: "error", service: "HD-BRAIN", message: "KPI aggregation failed: NULL value in required metric 'revenue_mtd'", count: 1, last_seen: "hace 5h", resolved: true },
];

export default function ErrorsPage() {
  const [errors, setErrors] = useState<ErrorLog[]>(MOCK);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<"all" | "open" | "resolved">("open");

  function refresh() {
    setLoading(true);
    apiFetch<{ errors: ErrorLog[] }>("/errors").then((d) => setErrors(d.errors)).catch(() => {}).finally(() => setLoading(false));
  }

  const filtered = errors.filter((e) => filter === "all" ? true : filter === "open" ? !e.resolved : e.resolved);

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#EF4444]/10 flex items-center justify-center"><AlertOctagon className="w-4 h-4 text-[#EF4444]" /></div>
            <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Error Tracker</h2><p className="text-[#9CA3AF] text-xs">Errores y advertencias activos en el ecosistema</p></div>
          </div>
          <button onClick={refresh} className="p-2 bg-[#111827] border border-[#1F2937] rounded-lg text-[#9CA3AF] hover:text-[#E5E7EB] transition-colors">
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-[#0E1525] border border-[#EF4444]/20 rounded-xl p-4">
          <p className="text-[#9CA3AF] text-xs mb-1">Errores activos</p>
          <p className="text-[#EF4444] text-2xl font-bold">{errors.filter((e) => e.level === "error" && !e.resolved).length}</p>
        </div>
        <div className="bg-[#0E1525] border border-[#F59E0B]/20 rounded-xl p-4">
          <p className="text-[#9CA3AF] text-xs mb-1">Advertencias</p>
          <p className="text-[#F59E0B] text-2xl font-bold">{errors.filter((e) => e.level === "warning" && !e.resolved).length}</p>
        </div>
        <div className="bg-[#0E1525] border border-[#10B981]/20 rounded-xl p-4">
          <p className="text-[#9CA3AF] text-xs mb-1">Resueltos hoy</p>
          <p className="text-[#10B981] text-2xl font-bold">{errors.filter((e) => e.resolved).length}</p>
        </div>
      </div>

      <div className="flex gap-2">
        {(["all", "open", "resolved"] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize ${filter === f ? "bg-[#0066FF] text-white" : "bg-[#0E1525] border border-[#1F2937] text-[#9CA3AF] hover:text-[#E5E7EB]"}`}>
            {f === "all" ? "Todos" : f === "open" ? "Activos" : "Resueltos"}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((e) => (
          <div key={e.id} className={`bg-[#0E1525] border rounded-xl p-4 ${e.level === "error" ? "border-[#EF4444]/20" : "border-[#F59E0B]/20"}`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                {e.level === "error"
                  ? <XCircle className="w-4 h-4 text-[#EF4444] mt-0.5 flex-shrink-0" />
                  : <AlertTriangle className="w-4 h-4 text-[#F59E0B] mt-0.5 flex-shrink-0" />}
                <div>
                  <p className="text-[#F9FAFB] text-xs font-medium">{e.message}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[#0066FF] text-[10px] font-mono">{e.service}</span>
                    <span className="text-[#6B7280] text-[10px]">×{e.count} ocurrencias</span>
                    <span className="text-[#6B7280] text-[10px]">{e.last_seen}</span>
                  </div>
                </div>
              </div>
              {e.resolved && <span className="px-2 py-0.5 bg-[#10B981]/10 text-[#10B981] text-[10px] rounded-full flex-shrink-0">resuelto</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
