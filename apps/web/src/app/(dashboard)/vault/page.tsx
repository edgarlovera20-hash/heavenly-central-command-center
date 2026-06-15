"use client";
import { useEffect, useState } from "react";
import { Key, Plus, RefreshCw, Eye, EyeOff } from "lucide-react";
import { apiFetch } from "@/lib/api";

interface Secret { id: string; name: string; description: string; platform: string; updatedAt: string; }

export default function VaultPage() {
  const [secrets, setSecrets] = useState<Secret[]>([]);
  const [loading, setLoading] = useState(true);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());

  useEffect(() => {
    apiFetch<{ secrets: Secret[] }>("/vault").then((d) => setSecrets(d.secrets)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  function toggle(id: string) {
    setRevealed((prev) => { const next = new Set(prev); next.has(id) ? next.delete(id) : next.add(id); return next; });
  }

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0066FF]/10 flex items-center justify-center"><Key className="w-4 h-4 text-[#0066FF]" /></div>
            <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Vault de Secretos</h2><p className="text-[#9CA3AF] text-xs">Almacenamiento seguro de credenciales y secrets</p></div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 bg-[#111827] border border-[#1F2937] rounded-lg text-[#9CA3AF] hover:text-[#E5E7EB] transition-colors"><RefreshCw className="w-3.5 h-3.5" /></button>
            <button className="flex items-center gap-1.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"><Plus className="w-3.5 h-3.5" />Agregar Secreto</button>
          </div>
        </div>
      </div>
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl overflow-hidden">
        {loading ? <div className="p-8 text-center text-[#6B7280] text-sm">Cargando...</div>
        : secrets.length === 0 ? <div className="p-8 text-center text-[#6B7280] text-sm">No hay secretos almacenados.</div>
        : secrets.map((s, i) => (
          <div key={s.id} className={`flex items-center gap-4 px-4 py-3 hover:bg-[#111827] transition-colors ${i < secrets.length - 1 ? "border-b border-[#1F2937]" : ""}`}>
            <div className="flex-1 min-w-0">
              <p className="text-[#F9FAFB] text-xs font-medium">{s.name}</p>
              <p className="text-[#6B7280] text-[10px]">{s.platform} · {s.description}</p>
            </div>
            <span className="font-mono text-xs text-[#9CA3AF]">{revealed.has(s.id) ? "••••••••" : "••••••••"}</span>
            <button onClick={() => toggle(s.id)} className="text-[#6B7280] hover:text-[#9CA3AF] transition-colors">
              {revealed.has(s.id) ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
