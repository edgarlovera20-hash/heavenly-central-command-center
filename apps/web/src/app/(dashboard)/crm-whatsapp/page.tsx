"use client";
import { useState } from "react";
import { MessageCircle, Search, Send } from "lucide-react";

const CONTACTS = [
  { id: "1", name: "Carlos Méndez", phone: "+52 55 1234 5678", lastMsg: "¿Cuándo es la reunión?", time: "10:32", unread: 2 },
  { id: "2", name: "Sofía Ramírez", phone: "+52 33 9876 5432", lastMsg: "Gracias por la información", time: "09:15", unread: 0 },
  { id: "3", name: "Miguel Torres", phone: "+52 81 5555 0001", lastMsg: "Necesito soporte urgente", time: "ayer", unread: 5 },
  { id: "4", name: "Laura Vega", phone: "+52 55 3333 2222", lastMsg: "Confirmado para el lunes", time: "ayer", unread: 0 },
  { id: "5", name: "Héctor Jiménez", phone: "+52 55 7777 8888", lastMsg: "¿Pueden enviarme el contrato?", time: "lun", unread: 1 },
];

const MESSAGES: Record<string, Array<{ from: "us" | "them"; text: string; time: string }>> = {
  "1": [
    { from: "them", text: "Hola! Quería preguntar por el servicio de limpieza premium", time: "10:20" },
    { from: "us", text: "Claro, con gusto te ayudamos. ¿Para qué fecha lo necesitas?", time: "10:25" },
    { from: "them", text: "¿Cuándo es la reunión?", time: "10:32" },
  ],
};

export default function CrmWhatsappPage() {
  const [selected, setSelected] = useState<string | null>("1");
  const [input, setInput] = useState("");

  const contact = CONTACTS.find((c) => c.id === selected);
  const msgs = selected ? (MESSAGES[selected] ?? []) : [];

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#25D366]/10 flex items-center justify-center"><MessageCircle className="w-4 h-4 text-[#25D366]" /></div>
          <div><h2 className="text-[#F9FAFB] font-semibold text-sm">CRM — WhatsApp</h2><p className="text-[#9CA3AF] text-xs">Gestión de conversaciones de clientes via WhatsApp Business</p></div>
        </div>
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl overflow-hidden flex" style={{ height: "calc(100vh - 260px)", minHeight: "500px" }}>
        <div className="w-72 border-r border-[#1F2937] flex flex-col flex-shrink-0">
          <div className="p-3 border-b border-[#1F2937]">
            <div className="flex items-center gap-2 bg-[#111827] border border-[#1F2937] rounded-lg px-3 py-2">
              <Search className="w-3.5 h-3.5 text-[#6B7280]" />
              <input placeholder="Buscar contacto..." className="bg-transparent text-[#F9FAFB] text-xs flex-1 outline-none placeholder-[#6B7280]" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {CONTACTS.map((c) => (
              <button key={c.id} onClick={() => setSelected(c.id)} className={`w-full px-4 py-3 flex items-start gap-3 hover:bg-[#111827] transition-colors border-b border-[#1F2937] ${selected === c.id ? "bg-[#111827]" : ""}`}>
                <div className="w-8 h-8 rounded-full bg-[#25D366]/20 flex items-center justify-center text-[#25D366] text-xs font-bold flex-shrink-0">{c.name[0]}</div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex justify-between">
                    <p className="text-[#F9FAFB] text-xs font-medium truncate">{c.name}</p>
                    <p className="text-[#6B7280] text-[10px] ml-1 flex-shrink-0">{c.time}</p>
                  </div>
                  <div className="flex justify-between mt-0.5">
                    <p className="text-[#6B7280] text-[10px] truncate">{c.lastMsg}</p>
                    {c.unread > 0 && <span className="ml-1 flex-shrink-0 w-4 h-4 bg-[#25D366] rounded-full text-white text-[9px] flex items-center justify-center">{c.unread}</span>}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          {contact ? (
            <>
              <div className="px-4 py-3 border-b border-[#1F2937] flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-[#25D366]/20 flex items-center justify-center text-[#25D366] text-xs font-bold">{contact.name[0]}</div>
                <div>
                  <p className="text-[#F9FAFB] text-xs font-medium">{contact.name}</p>
                  <p className="text-[#6B7280] text-[10px]">{contact.phone}</p>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {msgs.map((m, i) => (
                  <div key={i} className={`flex ${m.from === "us" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[70%] rounded-xl px-3 py-2 text-xs ${m.from === "us" ? "bg-[#0066FF] text-white" : "bg-[#111827] text-[#E5E7EB] border border-[#1F2937]"}`}>
                      <p>{m.text}</p>
                      <p className={`text-[9px] mt-1 ${m.from === "us" ? "text-white/60" : "text-[#6B7280]"}`}>{m.time}</p>
                    </div>
                  </div>
                ))}
                {msgs.length === 0 && <p className="text-[#6B7280] text-xs text-center py-8">No hay mensajes anteriores</p>}
              </div>
              <div className="p-3 border-t border-[#1F2937] flex gap-2">
                <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Escribe un mensaje..." className="flex-1 bg-[#111827] border border-[#1F2937] text-[#F9FAFB] placeholder-[#6B7280] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#0066FF]" />
                <button className="p-2 bg-[#25D366] hover:bg-[#1aab52] text-white rounded-lg transition-colors"><Send className="w-4 h-4" /></button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center"><p className="text-[#6B7280] text-sm">Selecciona una conversación</p></div>
          )}
        </div>
      </div>
    </div>
  );
}
