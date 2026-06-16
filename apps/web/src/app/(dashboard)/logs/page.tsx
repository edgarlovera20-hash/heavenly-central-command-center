"use client";
import { useState } from "react";
import { ScrollText, RefreshCw } from "lucide-react";

const LEVELS = ["ALL", "ERROR", "WARN", "INFO", "DEBUG"] as const;

const RAW_LOGS = [
  { level: "INFO",  service: "HD-CORE",       ts: "2026-06-14 14:32:01", msg: "User auth verified — edgar@heavenlydreams.com.mx" },
  { level: "INFO",  service: "HD-CRM",         ts: "2026-06-14 14:31:45", msg: "Lead created: id=8821, source=web_form" },
  { level: "WARN",  service: "HD-BRAIN",       ts: "2026-06-14 14:30:12", msg: "KPI metric 'revenue_mtd' returned null — using cache" },
  { level: "ERROR", service: "HD-CRM",         ts: "2026-06-14 14:28:33", msg: "DB connection timeout after 5000ms — pool exhausted" },
  { level: "INFO",  service: "HD-RH",          ts: "2026-06-14 14:27:11", msg: "Candidate status updated: id=530, status=interview_scheduled" },
  { level: "DEBUG", service: "HD-CORE",        ts: "2026-06-14 14:26:55", msg: "RBAC cache miss for user_id=88, fetching from DB" },
  { level: "INFO",  service: "HD-OPERATIONS",  ts: "2026-06-14 14:25:40", msg: "Task #4821 completed by user_id=12" },
  { level: "ERROR", service: "HD-OPERATIONS",  ts: "2026-06-14 14:22:18", msg: "Event sync failed: POST http://brain:3003/api/events/ingest — 503" },
  { level: "INFO",  service: "HD-BRAIN",       ts: "2026-06-14 14:20:03", msg: "KPI aggregation completed: 128 metrics processed" },
  { level: "WARN",  service: "HD-CORE",        ts: "2026-06-14 14:18:44", msg: "JWT token expiry in 23h for session_id=9912" },
  { level: "DEBUG", service: "HD-CRM",         ts: "2026-06-14 14:15:30", msg: "WhatsApp webhook received: event=message, from=+525512345678" },
  { level: "INFO",  service: "HD-CORE",        ts: "2026-06-14 14:10:01", msg: "Audit log written: action=role_changed, user_id=5" },
];

const LEVEL_COLOR: Record<string, string> = {
  ERROR: "#EF4444",
  WARN: "#F59E0B",
  INFO: "#0066FF",
  DEBUG: "#9CA3AF",
};

type Level = typeof LEVELS[number];

export default function LogsPage() {
  const [level, setLevel] = useState<Level>("ALL");
  const [search, setSearch] = useState("");

  const filtered = RAW_LOGS.filter((l) => {
    const matchLevel = level === "ALL" || l.level === level;
    const matchSearch = !search || l.msg.toLowerCase().includes(search.toLowerCase()) || l.service.toLowerCase().includes(search.toLowerCase());
    return matchLevel && matchSearch;
  });

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0066FF]/10 flex items-center justify-center"><ScrollText className="w-4 h-4 text-[#0066FF]" /></div>
            <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Logs del Ecosistema</h2><p className="text-[#9CA3AF] text-xs">Registros en tiempo real de todos los servicios HD</p></div>
          </div>
          <button className="p-2 bg-[#111827] border border-[#1F2937] rounded-lg text-[#9CA3AF] hover:text-[#E5E7EB] transition-colors">
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex gap-1">
          {LEVELS.map((l) => (
            <button key={l} onClick={() => setLevel(l)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${level === l ? "bg-[#0066FF] text-white" : "bg-[#0E1525] border border-[#1F2937] text-[#9CA3AF] hover:text-[#E5E7EB]"}`}>
              {l}
            </button>
          ))}
        </div>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Filtrar logs..." className="flex-1 min-w-48 bg-[#0E1525] border border-[#1F2937] text-[#F9FAFB] placeholder-[#6B7280] rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-[#0066FF]" />
      </div>

      <div className="bg-[#0A0F1C] border border-[#1F2937] rounded-xl overflow-hidden font-mono">
        <div className="p-4 space-y-1 overflow-y-auto" style={{ maxHeight: "calc(100vh - 320px)", minHeight: "400px" }}>
          {filtered.map((log, i) => (
            <div key={i} className="flex items-start gap-3 text-[11px] hover:bg-[#111827]/50 px-1 py-0.5 rounded">
              <span className="text-[#374151] flex-shrink-0">{log.ts}</span>
              <span className="w-14 flex-shrink-0 font-bold" style={{ color: LEVEL_COLOR[log.level] }}>{log.level}</span>
              <span className="text-[#0066FF] w-32 flex-shrink-0">{log.service}</span>
              <span className="text-[#9CA3AF]">{log.msg}</span>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="text-[#6B7280] text-xs text-center py-8">No hay logs que coincidan con el filtro</p>
          )}
        </div>
      </div>
    </div>
  );
}
