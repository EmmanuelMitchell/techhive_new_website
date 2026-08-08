import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div
      className={`rounded-card bg-surface-white shadow-card ${
        hover ? "transition-all duration-300 hover:-translate-y-1 hover:shadow-card-lg" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
