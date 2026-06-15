"use client";
import { useState } from "react";
import { Bot, Send, Trash2 } from "lucide-react";

const MODELS = ["claude-sonnet-4-6", "claude-haiku-4-5", "gpt-4o", "gpt-4o-mini"];

interface Msg { role: "user" | "assistant"; content: string; }

export default function AiGatewayPage() {
  const [model, setModel] = useState(MODELS[0]);
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Soy el AI Gateway del ecosistema Heavenly Dreams. Puedo responder preguntas sobre el sistema, analizar datos, o ayudarte con tareas administrativas. ¿En qué te ayudo?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  function send() {
    if (!input.trim() || loading) return;
    const userMsg: Msg = { role: "user", content: input };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      setMessages((m) => [...m, { role: "assistant", content: `[Simulado — ${model}] Entendido. En producción, esta respuesta vendría del modelo ${model} vía la API de AI Gateway del ecosistema.` }]);
      setLoading(false);
    }, 1200);
  }

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0066FF]/10 flex items-center justify-center"><Bot className="w-4 h-4 text-[#0066FF]" /></div>
            <div><h2 className="text-[#F9FAFB] font-semibold text-sm">AI Gateway</h2><p className="text-[#9CA3AF] text-xs">Interfaz unificada a modelos de lenguaje del ecosistema</p></div>
          </div>
          <div className="flex items-center gap-2">
            <select value={model} onChange={(e) => setModel(e.target.value)} className="bg-[#111827] border border-[#1F2937] text-[#F9FAFB] text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#0066FF]">
              {MODELS.map((m) => <option key={m}>{m}</option>)}
            </select>
            <button onClick={() => setMessages(messages.slice(0, 1))} className="p-1.5 bg-[#111827] border border-[#1F2937] rounded-lg text-[#6B7280] hover:text-[#EF4444] transition-colors">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl flex flex-col" style={{ height: "calc(100vh - 280px)", minHeight: "400px" }}>
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[75%] rounded-xl px-4 py-3 text-sm ${msg.role === "user" ? "bg-[#0066FF] text-white" : "bg-[#111827] text-[#E5E7EB] border border-[#1F2937]"}`}>
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-[#111827] border border-[#1F2937] rounded-xl px-4 py-3">
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => <div key={i} className="w-1.5 h-1.5 bg-[#0066FF] rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />)}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-[#1F2937] p-4 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send()}
            placeholder="Escribe un mensaje..."
            className="flex-1 bg-[#111827] border border-[#1F2937] text-[#F9FAFB] placeholder-[#6B7280] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0066FF]"
          />
          <button onClick={send} disabled={!input.trim() || loading} className="p-2 bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-50 text-white rounded-lg transition-colors">
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
