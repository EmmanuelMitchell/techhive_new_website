import { Link } from "react-router";
import { Home } from "lucide-react";

export interface Crumb {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: Crumb[];
  light?: boolean;
}

export default function Breadcrumb({ items, light = false }: BreadcrumbProps) {
  const baseColor = light ? "text-text-light-muted" : "text-text-muted";
  const hoverColor = light ? "hover:text-white" : "hover:text-primary-blue";
  const activeColor = light ? "text-accent-green" : "text-primary-blue";

  return (
    <nav className={`flex items-center gap-2 text-sm ${baseColor}`} aria-label="Breadcrumb">
      <Link to="/" className={`flex items-center ${hoverColor}`}>
        <Home size={14} />
      </Link>
      {items.map((item, i) => (
        <span key={item.label} className="flex items-center gap-2">
          <span>/</span>
          {item.href ? (
            <Link to={item.href} className={hoverColor}>
              {item.label}
            </Link>
          ) : (
            <span className={i === items.length - 1 ? activeColor : ""}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
