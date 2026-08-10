import type { ComponentType } from "react";
import { MapPin, Mail, Phone, Clock, ShieldCheck, Clock3, X, type LucideIcon } from "lucide-react";
import { LinkedinIcon, FacebookIcon, WhatsappIcon } from "../assets/icons/SocialIcons";

export const whatsappNumber = "23277345020";
export const whatsappLink = `https://wa.me/${whatsappNumber}`;

export interface ContactInfoRow {
  icon: LucideIcon;
  label: string;
  lines: string[];
}

export interface ContactInfoLinkRow extends ContactInfoRow {
  href: (line: string) => string;
}

export const contactInfo: {
  headOffice: ContactInfoRow;
  email: ContactInfoLinkRow;
  phone: ContactInfoLinkRow;
  hours: ContactInfoRow;
} = {
  headOffice: {
    icon: MapPin,
    label: "Our Office",
    lines: ["Earth Station, Wilberforce", "Freetown, Sierra Leone"],
  },
  email: {
    icon: Mail,
    label: "Email Us",
    lines: ["info@techhiveinnovations.com"],
    href: (line: string) => `mailto:${line}`,
  },
  phone: {
    icon: Phone,
    label: "Call Us",
    lines: ["+232 77 345 020", "+232 72 000 003"],
    href: (line: string) => `tel:${line.replace(/\s+/g, "")}`,
  },
  hours: {
    icon: Clock,
    label: "Business Hours",
    lines: ["Mon - Fri: 8:00 AM - 5:00 PM", "Sat: 9:00 AM - 1:00 PM"],
  },
};

export interface SocialLink {
  icon: ComponentType<{ className?: string }>;
  label: string;
  href: string;
}

export const socialLinks: SocialLink[] = [
  { icon: LinkedinIcon, label: "LinkedIn", href: "#" },
  { icon: X, label: "X", href: "#" },
  { icon: FacebookIcon, label: "Facebook", href: "#" },
  { icon: WhatsappIcon, label: "WhatsApp", href: whatsappLink },
];

export interface ContactHeroBadge {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const contactHeroBadges: ContactHeroBadge[] = [
  { icon: ShieldCheck, title: "Expert Support", description: "Talk to our specialists" },
  { icon: Clock3, title: "Fast Response", description: "We reply within 24hrs" },
  { icon: ShieldCheck, title: "Secure & Reliable", description: "Your data is protected" },
];
