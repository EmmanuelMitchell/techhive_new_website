import type { ReactNode } from "react";

export type CardVariant = "default" | "glass" | "navy";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  variant?: CardVariant;
  glow?: boolean;
}

const variantClasses: Record<CardVariant, string> = {
  default: "bg-surface-white",
  glass: "th-glass",
  navy: "th-glass-navy text-white",
};

export default function Card({ children, className = "", hover = true, variant = "default", glow = false }: CardProps) {
  return (
    <div
      className={`th-gradient-border rounded-card shadow-card ${variantClasses[variant]} ${
        hover
          ? `transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-lg ${glow ? "hover:shadow-glow-blue" : ""}`
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
