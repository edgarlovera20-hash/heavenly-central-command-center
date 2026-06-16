"use client";
import { useState } from "react";
import { Mail, Send, Star, Trash2, Inbox } from "lucide-react";

const EMAILS = [
  { id: "1", from: "notificaciones@heavenlydreams.com.mx", subject: "Reporte semanal de KPIs — Semana 24", preview: "Los KPIs del sistema muestran una mejora del 12% en...", time: "10:45", read: false, starred: true },
  { id: "2", from: "rh@heavenlydreams.com.mx", subject: "Nuevo candidato requiere aprobación", preview: "Se ha registrado un nuevo candidato para el puesto de...", time: "09:30", read: false, starred: false },
  { id: "3", from: "admin@heavenlydreams.com.mx", subject: "Cambio de rol detectado — auditoría", preview: "El usuario edgar@heavenlydreams.com.mx ha sido promovido a...", time: "ayer", read: true, starred: false },
  { id: "4", from: "crm@heavenlydreams.com.mx", subject: "5 clientes con pago vencido", preview: "Los siguientes clientes tienen pagos vencidos por más de 30 días...", time: "ayer", read: true, starred: true },
  { id: "5", from: "ops@heavenlydreams.com.mx", subject: "Tarea #4821 completada exitosamente", preview: "La tarea de sincronización de datos ha sido completada...", time: "lun", read: true, starred: false },
];

type FolderKey = "inbox" | "sent" | "starred" | "trash";

const FOLDERS: Array<{ key: FolderKey; label: string; icon: React.ReactNode; count?: number }> = [
  { key: "inbox", label: "Bandeja de entrada", icon: <Inbox className="w-3.5 h-3.5" />, count: 2 },
  { key: "sent", label: "Enviados", icon: <Send className="w-3.5 h-3.5" /> },
  { key: "starred", label: "Destacados", icon: <Star className="w-3.5 h-3.5" />, count: 2 },
  { key: "trash", label: "Papelera", icon: <Trash2 className="w-3.5 h-3.5" /> },
];

export default function EmailPage() {
  const [folder, setFolder] = useState<FolderKey>("inbox");
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = EMAILS.filter((e) => {
    if (folder === "starred") return e.starred;
    if (folder === "inbox") return true;
    return false;
  });

  const email = EMAILS.find((e) => e.id === selected);

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#0066FF]/10 flex items-center justify-center"><Mail className="w-4 h-4 text-[#0066FF]" /></div>
          <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Centro de Email</h2><p className="text-[#9CA3AF] text-xs">Comunicaciones internas y notificaciones del ecosistema</p></div>
        </div>
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl overflow-hidden flex" style={{ height: "calc(100vh - 260px)", minHeight: "500px" }}>
        <div className="w-48 border-r border-[#1F2937] p-3 space-y-1 flex-shrink-0">
          {FOLDERS.map((f) => (
            <button key={f.key} onClick={() => setFolder(f.key)} className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs transition-colors ${folder === f.key ? "bg-[#0066FF]/10 text-[#0066FF]" : "text-[#9CA3AF] hover:text-[#E5E7EB] hover:bg-[#111827]"}`}>
              {f.icon}{f.label}
              {f.count && <span className="ml-auto bg-[#0066FF] text-white text-[9px] px-1.5 rounded-full">{f.count}</span>}
            </button>
          ))}
        </div>

        <div className="w-72 border-r border-[#1F2937] flex flex-col flex-shrink-0">
          <div className="flex-1 overflow-y-auto divide-y divide-[#1F2937]">
            {filtered.map((e) => (
              <button key={e.id} onClick={() => setSelected(e.id)} className={`w-full px-4 py-3 text-left hover:bg-[#111827] transition-colors ${selected === e.id ? "bg-[#111827]" : ""}`}>
                <div className="flex justify-between mb-0.5">
                  <p className={`text-xs truncate ${e.read ? "text-[#9CA3AF]" : "text-[#F9FAFB] font-medium"}`}>{e.from.split("@")[0]}</p>
                  <p className="text-[#6B7280] text-[10px] ml-1 flex-shrink-0">{e.time}</p>
                </div>
                <p className={`text-xs truncate ${e.read ? "text-[#9CA3AF]" : "text-[#E5E7EB] font-medium"}`}>{e.subject}</p>
                <p className="text-[#6B7280] text-[10px] truncate mt-0.5">{e.preview}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 p-5 overflow-y-auto">
          {email ? (
            <div>
              <h3 className="text-[#F9FAFB] font-semibold text-sm mb-3">{email.subject}</h3>
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[#1F2937]">
                <div className="w-7 h-7 rounded-full bg-[#0066FF]/20 flex items-center justify-center text-[#0066FF] text-xs font-bold">{email.from[0].toUpperCase()}</div>
                <div>
                  <p className="text-[#E5E7EB] text-xs">{email.from}</p>
                  <p className="text-[#6B7280] text-[10px]">{email.time}</p>
                </div>
              </div>
              <p className="text-[#9CA3AF] text-xs leading-relaxed">{email.preview} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin vehicula orci vel nisl condimentum, at tincidunt nisl fringilla. Heavenly Dreams ecosystem — mensaje generado automáticamente.</p>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center"><p className="text-[#6B7280] text-sm">Selecciona un correo</p></div>
          )}
        </div>
      </div>
    </div>
  );
}
