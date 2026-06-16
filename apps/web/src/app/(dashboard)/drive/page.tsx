"use client";
import { useState } from "react";
import { FolderOpen, File, Upload, Plus, Search } from "lucide-react";

const FILES = [
  { name: "Contratos 2026", type: "folder", size: "—", modified: "2026-06-10", items: 24 },
  { name: "Reportes Financieros", type: "folder", size: "—", modified: "2026-06-12", items: 8 },
  { name: "Manual de Operaciones.pdf", type: "pdf", size: "4.2 MB", modified: "2026-06-05", items: null },
  { name: "Directorio RRHH Q2.xlsx", type: "xlsx", size: "1.1 MB", modified: "2026-06-01", items: null },
  { name: "Presentación Clientes.pptx", type: "pptx", size: "8.7 MB", modified: "2026-05-28", items: null },
  { name: "Políticas Internas 2026.docx", type: "docx", size: "890 KB", modified: "2026-04-15", items: null },
  { name: "Logo HD Final.png", type: "img", size: "340 KB", modified: "2026-03-20", items: null },
  { name: "Assets & Branding", type: "folder", size: "—", modified: "2026-03-20", items: 42 },
];

const EXT_COLOR: Record<string, string> = {
  folder: "#0066FF",
  pdf: "#EF4444",
  xlsx: "#10B981",
  pptx: "#F59E0B",
  docx: "#0066FF",
  img: "#A855F7",
};

export default function DrivePage() {
  const [search, setSearch] = useState("");
  const filtered = FILES.filter((f) => f.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0066FF]/10 flex items-center justify-center"><FolderOpen className="w-4 h-4 text-[#0066FF]" /></div>
            <div><h2 className="text-[#F9FAFB] font-semibold text-sm">HD Drive</h2><p className="text-[#9CA3AF] text-xs">Almacenamiento centralizado de archivos del ecosistema</p></div>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 bg-[#111827] border border-[#1F2937] text-[#9CA3AF] hover:text-[#E5E7EB] text-xs px-3 py-2 rounded-lg transition-colors"><Upload className="w-3.5 h-3.5" />Subir</button>
            <button className="flex items-center gap-1.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"><Plus className="w-3.5 h-3.5" />Nueva carpeta</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total archivos", value: "127" },
          { label: "Carpetas", value: "14" },
          { label: "Almacenamiento usado", value: "23.4 GB" },
          { label: "Compartidos", value: "8" },
        ].map(({ label, value }) => (
          <div key={label} className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-4">
            <p className="text-[#9CA3AF] text-xs mb-1">{label}</p>
            <p className="text-[#F9FAFB] text-lg font-bold">{value}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-[#1F2937] flex items-center gap-3">
          <Search className="w-3.5 h-3.5 text-[#6B7280]" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar archivos..." className="bg-transparent text-[#F9FAFB] text-xs flex-1 outline-none placeholder-[#6B7280]" />
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1F2937]">
              {["Nombre","Tipo","Tamaño","Modificado"].map((h) => (
                <th key={h} className="text-left text-[#6B7280] text-[10px] font-semibold uppercase tracking-wider px-5 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((f) => (
              <tr key={f.name} className="border-b border-[#1F2937] last:border-0 hover:bg-[#111827]/50 cursor-pointer transition-colors">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2.5">
                    {f.type === "folder"
                      ? <FolderOpen className="w-4 h-4" style={{ color: EXT_COLOR[f.type] }} />
                      : <File className="w-4 h-4" style={{ color: EXT_COLOR[f.type] ?? "#9CA3AF" }} />
                    }
                    <span className="text-[#F9FAFB] text-xs font-medium">{f.name}</span>
                    {f.items !== null && <span className="text-[#6B7280] text-[10px]">({f.items} items)</span>}
                  </div>
                </td>
                <td className="px-5 py-3"><span className="px-2 py-0.5 bg-[#111827] text-[#9CA3AF] text-[10px] rounded font-mono">{f.type}</span></td>
                <td className="px-5 py-3 text-[#9CA3AF] text-xs">{f.size}</td>
                <td className="px-5 py-3 text-[#6B7280] text-xs">{f.modified}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
