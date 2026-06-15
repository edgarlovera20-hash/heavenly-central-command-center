"use client";
import { useEffect, useState } from "react";
import { Activity, RefreshCw, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { apiFetch } from "@/lib/api";

interface KpiItem {
  id: string;
  displayName?: string;
  label?: string;
  value: number;
  unit: string;
  trend: string;
  deltaPct?: number;
  platform: string;
}

const PLATFORM_COLORS: Record<string, string> = {
  "HD-CRM": "#0066FF",
  "HD-RH": "#7C3AED",
  "HD-BRAIN": "#10B981",
  "HD-OPERATIONS": "#F59E0B",
  "HD-ADMIN": "#EF4444",
  "HD-CENTRAL": "#0066FF",
};

function formatValue(v: number, unit: string): string {
  if (unit === "MXN" || unit === "clientes" || unit === "vacantes") {
    if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`;
    if (v >= 1_000) return `${(v / 1_000).toFixed(1)}K`;
  }
  return v.toLocaleString("es-MX");
}

function TrendIcon({ trend, delta }: { trend: string; delta?: number }) {
  if (trend === "up" || (delta !== undefined && delta > 0))
    return <TrendingUp className="w-3.5 h-3.5 text-[#10B981]" />;
  if (trend === "down" || (delta !== undefined && delta < 0))
    return <TrendingDown className="w-3.5 h-3.5 text-[#EF4444]" />;
  return <Minus className="w-3.5 h-3.5 text-[#6B7280]" />;
}

export default function KpisPage() {
  const [kpis, setKpis] = useState<KpiItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<string>("");

  function load() {
    setLoading(true);
    apiFetch<{ kpis: KpiItem[] }>("/kpis")
      .then((d) => {
        setKpis(d.kpis);
        setLastUpdate(new Date().toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" }));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  const byPlatform = kpis.reduce<Record<string, KpiItem[]>>((acc, k) => {
    const plat = k.platform ?? "HD-BRAIN";
    acc[plat] = [...(acc[plat] ?? []), k];
    return acc;
  }, {});

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#10B981]/10 flex items-center justify-center">
              <Activity className="w-4 h-4 text-[#10B981]" />
            </div>
            <div>
              <h2 className="text-[#F9FAFB] font-semibold text-sm">Panel de KPIs</h2>
              <p className="text-[#9CA3AF] text-xs">Indicadores clave del ecosistema en tiempo real</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {lastUpdate && <span className="text-[#4B5563] text-[10px]">Actualizado {lastUpdate}</span>}
            <button
              onClick={load}
              className="p-2 bg-[#111827] border border-[#1F2937] rounded-lg text-[#9CA3AF] hover:text-[#E5E7EB] transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-4 animate-pulse h-28" />
          ))}
        </div>
      ) : kpis.length === 0 ? (
        <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-8 text-center">
          <p className="text-[#6B7280] text-sm">Sin KPIs disponibles.</p>
          <p className="text-[#4B5563] text-xs mt-1">Inicia HD-BRAIN en el puerto 3003 para ver datos reales.</p>
        </div>
      ) : (
        Object.entries(byPlatform).map(([platform, items]) => {
          const color = PLATFORM_COLORS[platform] ?? "#9CA3AF";
          return (
            <div key={platform}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1.5 h-4 rounded-full" style={{ backgroundColor: color }} />
                <p className="text-[#6B7280] text-[10px] font-semibold uppercase tracking-widest">{platform}</p>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((kpi) => {
                  const name = kpi.displayName ?? kpi.label ?? kpi.id;
                  const delta = kpi.deltaPct;
                  const deltaPositive = delta !== undefined && delta > 0;
                  const deltaNegative = delta !== undefined && delta < 0;
                  return (
                    <div
                      key={kpi.id}
                      className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-4 hover:border-[#374151] transition-colors"
                      style={{ borderTopColor: color, borderTopWidth: 2 }}
                    >
                      <p className="text-[#9CA3AF] text-xs mb-2">{name}</p>
                      <div className="flex items-end justify-between">
                        <p className="text-[#F9FAFB] text-2xl font-bold" style={{ fontFamily: "Poppins, sans-serif" }}>
                          {formatValue(kpi.value, kpi.unit)}
                        </p>
                        <TrendIcon trend={kpi.trend} delta={delta} />
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <p className="text-[#6B7280] text-[10px]">{kpi.unit}</p>
                        {delta !== undefined && (
                          <span
                            className={`text-[10px] font-medium ${
                              deltaPositive ? "text-[#10B981]" : deltaNegative ? "text-[#EF4444]" : "text-[#6B7280]"
                            }`}
                          >
                            {deltaPositive ? "+" : ""}{delta.toFixed(1)}%
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
