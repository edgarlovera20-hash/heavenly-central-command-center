"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard":    "Tablero",
  "/users":        "Usuarios",
  "/roles":        "Roles y permisos",
  "/vault":        "Bóveda de secretos",
  "/skills":       "Habilidades",
  "/audit":        "Auditoría",
  "/kpis":         "KPIs",
  "/agents":       "Agentes IA",
  "/architecture": "Arquitectura del Ecosistema",
  "/code":         "Repositorios",
  "/apps":         "Aplicaciones",
  "/integrations": "Integraciones",
  "/ai-gateway":   "Gateway IA",
  "/crm-whatsapp": "CRM WhatsApp",
  "/whatsapp":     "WhatsApp Hub",
  "/email":        "Inteligencia de correo",
  "/drive":        "Drive y archivos",
  "/google":       "Google Workspace",
  "/microsoft":    "Microsoft 365",
  "/github":       "GitHub",
  "/extensions":   "Extensiones",
  "/import-export":"Importar / exportar",
  "/data-quality":   "Calidad de Datos",
  "/data-unifier":   "HD-DATA-UNIFIER",
  "/backups":      "Respaldos",
  "/payroll":      "Nómina",
  "/memory":       "Memoria",
  "/actions":      "Acciones de comando",
  "/logs":         "Registros del sistema",
  "/notifications":"Notificaciones",
  "/errors":       "Errores",
  "/ux-ui":        "UX / UI",
  "/settings":     "Configuración",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("hd_token");
    if (!token) {
      router.replace("/login");
      return;
    }
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      if ((payload.exp ?? 0) * 1000 < Date.now()) {
        localStorage.removeItem("hd_token");
        router.replace("/login");
        return;
      }
    } catch {
      router.replace("/login");
      return;
    }
    setReady(true);
  }, [router]);

  if (!ready) {
    return (
      <div className="min-h-screen bg-[#0A0F1C] flex items-center justify-center">
        <div className="text-[#0066FF] text-sm">Cargando...</div>
      </div>
    );
  }

  const title = PAGE_TITLES[pathname] ?? "HD Central";

  return (
    <div className="flex h-screen bg-[#0A0F1C] overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header title={title} />
        <main className="flex-1 overflow-y-auto p-5">{children}</main>
      </div>
    </div>
  );
}
