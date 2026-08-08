import { Link } from "react-router";
import Logo from "../../assets/icons/Logo";
import { navLinks } from "../../data/navigation";
import { footerServiceLinks, legalLinks, brandRecap } from "../../data/footerLinks";
import { contactInfo, socialLinks } from "../../data/contactInfo";

export default function Footer() {
  const year = new Date().getFullYear();
  const { headOffice, email, phone, hours } = contactInfo;

  return (
    <footer className="bg-primary-navy text-text-light">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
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
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-primary-blue"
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
                  <Link to={link.href} className="text-sm text-text-light-muted transition-colors hover:text-accent-green">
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
                  <Link to={link.href} className="text-sm text-text-light-muted transition-colors hover:text-accent-green">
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

      <div className="border-t border-white/10">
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
