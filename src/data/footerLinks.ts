export interface FooterLink {
  label: string;
  href: string;
}

export const footerServiceLinks: FooterLink[] = [
  { label: "ICT Solutions", href: "/services?tab=ict" },
  { label: "Telecom Infrastructure", href: "/services?tab=telecom" },
  { label: "Power Solutions", href: "/services?tab=power" },
  { label: "Cybersecurity Solutions", href: "/services?tab=ict" },
  { label: "Cloud Solutions", href: "/services?tab=ict" },
];

export const legalLinks: FooterLink[] = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

export const brandRecap =
  "We deliver innovative ICT, telecommunications, and sustainable power solutions that empower businesses and institutions to enhance productivity, connectivity, and operational resilience across Sierra Leone.";
