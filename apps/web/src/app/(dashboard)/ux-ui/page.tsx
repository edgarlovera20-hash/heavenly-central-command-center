import { Palette } from "lucide-react";

const COLORS = [
  { name: "Background",  hex: "#0A0F1C" },
  { name: "Surface",     hex: "#0E1525" },
  { name: "Surface-2",   hex: "#111827" },
  { name: "Border",      hex: "#1F2937" },
  { name: "Primary",     hex: "#0066FF" },
  { name: "Cyan",        hex: "#0066FF" },
  { name: "Success",     hex: "#10B981" },
  { name: "Warning",     hex: "#F59E0B" },
  { name: "Error",       hex: "#EF4444" },
  { name: "Text-1",      hex: "#F9FAFB" },
  { name: "Text-2",      hex: "#E5E7EB" },
  { name: "Text-3",      hex: "#9CA3AF" },
];

export default function UxUiPage() {
  return (
    <div className="space-y-6">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#7C3AED]/10 flex items-center justify-center"><Palette className="w-4 h-4 text-[#7C3AED]" /></div>
          <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Design System</h2><p className="text-[#9CA3AF] text-xs">Tokens de diseño y componentes del ecosistema</p></div>
        </div>
      </div>

      <div>
        <h3 className="text-[#F9FAFB] font-semibold text-sm mb-3">Paleta de Colores</h3>
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {COLORS.map((c) => (
            <div key={c.name} className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-3 text-center">
              <div className="w-8 h-8 rounded-lg mx-auto mb-2" style={{ backgroundColor: c.hex }} />
              <p className="text-[#9CA3AF] text-[10px]">{c.name}</p>
              <p className="text-[#6B7280] text-[9px] font-mono">{c.hex}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-[#F9FAFB] font-semibold text-sm mb-3">Componentes</h3>
        <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap gap-2">
            <button className="bg-[#0066FF] hover:bg-[#0052CC] text-white px-4 py-2 rounded-lg text-xs font-medium">Primary</button>
            <button className="bg-[#0066FF] hover:bg-[#0052CC] text-white px-4 py-2 rounded-lg text-xs font-medium">Blue</button>
            <button className="bg-[#0E1525] border border-[#1F2937] text-[#E5E7EB] hover:border-[#374151] px-4 py-2 rounded-lg text-xs">Secondary</button>
            <button className="bg-[#EF4444]/10 border border-[#EF4444]/30 text-[#EF4444] px-4 py-2 rounded-lg text-xs">Danger</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {[["success","#10B981"],["warning","#F59E0B"],["error","#EF4444"],["info","#0066FF"],["neutral","#9CA3AF"]].map(([l,c])=>(
              <span key={l} className="px-2.5 py-0.5 rounded-full text-xs font-medium" style={{background:`${c}20`,color:c}}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-[#F9FAFB] font-semibold text-sm mb-3">Tipografía</h3>
        <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5 space-y-3">
          <p className="text-[#F9FAFB] text-2xl font-bold" style={{fontFamily:"Poppins"}}>Poppins — Headings</p>
          <p className="text-[#E5E7EB] text-sm">Inter — UI Body Text</p>
          <p className="text-[#9CA3AF] text-xs">Inter Light — Captions and metadata</p>
          <code className="text-[#0066FF] text-xs font-mono bg-[#111827] px-3 py-1 rounded block">Monospace — Code and tokens</code>
        </div>
      </div>
    </div>
  );
}
