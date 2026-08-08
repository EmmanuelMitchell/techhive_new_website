import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  heading: ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  heading,
  subtitle,
  align = "center",
  theme = "light",
  className = "",
}: SectionHeadingProps) {
  const alignClasses = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";
  const headingColor = theme === "dark" ? "text-white" : "text-text-dark";
  const subtitleColor = theme === "dark" ? "text-text-light-muted" : "text-text-muted";

  return (
    <div className={`flex flex-col gap-3 ${alignClasses} ${className}`}>
      {eyebrow && (
        <div className="flex items-center gap-3">
          {align === "center" && <span className="h-px w-8 bg-primary-blue/50" />}
          <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-primary-blue">
            {eyebrow}
          </span>
          {align === "center" && <span className="h-px w-8 bg-accent-green/50" />}
        </div>
      )}
      <h2 className={`font-heading font-bold text-3xl sm:text-4xl leading-tight ${headingColor}`}>{heading}</h2>
      {subtitle && (
        <p className={`max-w-2xl text-base ${subtitleColor} ${align === "center" ? "mx-auto" : ""}`}>{subtitle}</p>
      )}
      <span className="mt-1 h-1 w-16 rounded-full bg-gradient-to-r from-primary-blue to-accent-green" />
    </div>
  );
}
