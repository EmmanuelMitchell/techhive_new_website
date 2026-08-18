import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Globe, ChevronDown } from "lucide-react";
import Logo from "../../assets/icons/Logo";
import Button from "../ui/Button";
import { navLinks, languageOptions } from "../../data/navigation";
import useScrolled from "../../hooks/useScrollPosition";
import ThemeToggle from "../ui/ThemeToggle";

function isLinkActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function LanguageDropdown({ light }: { light: boolean }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(languageOptions[0]);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition-colors ${
          light ? "text-white/90 hover:bg-white/10" : "text-text-dark hover:bg-surface-light-gray"
        }`}
      >
        <Globe size={16} />
        {current.code}
        <ChevronDown size={14} className={`th-transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="th-glass absolute right-0 top-full mt-2 w-36 overflow-hidden rounded-xl py-1">
          {languageOptions.map((option) => (
            <button
              key={option.code}
              type="button"
              onClick={() => {
                setCurrent(option);
                setOpen(false);
              }}
              className="flex w-full items-center justify-between px-4 py-2 text-sm text-text-dark hover:bg-primary-blue/10 dark:text-text-light"
            >
              <span>{option.label}</span>
              <span className="text-text-muted">{option.code}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = pathname === "/";
  const scrolled = useScrolled(64);

  return (
    <header
      className={`th-transition fixed inset-x-0 top-0 z-50 border-b ${
        !isHome
          ? "border-surface-border bg-white/80 backdrop-blur-xl shadow-sm dark:bg-primary-navy/80"
          : scrolled
            ? "border-white/10 bg-primary-navy/80 backdrop-blur-xl shadow-card-lg"
            : "border-transparent bg-transparent"
      }`}
    >
      <span
        className={`absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary-blue/60 to-transparent transition-opacity duration-300 ${
          scrolled || !isHome ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3" onClick={() => setMobileOpen(false)}>
          <Logo className="h-10 w-10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
          <span className="flex flex-col leading-tight">
            <span className={`font-heading text-lg font-bold ${isHome ? "text-white" : "text-text-dark"}`}>
              TECH <span className="text-accent-orange">HIVE</span>
            </span>
            <span className={`text-[10px] font-semibold tracking-[0.2em] ${isHome ? "text-text-light-muted" : "text-text-muted"}`}>
              INNOVATIONS
            </span>
            {!isHome && (
              <span className="mt-0.5 text-[10px] text-text-muted">Empowering Africa&apos;s Digital Future</span>
            )}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => {
            const active = isLinkActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                to={link.href}
                className={`relative pb-1 text-sm font-medium transition-colors ${
                  active
                    ? "text-primary-blue"
                    : isHome
                      ? "text-white/90 hover:text-white"
                      : "text-text-dark hover:text-primary-blue"
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-primary-blue via-accent-teal to-accent-green transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle light={isHome} />
          <LanguageDropdown light={isHome} />
          <Button to="/contact" variant="gradient" className="!px-5 !py-2.5 text-sm">
            Get in touch
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className={`lg:hidden ${isHome ? "text-white" : "text-text-dark"}`}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-surface-border bg-white/95 backdrop-blur-xl shadow-card-lg transition-all duration-300 ease-standard dark:bg-primary-navy/95 lg:hidden ${
          mobileOpen ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-6 pt-2">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isLinkActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active ? "bg-primary-blue/10 text-primary-blue" : "text-text-dark hover:bg-surface-light-gray"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex items-center gap-3">
            <ThemeToggle />
            <Button to="/contact" variant="gradient" className="flex-1">
              Get in touch
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
