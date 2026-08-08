import type { LucideIcon } from "lucide-react";

interface StatItemProps {
  icon: LucideIcon;
  value: string;
  label: string;
  theme?: "light" | "dark";
}

export default function StatItem({ icon: Icon, value, label, theme = "dark" }: StatItemProps) {
  const textColor = theme === "dark" ? "text-white" : "text-text-dark";
  const labelColor = theme === "dark" ? "text-text-light-muted" : "text-text-muted";

  return (
    <div className="flex items-center gap-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-accent-green">
        <Icon size={22} strokeWidth={2} />
      </span>
      <div className="flex flex-col">
        <span className={`font-heading text-xl sm:text-2xl font-bold ${textColor}`}>{value}</span>
        <span className={`text-xs sm:text-sm ${labelColor}`}>{label}</span>
      </div>
    </div>
  );
}
