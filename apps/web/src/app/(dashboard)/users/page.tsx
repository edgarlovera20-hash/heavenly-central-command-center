"use client";
import { useEffect, useState } from "react";
import { Users, Plus, RefreshCw, Search } from "lucide-react";
import { apiFetch } from "@/lib/api";

interface User { id: string; email: string; name: string; role: string; createdAt: string; }

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    apiFetch<{ users: User[] }>("/users").then((d) => setUsers(d.users)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const filtered = users.filter((u) =>
    u.email.toLowerCase().includes(search.toLowerCase()) || u.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0066FF]/10 flex items-center justify-center"><Users className="w-4 h-4 text-[#0066FF]" /></div>
            <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Gestión de Usuarios</h2><p className="text-[#9CA3AF] text-xs">Administra los usuarios del ecosistema</p></div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setLoading(true)} className="p-2 bg-[#111827] border border-[#1F2937] rounded-lg text-[#9CA3AF] hover:text-[#E5E7EB] transition-colors"><RefreshCw className="w-3.5 h-3.5" /></button>
            <button className="flex items-center gap-1.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"><Plus className="w-3.5 h-3.5" />Crear Usuario</button>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="w-3.5 h-3.5 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            placeholder="Buscar usuario..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#111827] border border-[#1F2937] text-[#F9FAFB] placeholder-[#6B7280] rounded-lg pl-9 pr-3 py-1.5 text-xs focus:outline-none focus:border-[#0066FF] transition-colors"
          />
        </div>
        <span className="text-[#6B7280] text-xs">{filtered.length} usuarios</span>
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-[#6B7280] text-sm">Cargando...</div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center text-[#6B7280] text-sm">No hay usuarios registrados.</div>
        ) : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-[#1F2937]">
              {["Nombre","Correo","Rol","Fecha"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-[#6B7280] font-medium text-xs">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="border-b border-[#1F2937] last:border-0 hover:bg-[#111827] transition-colors">
                  <td className="px-4 py-3 text-[#F9FAFB] text-xs font-medium">{u.name}</td>
                  <td className="px-4 py-3 text-[#9CA3AF] text-xs">{u.email}</td>
                  <td className="px-4 py-3 text-[#0066FF] text-xs">{u.role}</td>
                  <td className="px-4 py-3 text-[#6B7280] text-xs">{new Date(u.createdAt).toLocaleDateString("es-MX")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
