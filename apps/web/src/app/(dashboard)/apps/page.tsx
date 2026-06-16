"use client";
import { useEffect, useState } from "react";
import { AppWindow, Plus, RefreshCw, ExternalLink } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { StatusBadge } from "@/components/StatusBadge";
import type { BadgeVariant } from "@/components/StatusBadge";

interface App { id: string; name: string; url: string; status: string; port: number | null; }

function statusVariant(s: string): BadgeVariant {
  if (s === "operational") return "success";
  if (s === "degraded") return "warning";
  return "neutral";
}

export default function AppsPage() {
  const [apps, setApps] = useState<App[]>([]);
  const [loading, setLoading] = useState(true);

  function load() {
    setLoading(true);
    apiFetch<{ apps: App[] }>("/apps").then((d) => setApps(d.apps)).catch(() => {}).finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0066FF]/10 flex items-center justify-center"><AppWindow className="w-4 h-4 text-[#0066FF]" /></div>
            <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Aplicaciones del Ecosistema</h2><p className="text-[#9CA3AF] text-xs">Estado y acceso a cada plataforma</p></div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={load} className="p-2 bg-[#111827] border border-[#1F2937] rounded-lg text-[#9CA3AF] hover:text-[#E5E7EB] transition-colors"><RefreshCw className="w-3.5 h-3.5" /></button>
            <button className="flex items-center gap-1.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"><Plus className="w-3.5 h-3.5" />Registrar App</button>
          </div>
        </div>
      </div>

      {loading ? <div className="text-[#6B7280] text-sm text-center py-8">Cargando...</div> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {apps.map((app) => (
            <div key={app.id} className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5 hover:border-[#374151] transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="w-9 h-9 rounded-lg bg-[#0066FF]/10 flex items-center justify-center">
                  <AppWindow className="w-4.5 h-4.5 text-[#0066FF]" />
                </div>
                <StatusBadge label={app.status} variant={statusVariant(app.status)} />
              </div>
              <p className="text-[#F9FAFB] text-sm font-semibold mb-1">{app.name}</p>
              {app.port && <p className="text-[#6B7280] text-xs mb-3">Puerto: {app.port}</p>}
              <a href={app.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#0066FF] text-xs hover:underline">
                <ExternalLink className="w-3 h-3" />{app.url}
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
