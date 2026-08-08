import { MapPin, ShieldCheck, UserCheck, Clock, Users, Rocket, type LucideIcon } from "lucide-react";

export interface WhyChooseItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const whyChooseUs: WhyChooseItem[] = [
  {
    icon: MapPin,
    title: "Local Expertise",
    description: "Deep understanding of Sierra Leone's technology landscape and specific challenges.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Security",
    description: "Advanced security protocols to protect your digital assets and communications.",
  },
  {
    icon: UserCheck,
    title: "Certified Professionals",
    description: "Team of certified engineers and technicians with international qualifications.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock technical support and monitoring for all your systems.",
  },
  {
    icon: Users,
    title: "Customer-Centric Approach",
    description: "Solutions tailored to your specific needs, budget, and growth plans.",
  },
  {
    icon: Rocket,
    title: "Future-Proof Solutions",
    description: "Technologies designed for scalability and adaptation to evolving business needs.",
  },
];

export const experienceBadge = {
  value: "10+",
  title: "Years Experience",
  description: "Combined industry expertise",
};
