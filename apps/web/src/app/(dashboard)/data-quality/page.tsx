import { ShieldCheck, AlertTriangle, XCircle } from "lucide-react";

const CHECKS = [
  { entity: "Usuarios", total: 248, valid: 246, warnings: 2, errors: 0, score: 99 },
  { entity: "Clientes", total: 1842, valid: 1820, warnings: 18, errors: 4, score: 97 },
  { entity: "Candidatos", total: 530, valid: 501, warnings: 27, errors: 2, score: 95 },
  { entity: "Tareas", total: 3210, valid: 3190, warnings: 19, errors: 1, score: 99 },
  { entity: "KPIs", total: 128, valid: 125, warnings: 3, errors: 0, score: 98 },
  { entity: "Roles", total: 14, valid: 14, warnings: 0, errors: 0, score: 100 },
];

const ISSUES = [
  { entity: "Clientes", field: "email", type: "error", msg: "4 registros con email duplicado detectado" },
  { entity: "Candidatos", field: "phone", type: "warning", msg: "27 candidatos sin teléfono de contacto" },
  { entity: "Clientes", field: "rfc", type: "warning", msg: "18 clientes sin RFC registrado" },
  { entity: "Usuarios", field: "last_login", type: "warning", msg: "2 usuarios sin actividad en 90+ días" },
  { entity: "Tareas", field: "due_date", type: "error", msg: "1 tarea con fecha de vencimiento inválida" },
];

export default function DataQualityPage() {
  const totalScore = Math.round(CHECKS.reduce((s, c) => s + c.score, 0) / CHECKS.length);

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#10B981]/10 flex items-center justify-center"><ShieldCheck className="w-4 h-4 text-[#10B981]" /></div>
            <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Data Quality Center</h2><p className="text-[#9CA3AF] text-xs">Monitoreo de integridad y calidad de datos del ecosistema</p></div>
          </div>
          <div className="text-right">
            <p className="text-[#10B981] text-2xl font-bold">{totalScore}%</p>
            <p className="text-[#9CA3AF] text-xs">Score global</p>
          </div>
        </div>
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-[#1F2937]">
          <p className="text-[#6B7280] text-[10px] font-semibold uppercase tracking-widest">Calidad por Entidad</p>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1F2937]">
              {["Entidad","Total","Válidos","Advertencias","Errores","Score"].map((h) => (
                <th key={h} className="text-left text-[#6B7280] text-[10px] font-semibold uppercase tracking-wider px-5 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CHECKS.map((c) => (
              <tr key={c.entity} className="border-b border-[#1F2937] last:border-0 hover:bg-[#111827]/50">
                <td className="px-5 py-3 text-[#F9FAFB] text-xs font-medium">{c.entity}</td>
                <td className="px-5 py-3 text-[#9CA3AF] text-xs">{c.total.toLocaleString()}</td>
                <td className="px-5 py-3 text-[#10B981] text-xs">{c.valid.toLocaleString()}</td>
                <td className="px-5 py-3">
                  {c.warnings > 0 ? <span className="flex items-center gap-1 text-[#F59E0B] text-xs"><AlertTriangle className="w-3 h-3" />{c.warnings}</span> : <span className="text-[#6B7280] text-xs">—</span>}
                </td>
                <td className="px-5 py-3">
                  {c.errors > 0 ? <span className="flex items-center gap-1 text-[#EF4444] text-xs"><XCircle className="w-3 h-3" />{c.errors}</span> : <span className="text-[#6B7280] text-xs">—</span>}
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-[#111827] rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${c.score}%`, backgroundColor: c.score >= 99 ? "#10B981" : c.score >= 95 ? "#F59E0B" : "#EF4444" }} />
                    </div>
                    <span className="text-xs text-[#9CA3AF] w-8">{c.score}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <p className="text-[#6B7280] text-[10px] font-semibold uppercase tracking-widest mb-4">Problemas Detectados</p>
        <div className="space-y-3">
          {ISSUES.map((issue, i) => (
            <div key={i} className={`flex items-start gap-3 p-3 rounded-lg border ${issue.type === "error" ? "bg-[#EF4444]/5 border-[#EF4444]/20" : "bg-[#F59E0B]/5 border-[#F59E0B]/20"}`}>
              {issue.type === "error" ? <XCircle className="w-4 h-4 text-[#EF4444] mt-0.5 flex-shrink-0" /> : <AlertTriangle className="w-4 h-4 text-[#F59E0B] mt-0.5 flex-shrink-0" />}
              <div>
                <p className="text-[#E5E7EB] text-xs">{issue.msg}</p>
                <p className="text-[#6B7280] text-[10px] mt-0.5">{issue.entity} › {issue.field}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
