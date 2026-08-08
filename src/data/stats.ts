import { Rocket, Users, ShieldCheck, Headset, Layers, type LucideIcon } from "lucide-react";

export interface Stat {
  icon: LucideIcon;
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { icon: Rocket, value: "50+", label: "Projects Delivered" },
  { icon: Users, value: "120+", label: "Enterprise Clients" },
  { icon: ShieldCheck, value: "99.9%", label: "Uptime & Reliability" },
  { icon: Headset, value: "24/7", label: "Support Available" },
  { icon: Layers, value: "15+", label: "Technologies Managed" },
];
