import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

export type ButtonVariant = "gradient" | "outline" | "outline-light" | "dark";

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  to?: string;
  variant?: ButtonVariant;
  showArrow?: boolean;
  className?: string;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  gradient:
    "bg-gradient-to-r from-primary-blue to-accent-green text-white shadow-glow-blue hover:shadow-glow-green",
  outline:
    "border-2 border-primary-blue text-primary-blue bg-transparent hover:bg-primary-blue hover:text-white",
  "outline-light":
    "border-2 border-white/50 text-white bg-transparent hover:bg-white hover:text-primary-navy",
  dark: "bg-primary-navy text-white hover:bg-primary-navy-light",
};

export default function Button({
  to,
  variant = "gradient",
  showArrow = true,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-heading font-semibold text-sm sm:text-base transition-all duration-200 hover:-translate-y-0.5 ${variantClasses[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
        {showArrow && <ArrowRight size={18} />}
      </Link>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
      {showArrow && <ArrowRight size={18} />}
    </button>
  );
}
