import { Link } from "react-router";
import Logo from "../../assets/icons/Logo";
import { navLinks } from "../../data/navigation";
import { footerServiceLinks, legalLinks, brandRecap } from "../../data/footerLinks";
import { contactInfo, socialLinks } from "../../data/contactInfo";

export default function Footer() {
  const year = new Date().getFullYear();
  const { headOffice, email, phone, hours } = contactInfo;

  return (
    <footer className="relative overflow-hidden bg-primary-navy text-text-light">
      <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-blue/70 to-transparent" />
      <div className="th-blob th-blob-pulse -left-24 -top-24 h-72 w-72 bg-primary-blue/25" />
      <div className="th-blob th-blob-pulse th-blob-delay -right-24 bottom-0 h-80 w-80 bg-accent-green/15" />
      <div className="th-grid-pattern pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3">
              <Logo className="h-10 w-10" />
              <span className="flex flex-col leading-tight">
                <span className="font-heading text-lg font-bold text-white">
                  TECH <span className="text-accent-orange">HIVE</span>
                </span>
                <span className="text-[10px] font-semibold tracking-[0.2em] text-text-light-muted">
                  INNOVATIONS
                </span>
              </span>
            </Link>
            <p className="text-sm font-medium text-accent-green">Empowering Africa&apos;s Digital Future</p>
            <p className="text-sm leading-relaxed text-text-light-muted">{brandRecap}</p>
            <div className="mt-2 flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="th-glass-navy flex h-9 w-9 items-center justify-center rounded-full text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-gradient-to-br hover:from-primary-blue hover:to-accent-green hover:shadow-glow-blue"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-white">Quick Links</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-text-light-muted transition-colors hover:text-accent-green"
                  >
                    <span className="h-px w-0 bg-accent-green transition-all duration-200 group-hover:w-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-white">Services</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {footerServiceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-text-light-muted transition-colors hover:text-accent-green"
                  >
                    <span className="h-px w-0 bg-accent-green transition-all duration-200 group-hover:w-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-white">Contact</h3>
            <ul className="mt-4 flex flex-col gap-4 text-sm text-text-light-muted">
              <li>
                <p className="font-medium text-white">{headOffice.label}</p>
                {headOffice.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </li>
              <li>
                <p className="font-medium text-white">{email.label}</p>
                {email.lines.map((line) => (
                  <a key={line} href={email.href(line)} className="block transition-colors hover:text-accent-green">
                    {line}
                  </a>
                ))}
              </li>
              <li>
                <p className="font-medium text-white">{phone.label}</p>
                {phone.lines.map((line) => (
                  <a key={line} href={phone.href(line)} className="block transition-colors hover:text-accent-green">
                    {line}
                  </a>
                ))}
              </li>
              <li>
                <p className="font-medium text-white">{hours.label}</p>
                {hours.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-4 py-6 text-xs text-text-light-muted sm:flex-row sm:justify-between sm:px-6 lg:px-8">
          <p>&copy; {year} Tech Hive Innovations. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {legalLinks.map((link) => (
              <a key={link.label} href={link.href} className="hover:text-accent-green">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
