export type BadgeVariant = "success" | "warning" | "error" | "info" | "neutral";

const styles: Record<BadgeVariant, string> = {
  success: "bg-[#10B981]/20 text-[#10B981]",
  warning: "bg-[#F59E0B]/20 text-[#F59E0B]",
  error: "bg-[#EF4444]/20 text-[#EF4444]",
  info: "bg-[#0066FF]/20 text-[#0066FF]",
  neutral: "bg-[#374151] text-[#9CA3AF]",
};

export function StatusBadge({ label, variant = "neutral" }: { label: string; variant?: BadgeVariant }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${styles[variant]}`}>
      <span className="w-1 h-1 rounded-full bg-current" />
      {label}
    </span>
  );
}
