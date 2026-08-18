import IconBadge from "../../ui/IconBadge";
import { contactInfo, socialLinks, type ContactInfoRow, type ContactInfoLinkRow } from "../../../data/contactInfo";

export default function ContactInfoCard() {
  const rows: (ContactInfoRow | ContactInfoLinkRow)[] = [
    contactInfo.headOffice,
    contactInfo.email,
    contactInfo.phone,
    contactInfo.hours,
  ];

  return (
    <div className="th-gradient-border rounded-card-lg bg-surface-white p-8 shadow-card">
      <h2 className="font-heading text-xl font-bold text-text-dark">Get in Touch</h2>
      <span className="mt-2 block h-1 w-10 rounded-full bg-gradient-to-r from-primary-blue to-accent-green" />

      <div className="mt-6 flex flex-col gap-6">
        {rows.map((row) => (
          <div key={row.label} className="group flex items-start gap-4">
            <IconBadge
              icon={row.icon}
              color="blue"
              size="md"
              className="transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary-blue group-hover:text-white"
            />
            <div>
              <p className="text-sm font-bold text-text-dark">{row.label}</p>
              {row.lines.map((line) =>
                "href" in row ? (
                  <a
                    key={line}
                    href={row.href(line)}
                    className="block text-sm text-text-muted transition-colors hover:text-primary-blue"
                  >
                    {line}
                  </a>
                ) : (
                  <p key={line} className="text-sm text-text-muted">
                    {line}
                  </p>
                ),
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <p className="text-sm font-bold text-text-dark">Connect With Us</p>
        <div className="mt-3 flex items-center gap-3">
          {socialLinks.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-light-gray text-text-dark transition-colors hover:bg-primary-blue hover:text-white"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
