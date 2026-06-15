import { ExternalLink, CheckCircle, XCircle } from "lucide-react";

const SERVICES = [
  { name: "Google Workspace", description: "Email corporativo, Drive y Calendar", status: "connected", users: 12, email: "admin@heavenlydreams.com.mx" },
  { name: "Google Analytics 4", description: "Tracking de tráfico en HD-WEB", status: "connected", users: null, email: null },
  { name: "Google Search Console", description: "SEO y visibilidad del portal público", status: "connected", users: null, email: null },
  { name: "Firebase (FCM)", description: "Push notifications para apps móviles", status: "disconnected", users: null, email: null },
  { name: "Google Maps API", description: "Geolocalización de clientes y rutas", status: "disconnected", users: null, email: null },
  { name: "reCAPTCHA Enterprise", description: "Protección antispam en formularios", status: "connected", users: null, email: null },
];

const CALENDAR_EVENTS = [
  { title: "Revisión KPIs Q2", date: "2026-06-16", time: "10:00", organizer: "edgar@heavenlydreams.com.mx" },
  { title: "Entrevista candidato — Coord. Operaciones", date: "2026-06-17", time: "15:00", organizer: "rh@heavenlydreams.com.mx" },
  { title: "Cierre contable mensual", date: "2026-06-30", time: "09:00", organizer: "finanzas@heavenlydreams.com.mx" },
];

export default function GooglePage() {
  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#EA4335]/10 flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
          </div>
          <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Google — Integración</h2><p className="text-[#9CA3AF] text-xs">Servicios de Google conectados al ecosistema Heavenly Dreams</p></div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {SERVICES.map((s) => (
          <div key={s.name} className={`bg-[#0E1525] border rounded-xl p-4 ${s.status === "connected" ? "border-[#1F2937]" : "border-[#1F2937] opacity-60"}`}>
            <div className="flex items-start justify-between mb-2">
              <p className="text-[#F9FAFB] text-xs font-semibold">{s.name}</p>
              {s.status === "connected"
                ? <CheckCircle className="w-3.5 h-3.5 text-[#10B981] flex-shrink-0" />
                : <XCircle className="w-3.5 h-3.5 text-[#EF4444] flex-shrink-0" />}
            </div>
            <p className="text-[#6B7280] text-[10px] mb-3">{s.description}</p>
            {s.email && <p className="text-[#9CA3AF] text-[10px] font-mono">{s.email}</p>}
            {s.users && <p className="text-[#9CA3AF] text-[10px]">{s.users} usuarios sincronizados</p>}
            {s.status === "disconnected" && (
              <button className="mt-2 flex items-center gap-1 text-[#0066FF] text-[10px] hover:underline"><ExternalLink className="w-2.5 h-2.5" />Conectar</button>
            )}
          </div>
        ))}
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <p className="text-[#6B7280] text-[10px] font-semibold uppercase tracking-widest mb-4">Próximos eventos — Google Calendar</p>
        <div className="space-y-3">
          {CALENDAR_EVENTS.map((e) => (
            <div key={e.title} className="flex items-center gap-4 p-3 bg-[#111827] rounded-lg border border-[#1F2937]">
              <div className="text-center w-12 flex-shrink-0">
                <p className="text-[#0066FF] text-[10px] font-semibold">{e.date.split("-")[2]}</p>
                <p className="text-[#6B7280] text-[9px]">{["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"][parseInt(e.date.split("-")[1]) - 1]}</p>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[#F9FAFB] text-xs font-medium">{e.title}</p>
                <p className="text-[#6B7280] text-[10px]">{e.time} — {e.organizer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
