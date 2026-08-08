import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

interface ThemeToggleProps {
  light?: boolean;
  className?: string;
}

export default function ThemeToggle({ light = false, className = "" }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`th-transition relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full ${
        light ? "text-white/90 hover:bg-white/10" : "text-text-dark hover:bg-surface-light-gray"
      } ${className}`}
    >
      <Sun
        size={18}
        className={`th-transition absolute ${isDark ? "-translate-y-6 opacity-0" : "translate-y-0 opacity-100"}`}
      />
      <Moon
        size={18}
        className={`th-transition absolute ${isDark ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
      />
    </button>
  );
}
