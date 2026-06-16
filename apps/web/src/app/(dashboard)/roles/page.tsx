"use client";
import { useEffect, useState } from "react";
import { ShieldCheck, Plus, RefreshCw, ChevronDown } from "lucide-react";
import { apiFetch } from "@/lib/api";

interface Role { id: string; name: string; description: string; permissions: string[]; userCount: number; }

export default function RolesPage() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    apiFetch<{ roles: Role[] }>("/roles").then((d) => setRoles(d.roles)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0066FF]/10 flex items-center justify-center"><ShieldCheck className="w-4 h-4 text-[#0066FF]" /></div>
            <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Roles & Permisos</h2><p className="text-[#9CA3AF] text-xs">Gestión de roles y permisos del ecosistema</p></div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 bg-[#111827] border border-[#1F2937] rounded-lg text-[#9CA3AF] hover:text-[#E5E7EB] transition-colors"><RefreshCw className="w-3.5 h-3.5" /></button>
            <button className="flex items-center gap-1.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"><Plus className="w-3.5 h-3.5" />Crear Rol</button>
          </div>
        </div>
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl overflow-hidden">
        {loading ? <div className="p-8 text-center text-[#6B7280] text-sm">Cargando...</div>
        : roles.length === 0 ? <div className="p-8 text-center text-[#6B7280] text-sm">No hay roles configurados.</div>
        : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-[#1F2937]">
              {["","Rol","Descripción","Permisos","Usuarios"].map((h, i) => (
                <th key={i} className="text-left px-4 py-3 text-[#6B7280] font-medium text-xs">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {roles.map((role) => (
                <>
                  <tr key={role.id} className="border-b border-[#1F2937] last:border-0 hover:bg-[#111827] transition-colors cursor-pointer" onClick={() => setExpanded(expanded === role.id ? null : role.id)}>
                    <td className="px-4 py-3"><ChevronDown className={`w-3.5 h-3.5 text-[#6B7280] transition-transform ${expanded === role.id ? "rotate-180" : ""}`} /></td>
                    <td className="px-4 py-3 text-[#F9FAFB] text-xs font-semibold">{role.name}</td>
                    <td className="px-4 py-3 text-[#9CA3AF] text-xs">{role.description}</td>
                    <td className="px-4 py-3 text-[#0066FF] text-xs font-medium">{role.permissions?.length ?? 0}</td>
                    <td className="px-4 py-3 text-[#9CA3AF] text-xs">{role.userCount ?? 0}</td>
                  </tr>
                  {expanded === role.id && (
                    <tr key={`${role.id}-exp`} className="border-b border-[#1F2937] bg-[#111827]">
                      <td colSpan={5} className="px-6 py-3">
                        <p className="text-[#6B7280] text-xs mb-2">Permisos asignados:</p>
                        <div className="flex flex-wrap gap-1.5">
                          {role.permissions?.length > 0 ? role.permissions.map((perm) => (
                            <span key={perm} className="bg-[#0066FF]/10 text-[#0066FF] text-xs px-2 py-0.5 rounded-full border border-[#0066FF]/20">{perm}</span>
                          )) : <span className="text-[#4B5563] text-xs">Sin permisos asignados</span>}
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
