import { HardDrive, CheckCircle, Clock } from "lucide-react";

const BACKUPS = [
  { name: "PostgreSQL Full Backup", size: "2.4 GB", date: "2026-06-14 02:00", status: "success", retention: "30 días" },
  { name: "PostgreSQL Incremental", size: "180 MB", date: "2026-06-14 14:00", status: "success", retention: "7 días" },
  { name: "Redis Snapshot", size: "12 MB", date: "2026-06-14 13:00", status: "success", retention: "7 días" },
  { name: "Files & Uploads", size: "8.1 GB", date: "2026-06-13 02:00", status: "success", retention: "14 días" },
  { name: "Audit Log Archive", size: "340 MB", date: "2026-06-07 02:00", status: "pending", retention: "90 días" },
];

const DESTINATIONS = [
  { name: "S3 Bucket (primary)", region: "us-east-1", path: "s3://hd-backups/prod/", status: "connected" },
  { name: "Local Volume", region: "—", path: "/var/backups/hd/", status: "connected" },
  { name: "BigQuery Archive", region: "us-central1", path: "hd-analytics.backups", status: "pending" },
];

export default function BackupsPage() {
  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#10B981]/10 flex items-center justify-center"><HardDrive className="w-4 h-4 text-[#10B981]" /></div>
            <div><h2 className="text-[#F9FAFB] font-semibold text-sm">Sistema de Backups</h2><p className="text-[#9CA3AF] text-xs">Respaldos automáticos y gestión de retención de datos</p></div>
          </div>
          <button className="flex items-center gap-1.5 bg-[#10B981] hover:bg-[#059669] text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors">
            <HardDrive className="w-3.5 h-3.5" />Backup Manual
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total almacenado", value: "10.9 GB", color: "#0066FF" },
          { label: "Último backup", value: "hace 2h", color: "#10B981" },
          { label: "Retención promedio", value: "30 días", color: "#F59E0B" },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-4">
            <p className="text-[#9CA3AF] text-xs mb-1">{label}</p>
            <p className="font-bold text-lg" style={{ color }}>{value}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-[#1F2937]">
          <p className="text-[#6B7280] text-[10px] font-semibold uppercase tracking-widest">Historial de Backups</p>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1F2937]">
              {["Nombre","Tamaño","Fecha","Retención","Estado"].map((h) => (
                <th key={h} className="text-left text-[#6B7280] text-[10px] font-semibold uppercase tracking-wider px-5 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BACKUPS.map((b) => (
              <tr key={b.name} className="border-b border-[#1F2937] last:border-0 hover:bg-[#111827]/50">
                <td className="px-5 py-3 text-[#F9FAFB] text-xs font-medium">{b.name}</td>
                <td className="px-5 py-3 text-[#9CA3AF] text-xs font-mono">{b.size}</td>
                <td className="px-5 py-3 text-[#9CA3AF] text-xs font-mono">{b.date}</td>
                <td className="px-5 py-3 text-[#9CA3AF] text-xs">{b.retention}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-1.5">
                    {b.status === "success" ? <CheckCircle className="w-3.5 h-3.5 text-[#10B981]" /> : <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />}
                    <span className={`text-xs ${b.status === "success" ? "text-[#10B981]" : "text-[#F59E0B]"}`}>{b.status}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <p className="text-[#6B7280] text-[10px] font-semibold uppercase tracking-widest mb-4">Destinos de Backup</p>
        <div className="space-y-3">
          {DESTINATIONS.map((d) => (
            <div key={d.name} className="flex items-center justify-between">
              <div>
                <p className="text-[#E5E7EB] text-xs font-medium">{d.name}</p>
                <p className="text-[#6B7280] text-[10px] font-mono">{d.path} — {d.region}</p>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${d.status === "connected" ? "bg-[#10B981]/20 text-[#10B981]" : "bg-[#F59E0B]/20 text-[#F59E0B]"}`}>
                {d.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
