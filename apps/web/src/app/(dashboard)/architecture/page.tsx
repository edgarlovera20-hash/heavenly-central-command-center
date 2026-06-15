import { Map } from "lucide-react";

const FLOWS = [
  { from: "HD-WEB",          event: "lead.created",           to: "HD-CRM"          },
  { from: "HD-CRM",          event: "client.payment_overdue", to: "HD-BRAIN"        },
  { from: "HD-RH",           event: "candidate.hired",        to: "HD-OPERATIONS"   },
  { from: "HD-OPERATIONS",   event: "task.completed",         to: "HD-BRAIN"        },
  { from: "HD-ADMIN",        event: "user.role_changed",      to: "HD-BRAIN"        },
  { from: "HD-RH",           event: "job.published",          to: "HD-BRAIN"        },
  { from: "HD-DATA-UNIFIER", event: "data.unified",           to: "HD-BRAIN"        },
];

export default function ArchitecturePage() {
  return (
    <div className="space-y-6">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#0066FF]/10 flex items-center justify-center"><Map className="w-4 h-4 text-[#0066FF]" /></div>
          <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Live Architecture Map</h2><p className="text-[#9CA3AF] text-xs">Mapa en vivo del ecosistema Heavenly Dreams</p></div>
        </div>
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <p className="text-[#6B7280] text-[10px] font-semibold uppercase tracking-widest mb-4">Flujo de Eventos Cross-Platform</p>
        <div className="space-y-2">
          {FLOWS.map(({ from, event, to }) => (
            <div key={event} className="flex items-center gap-2 text-[#9CA3AF]">
              <span className="text-[#0066FF] w-32 text-xs font-mono">{from}</span>
              <span className="text-[#374151]">→</span>
              <span className="text-[#0066FF] flex-1 text-xs font-mono">{event}</span>
              <span className="text-[#374151]">→</span>
              <span className="text-[#10B981] w-36 text-xs font-mono text-right">{to}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <p className="text-[#6B7280] text-[10px] font-semibold uppercase tracking-widest mb-4">Reglas de Dominio</p>
        <ul className="space-y-2 text-xs text-[#9CA3AF]">
          <li className="flex gap-2"><span className="text-[#10B981]">✓</span>HD-BRAIN es de solo lectura — no modifica datos transaccionales</li>
          <li className="flex gap-2"><span className="text-[#10B981]">✓</span>Auth y RBAC centralizados en HD-CORE</li>
          <li className="flex gap-2"><span className="text-[#10B981]">✓</span>Event bus asegurado con EVENT_BUS_SECRET compartido</li>
          <li className="flex gap-2"><span className="text-[#F59E0B]">⚠</span>HD-WEB no tiene base de datos propia — solo captura leads</li>
          <li className="flex gap-2"><span className="text-[#10B981]">✓</span>HD-DATA-UNIFIER opera en modo standalone — puerto 3010</li>
        </ul>
      </div>
    </div>
  );
}
