import {
  BrainCircuit,
  RadioTower,
  Cloud,
  CreditCard,
  Cpu,
  Shield,
  ServerCog,
  Lightbulb,
  Users2,
  Network,
  Code2,
  BarChart3,
  CloudCog,
  ShieldCheck,
  MessageSquare,
  Hash,
  Share2,
  Wallet,
  MonitorCheck,
  Wifi,
  MessageCircle,
  TrendingUp,
  DollarSign,
  Zap,
  Lock,
  Headset,
  Sun,
  Plug,
  Fuel,
  BatteryCharging,
  Leaf,
  BadgeCheck,
  type LucideIcon,
} from "lucide-react";
import serviceDatacenter from "../assets/images/service-datacenter.jpg";
import serviceTelecomTower from "../assets/images/service-telecom-tower.jpg";
import serviceSolarWind from "../assets/images/service-solar-wind.jpg";
import powerSolarInstaller from "../assets/images/power-solar-installer.jpg";
import powerElectricalPanel from "../assets/images/power-electrical-panel.jpg";
import powerGenerator from "../assets/images/power-generator.jpg";
import powerBatteryStorage from "../assets/images/power-battery-storage.jpg";

export interface HeroBadge {
  icon: LucideIcon;
  label: string;
}

export const heroFloatingBadges: HeroBadge[] = [
  { icon: BrainCircuit, label: "AI & Analytics" },
  { icon: RadioTower, label: "Connectivity" },
  { icon: Cloud, label: "Cloud Solutions" },
  { icon: CreditCard, label: "Fintech Solutions" },
  { icon: Cpu, label: "Smart Systems" },
  { icon: Shield, label: "Cybersecurity" },
];

export interface ServiceCategory {
  slug: "ict" | "telecom" | "power";
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
  href: string;
}

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "ict",
    icon: ServerCog,
    title: "ICT Solutions",
    description:
      "Comprehensive IT infrastructure design, implementation, and management services for businesses of all sizes in Sierra Leone.",
    image: serviceDatacenter,
    href: "/services?tab=ict",
  },
  {
    slug: "telecom",
    icon: RadioTower,
    title: "Telecom Infrastructure",
    description:
      "Reliable telecommunications network solutions, including fiber optic, wireless, and satellite connectivity for urban and rural areas.",
    image: serviceTelecomTower,
    href: "/services?tab=telecom",
  },
  {
    slug: "power",
    icon: Lightbulb,
    title: "Power Solutions",
    description:
      "Sustainable energy solutions including solar power systems, energy storage, and smart grid technologies to power your operations.",
    image: serviceSolarWind,
    href: "/services?tab=power",
  },
];

export interface IconCard {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
}

export const ictServices: IconCard[] = [
  {
    icon: Users2,
    title: "ICT Consultancy",
    description: "Strategic ICT advisory, assessments and roadmaps to help you achieve your business goals.",
  },
  {
    icon: Network,
    title: "Network Infrastructure",
    description: "Design, implementation and management of secure, reliable and scalable network infrastructures.",
  },
  {
    icon: Code2,
    title: "Software Development",
    description: "Custom web and mobile applications to streamline operations and enhance productivity.",
  },
  {
    icon: BarChart3,
    title: "Data Analysis & Reporting",
    description: "Transform your data into actionable insights for smarter, data-driven decisions.",
  },
  {
    icon: CloudCog,
    title: "Cloud Solutions",
    description: "Cloud migration, deployment and management for flexible, secure and cost-effective operations.",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity Solutions",
    description: "Protect your business with robust security solutions, monitoring and risk management.",
  },
];

export interface TelcoService {
  icon: LucideIcon;
  accent: "blue" | "green" | "orange" | "teal" | "navy";
  title: string;
  description: string;
  bullets: string[];
}

export const telcoServices: TelcoService[] = [
  {
    icon: MessageSquare,
    accent: "blue",
    title: "Bulk SMS Services",
    description: "High-performance SMS gateway for marketing, alerts, notifications and two-way communication.",
    bullets: ["Fast & reliable delivery", "API integration", "Real-time delivery reports"],
  },
  {
    icon: Hash,
    accent: "green",
    title: "USSD Integration",
    description: "Interactive USSD solutions for balance enquiries, payments, subscriptions and customer self-care.",
    bullets: ["Telco-agnostic solutions", "Real-time responses", "Secure & scalable"],
  },
  {
    icon: Share2,
    accent: "teal",
    title: "Connectivity Solutions",
    description: "Secure VPN and dedicated connectivity solutions that keep your business connected anywhere.",
    bullets: ["VPN connectivity", "MPLS & Leased lines", "High availability"],
  },
  {
    icon: Wallet,
    accent: "orange",
    title: "Mobile Money Integration",
    description: "Seamless integration with mobile money platforms for collections, payouts and reconciliation.",
    bullets: ["Multiple wallets supported", "Secure transactions", "Easy integration"],
  },
  {
    icon: MonitorCheck,
    accent: "navy",
    title: "Managed Services & Monitoring",
    description: "Proactive monitoring and managed services to ensure uptime, performance and optimal delivery.",
    bullets: ["24/7 System monitoring", "Performance analytics", "Issue resolution & support"],
  },
];

export interface TrustBadge {
  icon: LucideIcon;
  title: string;
  description?: string;
}

export const telcoHeroFloatingLabels: HeroBadge[] = [
  { icon: Wifi, label: "Reliable Connectivity" },
  { icon: MessageCircle, label: "Seamless Communication" },
  { icon: TrendingUp, label: "Smart Solutions" },
  { icon: DollarSign, label: "Efficient Transactions" },
];

export const telcoTrustBadges: TrustBadge[] = [
  { icon: ShieldCheck, title: "99.9% Uptime Guarantee" },
  { icon: Zap, title: "High-Speed Reliable Delivery" },
  { icon: Lock, title: "Secure End-to-End Security" },
  { icon: Network, title: "Scalable Built for Growth" },
  { icon: Headset, title: "24/7 Support Always Available" },
];

export interface PowerCard {
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
}

export const powerServices: PowerCard[] = [
  {
    icon: Sun,
    title: "Solar Power Installation & Maintenance",
    description: "End-to-end solar solutions from design and installation to inspection and ongoing maintenance.",
    image: powerSolarInstaller,
  },
  {
    icon: Plug,
    title: "Electrical Installation",
    description: "Safe, reliable and efficient electrical installations for commercial, industrial and residential projects.",
    image: powerElectricalPanel,
  },
  {
    icon: Fuel,
    title: "Generator Installation & Maintenance",
    description: "Reliable backup power solutions with professional installation, servicing and maintenance.",
    image: powerGenerator,
  },
  {
    icon: BatteryCharging,
    title: "Energy Storage Solutions",
    description: "Advanced battery storage systems to optimize energy use and ensure uninterrupted power.",
    image: powerBatteryStorage,
  },
];

export const powerTrustBadges: TrustBadge[] = [
  { icon: ShieldCheck, title: "Reliable & Safe", description: "Solutions you can count on" },
  { icon: Leaf, title: "Sustainable", description: "Clean energy for a better tomorrow" },
  { icon: BadgeCheck, title: "Expert Team", description: "Certified professionals you can trust" },
  { icon: Headset, title: "24/7 Support", description: "Always here when you need us" },
  { icon: TrendingUp, title: "Cost Efficient", description: "Smarter solutions for better ROI" },
];
