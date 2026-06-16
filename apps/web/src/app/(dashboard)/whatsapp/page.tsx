"use client";
import { useState } from "react";
import { MessageCircle, Send, Users, BarChart3, Settings } from "lucide-react";

type Tab = "templates" | "broadcast" | "stats" | "settings";

const TEMPLATES = [
  { id: "t1", name: "Bienvenida cliente nuevo", category: "marketing", message: "¡Hola {{nombre}}! 👋 Bienvenido a Heavenly Dreams. Somos tu mejor aliado de limpieza. ¿En qué podemos ayudarte hoy?", status: "approved" },
  { id: "t2", name: "Recordatorio pago vencido", category: "utility", message: "Hola {{nombre}}, te recordamos que tienes un pago pendiente de ${{monto}} MXN vencido el {{fecha}}. Por favor realiza tu pago para continuar con el servicio.", status: "approved" },
  { id: "t3", name: "Confirmación de servicio", category: "utility", message: "¡Perfecto {{nombre}}! Tu servicio de limpieza ha sido confirmado para el {{fecha}} a las {{hora}}. Nuestro equipo estará puntual.", status: "approved" },
  { id: "t4", name: "Encuesta satisfacción", category: "utility", message: "Hola {{nombre}}, ¿cómo calificarías el servicio de hoy del 1 al 5? Tu opinión es muy valiosa para Heavenly Dreams. ⭐", status: "pending" },
];

const STATS = [
  { label: "Mensajes enviados hoy", value: "342" },
  { label: "Tasa de apertura", value: "91%" },
  { label: "Respuestas recibidas", value: "128" },
  { label: "Conversaciones activas", value: "24" },
];

export default function WhatsappPage() {
  const [tab, setTab] = useState<Tab>("templates");
  const [broadcastMsg, setBroadcastMsg] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("");

  const TABS: Array<{ key: Tab; label: string; icon: React.ReactNode }> = [
    { key: "templates", label: "Templates", icon: <MessageCircle className="w-3.5 h-3.5" /> },
    { key: "broadcast", label: "Broadcast", icon: <Users className="w-3.5 h-3.5" /> },
    { key: "stats", label: "Estadísticas", icon: <BarChart3 className="w-3.5 h-3.5" /> },
    { key: "settings", label: "Configuración", icon: <Settings className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#25D366]/10 flex items-center justify-center"><MessageCircle className="w-4 h-4 text-[#25D366]" /></div>
          <div><h2 className="text-[#F9FAFB] font-semibold text-sm">WhatsApp Business — Central</h2><p className="text-[#9CA3AF] text-xs">Gestión de mensajería masiva y templates del ecosistema</p></div>
        </div>
      </div>

      <div className="flex gap-2">
        {TABS.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)} className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${tab === t.key ? "bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/30" : "bg-[#0E1525] border border-[#1F2937] text-[#9CA3AF] hover:text-[#E5E7EB]"}`}>
            {t.icon}{t.label}
          </button>
        ))}
      </div>

      {tab === "templates" && (
        <div className="space-y-3">
          {TEMPLATES.map((t) => (
            <div key={t.id} className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-[#F9FAFB] text-xs font-medium">{t.name}</p>
                  <span className="px-1.5 py-0.5 bg-[#111827] text-[#9CA3AF] text-[9px] rounded mt-1 inline-block">{t.category}</span>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] ${t.status === "approved" ? "bg-[#10B981]/10 text-[#10B981]" : "bg-[#F59E0B]/10 text-[#F59E0B]"}`}>{t.status}</span>
              </div>
              <p className="text-[#6B7280] text-xs bg-[#111827] rounded-lg p-3 font-mono leading-relaxed">{t.message}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "broadcast" && (
        <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5 space-y-4">
          <div>
            <label className="block text-[#9CA3AF] text-xs mb-1.5">Template</label>
            <select value={selectedTemplate} onChange={(e) => setSelectedTemplate(e.target.value)} className="w-full bg-[#111827] border border-[#1F2937] text-[#F9FAFB] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#25D366]">
              <option value="">Selecciona un template aprobado...</option>
              {TEMPLATES.filter((t) => t.status === "approved").map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-[#9CA3AF] text-xs mb-1.5">Audiencia</label>
            <select className="w-full bg-[#111827] border border-[#1F2937] text-[#F9FAFB] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#25D366]">
              <option>Todos los clientes activos (1,820)</option>
              <option>Clientes con pago vencido (18)</option>
              <option>Clientes nuevos este mes (34)</option>
            </select>
          </div>
          <button className="flex items-center gap-1.5 bg-[#25D366] hover:bg-[#1aab52] text-white px-4 py-2 rounded-lg text-xs font-medium transition-colors">
            <Send className="w-3.5 h-3.5" />Enviar broadcast
          </button>
        </div>
      )}

      {tab === "stats" && (
        <div className="grid grid-cols-2 gap-4">
          {STATS.map(({ label, value }) => (
            <div key={label} className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
              <p className="text-[#9CA3AF] text-xs mb-2">{label}</p>
              <p className="text-[#F9FAFB] text-3xl font-bold">{value}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "settings" && (
        <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5 space-y-4">
          <div>
            <label className="block text-[#9CA3AF] text-xs mb-1.5">Número de teléfono verificado</label>
            <code className="text-[#25D366] text-xs bg-[#111827] px-3 py-2 rounded-lg block">+52 55 XXXX XXXX</code>
          </div>
          <div>
            <label className="block text-[#9CA3AF] text-xs mb-1.5">Business Account ID</label>
            <code className="text-[#9CA3AF] text-xs bg-[#111827] px-3 py-2 rounded-lg block">heavenlydreams_mx_prod</code>
          </div>
          <div>
            <label className="block text-[#9CA3AF] text-xs mb-1.5">Webhook URL</label>
            <code className="text-[#0066FF] text-xs bg-[#111827] px-3 py-2 rounded-lg block">https://central.heavenlydreams.com.mx/api/webhooks/whatsapp</code>
          </div>
        </div>
      )}
    </div>
  );
}
