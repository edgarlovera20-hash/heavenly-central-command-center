import { DollarSign, Download } from "lucide-react";

const EMPLOYEES = [
  { name: "Edgar Lovera", position: "CEO / Fundador", department: "Dirección", salary: 45000, status: "paid" },
  { name: "María González", position: "Coordinadora CRM", department: "CRM", salary: 18000, status: "paid" },
  { name: "Luis Hernández", position: "Desarrollador Backend", department: "Tech", salary: 22000, status: "paid" },
  { name: "Ana Martínez", position: "Reclutadora Senior", department: "RRHH", salary: 16000, status: "pending" },
  { name: "Jorge Torres", position: "Coordinador Operaciones", department: "Operaciones", salary: 19500, status: "paid" },
  { name: "Sofía Ruiz", position: "Analista Financiero", department: "Finanzas", salary: 20000, status: "pending" },
];

const PERIODS = [
  { period: "Jun 2026", total: 140500, employees: 6, status: "open" },
  { period: "May 2026", total: 140500, employees: 6, status: "closed" },
  { period: "Abr 2026", total: 138000, employees: 6, status: "closed" },
];

export default function PayrollPage() {
  const paid = EMPLOYEES.filter((e) => e.status === "paid");
  const totalMon = EMPLOYEES.reduce((s, e) => s + e.salary, 0);

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#10B981]/10 flex items-center justify-center"><DollarSign className="w-4 h-4 text-[#10B981]" /></div>
            <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Nómina</h2><p className="text-[#9CA3AF] text-xs">Gestión de pagos y compensaciones del equipo Heavenly Dreams</p></div>
          </div>
          <button className="flex items-center gap-1.5 bg-[#111827] border border-[#1F2937] text-[#9CA3AF] hover:text-[#E5E7EB] text-xs px-3 py-2 rounded-lg transition-colors">
            <Download className="w-3.5 h-3.5" />Exportar CFDI
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total mensual", value: `$${totalMon.toLocaleString()} MXN`, color: "#10B981" },
          { label: "Empleados", value: EMPLOYEES.length.toString(), color: "#F9FAFB" },
          { label: "Pagados", value: paid.length.toString(), color: "#0066FF" },
          { label: "Pendientes", value: (EMPLOYEES.length - paid.length).toString(), color: "#F59E0B" },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-4">
            <p className="text-[#9CA3AF] text-xs mb-1">{label}</p>
            <p className="text-lg font-bold" style={{ color }}>{value}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-[#1F2937] flex items-center justify-between">
          <p className="text-[#6B7280] text-[10px] font-semibold uppercase tracking-widest">Empleados — Junio 2026</p>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1F2937]">
              {["Nombre","Puesto","Departamento","Salario","Estado"].map((h) => (
                <th key={h} className="text-left text-[#6B7280] text-[10px] font-semibold uppercase tracking-wider px-5 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {EMPLOYEES.map((e) => (
              <tr key={e.name} className="border-b border-[#1F2937] last:border-0 hover:bg-[#111827]/50">
                <td className="px-5 py-3 text-[#F9FAFB] text-xs font-medium">{e.name}</td>
                <td className="px-5 py-3 text-[#9CA3AF] text-xs">{e.position}</td>
                <td className="px-5 py-3">
                  <span className="px-2 py-0.5 bg-[#0066FF]/10 text-[#0066FF] text-[10px] rounded-full">{e.department}</span>
                </td>
                <td className="px-5 py-3 text-[#F9FAFB] text-xs font-mono">${e.salary.toLocaleString()} MXN</td>
                <td className="px-5 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${e.status === "paid" ? "bg-[#10B981]/10 text-[#10B981]" : "bg-[#F59E0B]/10 text-[#F59E0B]"}`}>
                    {e.status === "paid" ? "Pagado" : "Pendiente"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <p className="text-[#6B7280] text-[10px] font-semibold uppercase tracking-widest mb-4">Historial de Periodos</p>
        <div className="space-y-3">
          {PERIODS.map((p) => (
            <div key={p.period} className="flex items-center justify-between">
              <div>
                <p className="text-[#E5E7EB] text-xs font-medium">{p.period}</p>
                <p className="text-[#6B7280] text-[10px]">{p.employees} empleados</p>
              </div>
              <div className="flex items-center gap-4">
                <p className="text-[#F9FAFB] text-xs font-mono">${p.total.toLocaleString()} MXN</p>
                <span className={`px-2 py-0.5 rounded-full text-[10px] ${p.status === "closed" ? "bg-[#10B981]/10 text-[#10B981]" : "bg-[#F59E0B]/10 text-[#F59E0B]"}`}>
                  {p.status === "closed" ? "Cerrado" : "Abierto"}
                </span>
                <button className="text-[#6B7280] hover:text-[#0066FF] transition-colors"><Download className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
