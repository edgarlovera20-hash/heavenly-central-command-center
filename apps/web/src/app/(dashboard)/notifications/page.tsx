"use client";
import { useEffect, useState, useRef } from "react";
import { Bell, CheckCheck, Trash2, AlertCircle, Info, CheckCircle, AlertTriangle, Wifi, WifiOff } from "lucide-react";

type NotifLevel = "critical" | "warning" | "success" | "info";

interface Notification {
  id: string;
  type: NotifLevel;
  title: string;
  body?: string;
  source: string;
  time: string;
  read: boolean;
}

const SEED: Notification[] = [
  { id: "n1", type: "critical", title: "Anomalía de tesorería detectada",              body: "Patrón de egresos fuera de rango histórico en 2 transacciones.",     source: "HD-BRAIN",      time: "hace 5m",  read: false },
  { id: "n2", type: "warning",  title: "Cuenta vencida — Carlos Méndez",               body: "Factura de $12,500 MXN con 30+ días de morosidad sin gestionar.",    source: "HD-CRM",        time: "hace 20m", read: false },
  { id: "n3", type: "success",  title: "Backup PostgreSQL completado",                  body: "Full backup de 2.4 GB almacenado exitosamente en S3.",               source: "Sistema",       time: "hace 2h",  read: false },
  { id: "n4", type: "info",     title: "Nuevo candidato registrado",                    body: "Valentina Cruz aplicó para Coordinadora de Operaciones.",           source: "HD-RH",         time: "hace 3h",  read: true  },
  { id: "n5", type: "warning",  title: "JWT expira pronto — 8 sesiones activas",        body: "8 tokens vencen en las próximas 24 horas.",                        source: "HD-CORE",       time: "hace 4h",  read: true  },
  { id: "n6", type: "success",  title: "KPI semanal calculado",                         body: "KPIs de la semana 24 procesados. Ingresos MTD: $1.24M MXN.",       source: "HD-BRAIN",      time: "ayer",     read: true  },
];

const ICON: Record<NotifLevel, React.ReactNode> = {
  critical: <AlertCircle className="w-4 h-4 text-[#EF4444]" />,
  warning:  <AlertTriangle className="w-4 h-4 text-[#F59E0B]" />,
  success:  <CheckCircle className="w-4 h-4 text-[#10B981]" />,
  info:     <Info className="w-4 h-4 text-[#0066FF]" />,
};

const BORDER: Record<NotifLevel, string> = {
  critical: "border-[#EF4444]/30",
  warning:  "border-[#F59E0B]/20",
  success:  "border-[#10B981]/20",
  info:     "border-[#0066FF]/20",
};

function mapSseLevel(level: string): NotifLevel {
  if (level === "critical") return "critical";
  if (level === "warning")  return "warning";
  if (level === "success")  return "success";
  return "info";
}

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState<Notification[]>(SEED);
  const [sseStatus, setSseStatus] = useState<"connecting" | "connected" | "disconnected">("connecting");
  const esRef = useRef<EventSource | null>(null);

  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("hd_token") : null;
    const url = `/api/events/stream${token ? `?token=${token}` : ""}`;
    const es = new EventSource(url);
    esRef.current = es;

    es.onopen = () => setSseStatus("connected");
    es.onerror = () => setSseStatus("disconnected");

    es.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data as string) as {
          id?: string; type?: string; title?: string; source?: string; level?: string; ts?: string;
        };
        if (!data.title) return;
        const notif: Notification = {
          id: data.id ?? `sse_${Date.now()}`,
          type: mapSseLevel(data.level ?? "info"),
          title: data.title,
          source: data.source ?? "Sistema",
          time: "ahora",
          read: false,
        };
        setNotifs((prev) => [notif, ...prev.slice(0, 49)]);
      } catch { /* ignore */ }
    };

    return () => {
      es.close();
      setSseStatus("disconnected");
    };
  }, []);

  function markAllRead() {
    setNotifs((n) => n.map((x) => ({ ...x, read: true })));
  }

  function remove(id: string) {
    setNotifs((n) => n.filter((x) => x.id !== id));
  }

  const unread = notifs.filter((n) => !n.read).length;

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9 rounded-lg bg-[#0066FF]/10 flex items-center justify-center">
              <Bell className="w-4 h-4 text-[#0066FF]" />
              {unread > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#EF4444] text-white text-[9px] rounded-full flex items-center justify-center">
                  {unread}
                </span>
              )}
            </div>
            <div>
              <h2 className="text-[#F9FAFB] font-semibold text-sm">Notificaciones</h2>
              <p className="text-[#9CA3AF] text-xs">{unread} sin leer de {notifs.length} notificaciones</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              {sseStatus === "connected" ? (
                <><Wifi className="w-3.5 h-3.5 text-[#10B981]" /><span className="text-[#10B981] text-[10px]">En vivo</span></>
              ) : sseStatus === "connecting" ? (
                <><Wifi className="w-3.5 h-3.5 text-[#F59E0B]" /><span className="text-[#F59E0B] text-[10px]">Conectando...</span></>
              ) : (
                <><WifiOff className="w-3.5 h-3.5 text-[#6B7280]" /><span className="text-[#6B7280] text-[10px]">Desconectado</span></>
              )}
            </div>
            <button onClick={markAllRead} className="flex items-center gap-1.5 text-[#0066FF] text-xs hover:underline">
              <CheckCheck className="w-3.5 h-3.5" />Marcar todas como leídas
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {notifs.map((n) => (
          <div
            key={n.id}
            className={`bg-[#0E1525] border rounded-xl p-4 transition-opacity ${n.read ? "opacity-60" : ""} ${BORDER[n.type]}`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex-shrink-0">{ICON[n.type]}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-3 mb-0.5">
                  <p className={`text-xs font-medium ${n.read ? "text-[#9CA3AF]" : "text-[#F9FAFB]"}`}>{n.title}</p>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-[#6B7280] text-[10px]">{n.time}</span>
                    <button onClick={() => remove(n.id)} className="text-[#6B7280] hover:text-[#EF4444] transition-colors">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                {n.body && <p className="text-[#6B7280] text-[10px] leading-relaxed">{n.body}</p>}
                <p className="text-[#374151] text-[9px] mt-1 font-mono">{n.source}</p>
              </div>
              {!n.read && <div className="w-1.5 h-1.5 rounded-full bg-[#0066FF] flex-shrink-0 mt-1.5" />}
            </div>
          </div>
        ))}
        {notifs.length === 0 && (
          <div className="text-center py-12 text-[#6B7280] text-sm">No hay notificaciones</div>
        )}
      </div>
    </div>
  );
}
