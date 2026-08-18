import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

export type ButtonVariant = "gradient" | "outline" | "outline-light" | "dark" | "glass";

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  to?: string;
  variant?: ButtonVariant;
  showArrow?: boolean;
  className?: string;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  gradient:
    "th-gradient-animate bg-gradient-to-r from-primary-blue via-accent-teal to-accent-green text-white shadow-glow-blue hover:shadow-glow-green",
  outline:
    "border-2 border-primary-blue text-primary-blue bg-transparent hover:bg-primary-blue hover:text-white",
  "outline-light":
    "border-2 border-white/50 text-white bg-transparent backdrop-blur-sm hover:border-white hover:bg-white hover:text-primary-navy",
  dark: "bg-primary-navy text-white hover:bg-primary-navy-light",
  glass: "th-glass-navy text-white hover:bg-white/15 hover:shadow-glow-teal",
};

export default function Button({
  to,
  variant = "gradient",
  showArrow = true,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const classes = `th-shine group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-heading font-semibold text-sm sm:text-base transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 ${variantClasses[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
        {showArrow && <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />}
      </Link>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
      {showArrow && <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />}
    </button>
  );
}
