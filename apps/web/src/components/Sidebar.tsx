"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Zap, LayoutDashboard, Users, Key, Bot, Plug, Database, ShieldCheck,
  AlertTriangle, Activity, Map, Code2, AppWindow, Terminal, Brain,
  MessageSquare, Mail, HardDrive, Github, Chrome, Monitor,
  Puzzle, Download, BarChart3, ClipboardList, Wallet, Palette,
  Settings, Bell, BookOpen, Globe,
} from "lucide-react";

const NAV = [
  {
    group: "Principal",
    items: [
      { href: "/dashboard",    icon: LayoutDashboard, label: "Tablero" },
      { href: "/kpis",         icon: Activity,        label: "KPIs" },
      { href: "/agents",       icon: Bot,             label: "Agentes IA" },
    ],
  },
  {
    group: "Gestión",
    items: [
      { href: "/users",        icon: Users,           label: "Usuarios" },
      { href: "/roles",        icon: ShieldCheck,     label: "Roles" },
      { href: "/vault",        icon: Key,             label: "Bóveda" },
      { href: "/skills",       icon: Brain,           label: "Habilidades" },
      { href: "/audit",        icon: ClipboardList,   label: "Auditoría" },
    ],
  },
  {
    group: "Ecosistema",
    items: [
      { href: "/architecture", icon: Map,             label: "Arquitectura" },
      { href: "/code",         icon: Code2,           label: "Repositorios" },
      { href: "/apps",         icon: AppWindow,       label: "Aplicaciones" },
      { href: "/integrations", icon: Plug,            label: "Integraciones" },
      { href: "/ai-gateway",   icon: Zap,             label: "Gateway IA" },
    ],
  },
  {
    group: "Comunicación",
    items: [
      { href: "/crm-whatsapp", icon: MessageSquare,   label: "CRM WhatsApp" },
      { href: "/whatsapp",     icon: MessageSquare,   label: "WhatsApp Hub" },
      { href: "/email",        icon: Mail,            label: "Email" },
    ],
  },
  {
    group: "Productividad",
    items: [
      { href: "/drive",        icon: HardDrive,       label: "Drive y archivos" },
      { href: "/google",       icon: Globe,           label: "Google" },
      { href: "/microsoft",    icon: Monitor,         label: "Microsoft 365" },
      { href: "/github",       icon: Code2,           label: "GitHub" },
      { href: "/extensions",   icon: Puzzle,          label: "Extensiones" },
    ],
  },
  {
    group: "Datos",
    items: [
      { href: "/import-export",icon: Database,        label: "Importar / exportar" },
      { href: "/data-quality", icon: BarChart3,       label: "Calidad de Datos" },
      { href: "/backups",      icon: Download,        label: "Respaldos" },
      { href: "/payroll",      icon: Wallet,          label: "Nómina" },
      { href: "/memory",       icon: BookOpen,        label: "Memoria IA" },
    ],
  },
  {
    group: "HD-DATA-UNIFIER",
    items: [
      { href: "/data-unifier", icon: Database,        label: "Unificador de Datos" },
    ],
  },
  {
    group: "Sistema",
    items: [
      { href: "/actions",      icon: Terminal,        label: "Acciones" },
      { href: "/logs",         icon: ClipboardList,   label: "Registros" },
      { href: "/notifications",icon: Bell,            label: "Notificaciones" },
      { href: "/errors",       icon: AlertTriangle,   label: "Errores" },
      { href: "/ux-ui",        icon: Palette,         label: "UX / UI" },
      { href: "/settings",     icon: Settings,        label: "Configuración" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-52 flex-shrink-0 border-r border-[#1F2937] bg-[#0A0F1C] flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-4 border-b border-[#1F2937] flex-shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#0066FF] flex items-center justify-center flex-shrink-0">
            <Zap className="w-3.5 h-3.5 text-white" />
          </div>
          <div>
            <p className="text-[#F9FAFB] text-xs font-bold" style={{ fontFamily: "Poppins, sans-serif" }}>
              HD Central
            </p>
            <p className="text-[#6B7280] text-[9px]">Centro de comando</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-4">
        {NAV.map((section) => (
          <div key={section.group}>
            <p className="text-[#4B5563] text-[9px] font-semibold uppercase tracking-widest px-2 mb-1">
              {section.group}
            </p>
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-2.5 px-2 py-1.5 rounded-lg text-xs transition-all ${
                        isActive
                          ? "bg-[#0066FF]/10 text-[#0066FF] font-medium"
                          : "text-[#9CA3AF] hover:text-[#E5E7EB] hover:bg-[#111827]"
                      }`}
                    >
                      <item.icon className={`w-3.5 h-3.5 flex-shrink-0 ${isActive ? "text-[#0066FF]" : ""}`} />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-[#1F2937] flex-shrink-0">
        <p className="text-[#374151] text-[9px]">central.heavenlydreams.com.mx</p>
      </div>
    </aside>
  );
}
