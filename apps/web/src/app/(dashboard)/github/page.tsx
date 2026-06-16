import { Github, GitBranch, GitCommit, AlertCircle, CheckCircle } from "lucide-react";

const REPOS = [
  { name: "heavenly-central-command-center", branch: "main", lastCommit: "feat: blue design system", commitsAhead: 0, status: "clean", visibility: "private" },
  { name: "HD-CORE", branch: "main", lastCommit: "fix: RBAC permission cache", commitsAhead: 2, status: "behind", visibility: "private" },
  { name: "HD-CRM", branch: "develop", lastCommit: "feat: whatsapp integration", commitsAhead: 0, status: "clean", visibility: "private" },
  { name: "HD-BRAIN", branch: "main", lastCommit: "chore: update KPI models", commitsAhead: 0, status: "clean", visibility: "private" },
  { name: "HD-RH", branch: "develop", lastCommit: "feat: candidate pipeline", commitsAhead: 1, status: "ahead", visibility: "private" },
  { name: "HD-OPERATIONS", branch: "main", lastCommit: "fix: task sync retry logic", commitsAhead: 0, status: "clean", visibility: "private" },
];

const CI_RUNS = [
  { repo: "HD-CRM", branch: "develop", status: "success", duration: "2m 14s", trigger: "push", time: "hace 1h" },
  { repo: "HD-RH", branch: "develop", status: "success", duration: "1m 58s", trigger: "push", time: "hace 2h" },
  { repo: "HD-CORE", branch: "main", status: "failure", duration: "45s", trigger: "push", time: "hace 3h" },
  { repo: "heavenly-central-command-center", branch: "main", status: "success", duration: "3m 02s", trigger: "push", time: "hace 5h" },
];

export default function GithubPage() {
  return (
    <div className="space-y-5">
      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#F9FAFB]/5 border border-[#1F2937] flex items-center justify-center"><Github className="w-4 h-4 text-[#F9FAFB]" /></div>
          <div><h2 className="text-[#F9FAFB] font-semibold text-sm">GitHub — Estado del Ecosistema</h2><p className="text-[#9CA3AF] text-xs">Repositorios, branches y CI/CD de todos los proyectos HD</p></div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {REPOS.map((r) => (
          <div key={r.name} className="bg-[#0E1525] border border-[#1F2937] rounded-xl p-4 hover:border-[#374151] transition-colors">
            <div className="flex items-start justify-between mb-2">
              <p className="text-[#F9FAFB] text-xs font-semibold">{r.name}</p>
              <span className="px-1.5 py-0.5 bg-[#111827] text-[#6B7280] text-[9px] rounded">{r.visibility}</span>
            </div>
            <div className="flex items-center gap-1.5 mb-2">
              <GitBranch className="w-3 h-3 text-[#9CA3AF]" />
              <span className="text-[#9CA3AF] text-[10px] font-mono">{r.branch}</span>
              {r.status === "behind" && <span className="ml-auto px-1.5 py-0.5 bg-[#F59E0B]/10 text-[#F59E0B] text-[9px] rounded">behind</span>}
              {r.status === "ahead" && <span className="ml-auto px-1.5 py-0.5 bg-[#0066FF]/10 text-[#0066FF] text-[9px] rounded">+{r.commitsAhead}</span>}
              {r.status === "clean" && <span className="ml-auto px-1.5 py-0.5 bg-[#10B981]/10 text-[#10B981] text-[9px] rounded">✓</span>}
            </div>
            <div className="flex items-center gap-1.5">
              <GitCommit className="w-3 h-3 text-[#6B7280]" />
              <span className="text-[#6B7280] text-[10px] truncate">{r.lastCommit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#0E1525] border border-[#1F2937] rounded-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-[#1F2937]">
          <p className="text-[#6B7280] text-[10px] font-semibold uppercase tracking-widest">Últimas ejecuciones CI/CD</p>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1F2937]">
              {["Repositorio","Branch","Estado","Duración","Trigger","Hace"].map((h) => (
                <th key={h} className="text-left text-[#6B7280] text-[10px] font-semibold uppercase tracking-wider px-5 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CI_RUNS.map((run, i) => (
              <tr key={i} className="border-b border-[#1F2937] last:border-0 hover:bg-[#111827]/50">
                <td className="px-5 py-3 text-[#F9FAFB] text-xs font-medium">{run.repo}</td>
                <td className="px-5 py-3 text-[#9CA3AF] text-xs font-mono">{run.branch}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-1.5">
                    {run.status === "success"
                      ? <CheckCircle className="w-3.5 h-3.5 text-[#10B981]" />
                      : <AlertCircle className="w-3.5 h-3.5 text-[#EF4444]" />}
                    <span className={`text-xs ${run.status === "success" ? "text-[#10B981]" : "text-[#EF4444]"}`}>{run.status}</span>
                  </div>
                </td>
                <td className="px-5 py-3 text-[#9CA3AF] text-xs font-mono">{run.duration}</td>
                <td className="px-5 py-3 text-[#6B7280] text-xs">{run.trigger}</td>
                <td className="px-5 py-3 text-[#6B7280] text-xs">{run.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
