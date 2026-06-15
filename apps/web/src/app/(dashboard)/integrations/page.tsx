"use client";
import { useEffect, useState } from "react";
import { Link2, RefreshCw, CheckCircle, XCircle } from "lucide-react";
import { apiFetch } from "@/lib/api";

interface Integration { id: string; name: string; status: string; last_sync: string; }

const MOCK: Integration[] = [
  { id: "1", name: "Google Workspace", status: "connected", last_sync: "hace 10m" },
  { id: "2", name: "Microsoft 365", status: "disconnected", last_sync: "Nunca" },
  { id: "3", name: "WhatsApp Business", status: "connected", last_sync: "hace 2m" },
  { id: "4", name: "Stripe", status: "connected", last_sync: "hace 30m" },
  { id: "5", name: "Twilio SMS", status: "disconnected", last_sync: "Nunca" },
  { id: "6", name: "SendGrid", status: "connected", last_sync: "hace 1h" },
  { id: "7", name: "GitHub", status: "connected", last_sync: "hace 5m" },
  { id: "8", name: "Slack", status: "disconnected", last_sync: "Nunca" },
  { id: "9", name: "Zapier", status: "connected", last_sync: "hace 4h" },
];

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState<Integration[]>(MOCK);
  const [loading, setLoading] = useState(false);

  function refresh() {
    setLoading(true);
    apiFetch<{ integrations: Integration[] }>("/integrations").then((d) => setIntegrations(d.integrations)).catch(() => {}).finally(() => setLoading(false));
  }

  const connected = integrations.filter((i) => i.status === "connected").length;

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0066FF]/10 flex items-center justify-center"><Link2 className="w-4 h-4 text-[#0066FF]" /></div>
            <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Centro de Integraciones</h2><p className="text-[#9CA3AF] text-xs">Servicios externos conectados al ecosistema HD</p></div>
          </div>
          <button onClick={refresh} className="p-2 bg-[#111827] border border-[#1F2937] rounded-lg text-[#9CA3AF] hover:text-[#E5E7EB] transition-colors">
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-[#0E1525] border border-[#10B981]/20 rounded-xl p-4">
          <p className="text-[#9CA3AF] text-xs mb-1">Conectadas</p>
          <p className="text-[#10B981] text-2xl font-bold">{connected}</p>
        </div>
        <div className="bg-[#0E1525] border border-[#EF4444]/20 rounded-xl p-4">
          <p className="text-[#9CA3AF] text-xs mb-1">Desconectadas</p>
          <p className="text-[#EF4444] text-2xl font-bold">{integrations.length - connected}</p>
        </div>
        <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-4">
          <p className="text-[#9CA3AF] text-xs mb-1">Total</p>
          <p className="text-[#F9FAFB] text-2xl font-bold">{integrations.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {integrations.map((i) => (
          <div key={i.id} className={`bg-[#0E1525] border rounded-xl p-4 hover:border-[#374151] transition-colors ${i.status === "connected" ? "border-[#1F2937]" : "border-[#1F2937] opacity-70"}`}>
            <div className="flex items-center justify-between mb-3">
              <p className="text-[#F9FAFB] text-xs font-semibold">{i.name}</p>
              {i.status === "connected"
                ? <CheckCircle className="w-4 h-4 text-[#10B981]" />
                : <XCircle className="w-4 h-4 text-[#EF4444]" />}
            </div>
            <div className="flex items-center justify-between">
              <p className="text-[#6B7280] text-[10px]">Última sync: {i.last_sync}</p>
              {i.status === "disconnected" && (
                <button className="text-[#0066FF] text-[10px] hover:underline">Conectar</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
