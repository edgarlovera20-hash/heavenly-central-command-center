"use client";
import { useEffect, useState } from "react";
import { Brain, Trash2, RefreshCw } from "lucide-react";
import { apiFetch } from "@/lib/api";

interface MemoryEntry {
  id: string;
  agent: string;
  key: string;
  value: string;
  created_at: string;
  ttl: number | null;
}

const MOCK: MemoryEntry[] = [
  { id: "1", agent: "FinanceAgent", key: "last_report_date", value: "2026-06-14", created_at: "2026-06-14 02:00", ttl: null },
  { id: "2", agent: "FinanceAgent", key: "pending_approvals", value: "3", created_at: "2026-06-14 09:15", ttl: 3600 },
  { id: "3", agent: "HRAgent", key: "open_positions", value: "5", created_at: "2026-06-13 11:00", ttl: 86400 },
  { id: "4", agent: "HRAgent", key: "interviews_this_week", value: "2", created_at: "2026-06-14 08:00", ttl: 86400 },
  { id: "5", agent: "OpsAgent", key: "tasks_overdue", value: "12", created_at: "2026-06-14 06:00", ttl: 3600 },
  { id: "6", agent: "OpsAgent", key: "last_sync_event", value: "task.completed:4821", created_at: "2026-06-14 14:25", ttl: 600 },
  { id: "7", agent: "BrainAgent", key: "kpi_cache_timestamp", value: "1718366400", created_at: "2026-06-14 12:00", ttl: 7200 },
];

export default function MemoryPage() {
  const [entries, setEntries] = useState<MemoryEntry[]>(MOCK);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("");

  function refresh() {
    setLoading(true);
    apiFetch<{ entries: MemoryEntry[] }>("/memory").then((d) => setEntries(d.entries)).catch(() => {}).finally(() => setLoading(false));
  }

  function remove(id: string) {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  }

  const agents = [...new Set(MOCK.map((e) => e.agent))];
  const filtered = entries.filter((e) =>
    !filter || e.agent === filter
  );

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#A855F7]/10 flex items-center justify-center"><Brain className="w-4 h-4 text-[#A855F7]" /></div>
            <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Memoria de Agentes</h2><p className="text-[#9CA3AF] text-xs">Estado persistente y contexto de los agentes de IA del ecosistema</p></div>
          </div>
          <button onClick={refresh} className="p-2 bg-[#111827] border border-[#1F2937] rounded-lg text-[#9CA3AF] hover:text-[#E5E7EB] transition-colors">
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {agents.map((agent) => {
          const count = entries.filter((e) => e.agent === agent).length;
          return (
            <div key={agent} className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-4">
              <p className="text-[#A855F7] text-xs font-semibold mb-1">{agent}</p>
              <p className="text-[#F9FAFB] text-lg font-bold">{count} <span className="text-[#9CA3AF] text-xs font-normal">entradas</span></p>
            </div>
          );
        })}
      </div>

      <div className="flex gap-2 flex-wrap">
        <button onClick={() => setFilter("")} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filter === "" ? "bg-[#0066FF] text-white" : "bg-[#0E1525] border border-[#1F2937] text-[#9CA3AF] hover:text-[#E5E7EB]"}`}>
          Todos
        </button>
        {agents.map((a) => (
          <button key={a} onClick={() => setFilter(a)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filter === a ? "bg-[#A855F7]/20 text-[#A855F7] border border-[#A855F7]/30" : "bg-[#0E1525] border border-[#1F2937] text-[#9CA3AF] hover:text-[#E5E7EB]"}`}>
            {a}
          </button>
        ))}
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1F2937]">
              {["Agente","Clave","Valor","TTL","Creado",""].map((h) => (
                <th key={h} className="text-left text-[#6B7280] text-[10px] font-semibold uppercase tracking-wider px-5 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((e) => (
              <tr key={e.id} className="border-b border-[#1F2937] last:border-0 hover:bg-[#111827]/50">
                <td className="px-5 py-3"><span className="text-[#A855F7] text-[10px] font-mono">{e.agent}</span></td>
                <td className="px-5 py-3 text-[#9CA3AF] text-xs font-mono">{e.key}</td>
                <td className="px-5 py-3"><code className="text-[#0066FF] text-[10px] bg-[#111827] px-2 py-0.5 rounded">{e.value}</code></td>
                <td className="px-5 py-3 text-[#6B7280] text-[10px]">{e.ttl ? `${e.ttl}s` : "∞"}</td>
                <td className="px-5 py-3 text-[#6B7280] text-[10px]">{e.created_at}</td>
                <td className="px-5 py-3">
                  <button onClick={() => remove(e.id)} className="p-1 text-[#6B7280] hover:text-[#EF4444] transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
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
