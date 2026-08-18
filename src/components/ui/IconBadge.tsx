import type { LucideIcon } from "lucide-react";

export type IconBadgeColor = "blue" | "green" | "orange" | "teal" | "navy" | "white" | "gradient";

interface IconBadgeProps {
  icon: LucideIcon;
  color?: IconBadgeColor;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const colorClasses: Record<IconBadgeColor, string> = {
  blue: "bg-primary-blue/10 text-primary-blue",
  green: "bg-accent-green/10 text-accent-green",
  orange: "bg-accent-orange/10 text-accent-orange",
  teal: "bg-accent-teal/10 text-accent-teal",
  navy: "bg-primary-navy/10 text-primary-navy",
  white: "bg-white text-primary-blue shadow-card",
  gradient: "bg-gradient-to-br from-primary-blue via-accent-teal to-accent-green text-white shadow-glow-blue",
};

const sizeClasses = {
  sm: "h-9 w-9",
  md: "h-12 w-12",
  lg: "h-16 w-16",
};

const iconSizes = {
  sm: 16,
  md: 22,
  lg: 30,
};

export default function IconBadge({ icon: Icon, color = "blue", size = "md", className = "" }: IconBadgeProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 ${sizeClasses[size]} ${colorClasses[color]} ${className}`}
    >
      <Icon size={iconSizes[size]} strokeWidth={2} />
    </span>
  );
}
