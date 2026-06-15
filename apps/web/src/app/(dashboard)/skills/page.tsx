"use client";
import { useEffect, useState } from "react";
import { Sparkles, Plus, RefreshCw } from "lucide-react";
import { apiFetch } from "@/lib/api";

interface Skill { id: string; name: string; agent: string; description: string; calls_today: number; status: string; }

export default function SkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  function refresh() {
    setLoading(true);
    apiFetch<{ skills: Skill[] }>("/skills").then((d) => setSkills(d.skills)).catch(() => {}).finally(() => setLoading(false));
  }

  useEffect(() => { refresh(); }, []);

  const totalCalls = skills.reduce((s, k) => s + k.calls_today, 0);
  const agents = [...new Set(skills.map((s) => s.agent))];

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0066FF]/10 flex items-center justify-center"><Sparkles className="w-4 h-4 text-[#0066FF]" /></div>
            <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Skills de Agentes</h2><p className="text-[#9CA3AF] text-xs">Capacidades registradas de los agentes de IA del ecosistema</p></div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={refresh} className="p-2 bg-[#111827] border border-[#1F2937] rounded-lg text-[#9CA3AF] hover:text-[#E5E7EB] transition-colors">
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            </button>
            <button className="flex items-center gap-1.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"><Plus className="w-3.5 h-3.5" />Registrar Skill</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total skills", value: skills.length.toString() },
          { label: "Activas", value: skills.filter((s) => s.status === "active").length.toString() },
          { label: "Llamadas hoy", value: totalCalls.toString() },
        ].map(({ label, value }) => (
          <div key={label} className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-4">
            <p className="text-[#9CA3AF] text-xs mb-1">{label}</p>
            <p className="text-[#F9FAFB] text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1F2937]">
              {["Skill","Agente","Descripción","Llamadas hoy","Estado"].map((h) => (
                <th key={h} className="text-left text-[#6B7280] text-[10px] font-semibold uppercase tracking-wider px-5 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {skills.map((s) => (
              <tr key={s.id} className="border-b border-[#1F2937] last:border-0 hover:bg-[#111827]/50">
                <td className="px-5 py-3 text-[#0066FF] text-[10px] font-mono">{s.name}</td>
                <td className="px-5 py-3">
                  <span className="px-2 py-0.5 bg-[#A855F7]/10 text-[#A855F7] text-[10px] rounded-full">{s.agent}</span>
                </td>
                <td className="px-5 py-3 text-[#9CA3AF] text-xs max-w-xs">{s.description}</td>
                <td className="px-5 py-3 text-[#F9FAFB] text-xs font-mono">{s.calls_today}</td>
                <td className="px-5 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] ${s.status === "active" ? "bg-[#10B981]/10 text-[#10B981]" : "bg-[#6B7280]/10 text-[#6B7280]"}`}>
                    {s.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
