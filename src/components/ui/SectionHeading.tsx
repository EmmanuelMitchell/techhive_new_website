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
  const eyebrowPill =
    theme === "dark"
      ? "th-glass-navy text-accent-teal"
      : "bg-primary-blue/10 text-primary-blue";

  return (
    <div className={`flex flex-col gap-4 ${alignClasses} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-widest uppercase ${eyebrowPill}`}
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-green" />
          {eyebrow}
        </span>
      )}
      <h2 className={`font-heading font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight ${headingColor}`}>
        {heading}
      </h2>
      {subtitle && (
        <p className={`max-w-2xl text-base ${subtitleColor} ${align === "center" ? "mx-auto" : ""}`}>{subtitle}</p>
      )}
      <span className="th-gradient-animate mt-1 h-1.5 w-20 rounded-full bg-gradient-to-r from-primary-blue via-accent-teal to-accent-green" />
    </div>
  );
}
