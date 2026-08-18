import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface BadgeProps {
  icon?: LucideIcon;
  children: ReactNode;
  variant?: "light" | "dark" | "green" | "glass";
  className?: string;
}

const variantClasses = {
  light: "bg-surface-light-gray text-text-dark",
  dark: "bg-white/10 text-white",
  green: "bg-accent-green/15 text-accent-green",
  glass: "th-glass-navy text-white",
};

export default function Badge({ icon: Icon, children, variant = "light", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold uppercase tracking-wide ${variantClasses[variant]} ${className}`}
    >
      {Icon && <Icon size={14} />}
      {children}
    </span>
  );
}
