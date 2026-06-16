import { CheckCircle, XCircle, ExternalLink } from "lucide-react";

const SERVICES = [
  { name: "Microsoft 365 (Exchange)", description: "Email y calendarios corporativos vía Outlook", status: "disconnected", detail: null },
  { name: "Azure AD / Entra ID", description: "Autenticación SSO con cuentas Microsoft", status: "disconnected", detail: null },
  { name: "SharePoint Online", description: "Gestión documental y colaboración", status: "disconnected", detail: null },
  { name: "Microsoft Teams", description: "Notificaciones y alertas del ecosistema", status: "disconnected", detail: null },
  { name: "OneDrive for Business", description: "Almacenamiento de archivos corporativos", status: "disconnected", detail: null },
  { name: "Power BI Embedded", description: "Dashboards empresariales embebidos en HD-BRAIN", status: "disconnected", detail: null },
];

const SETUP_STEPS = [
  { step: 1, title: "Registrar aplicación en Azure Portal", description: "Crea una App Registration en portal.azure.com con los scopes necesarios." },
  { step: 2, title: "Configurar variables de entorno", description: "Agrega AZURE_CLIENT_ID, AZURE_CLIENT_SECRET y AZURE_TENANT_ID al .env del ecosistema." },
  { step: 3, title: "Activar integración desde este panel", description: "Haz clic en 'Conectar' en cualquier servicio Microsoft para iniciar el flujo OAuth2." },
];

export default function MicrosoftPage() {
  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#0078D4]/10 flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
              <rect x="1" y="1" width="10" height="10" fill="#F25022"/>
              <rect x="13" y="1" width="10" height="10" fill="#7FBA00"/>
              <rect x="1" y="13" width="10" height="10" fill="#00A4EF"/>
              <rect x="13" y="13" width="10" height="10" fill="#FFB900"/>
            </svg>
          </div>
          <div>
            <h2 className="text-[#F9FAFB] font-semibold text-sm">Microsoft 365 — Integración</h2>
            <p className="text-[#9CA3AF] text-xs">Servicios Microsoft conectados al ecosistema Heavenly Dreams</p>
          </div>
        </div>
      </div>

      <div className="bg-[#F59E0B]/5 border border-[#F59E0B]/20 rounded-xl p-4 flex items-start gap-3">
        <span className="text-[#F59E0B] text-lg">⚠</span>
        <div>
          <p className="text-[#F59E0B] text-xs font-medium">Integración no configurada</p>
          <p className="text-[#9CA3AF] text-[10px] mt-0.5">Ningún servicio Microsoft está conectado. Sigue los pasos de configuración para habilitar esta integración.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {SERVICES.map((s) => (
          <div key={s.name} className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-4 opacity-70">
            <div className="flex items-start justify-between mb-2">
              <p className="text-[#F9FAFB] text-xs font-semibold">{s.name}</p>
              <XCircle className="w-3.5 h-3.5 text-[#EF4444] flex-shrink-0" />
            </div>
            <p className="text-[#6B7280] text-[10px] mb-3">{s.description}</p>
            <button className="flex items-center gap-1 text-[#0066FF] text-[10px] hover:underline">
              <ExternalLink className="w-2.5 h-2.5" />Conectar
            </button>
          </div>
        ))}
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <p className="text-[#6B7280] text-[10px] font-semibold uppercase tracking-widest mb-4">Pasos de Configuración</p>
        <div className="space-y-4">
          {SETUP_STEPS.map((step) => (
            <div key={step.step} className="flex items-start gap-4">
              <div className="w-6 h-6 rounded-full bg-[#0078D4]/10 border border-[#0078D4]/30 flex items-center justify-center flex-shrink-0">
                <span className="text-[#0078D4] text-[10px] font-bold">{step.step}</span>
              </div>
              <div>
                <p className="text-[#E5E7EB] text-xs font-medium">{step.title}</p>
                <p className="text-[#6B7280] text-[10px] mt-0.5">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
