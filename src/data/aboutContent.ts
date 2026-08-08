import { Users, ShieldCheck, Lightbulb, Target, type LucideIcon } from "lucide-react";

export const aboutPreview = {
  eyebrow: "EMPOWERING BUSINESSES THROUGH TECHNOLOGY",
  heading: "About Tech Hive Innovations",
  tag: "WHO WE ARE",
  subheading: "Driving Innovation. Building a Smarter Future.",
  paragraphs: [
    "Tech Hive Innovations is a technology-driven company delivering innovative ICT, telecommunications, and sustainable power solutions for businesses and institutions across Sierra Leone.",
    "With a focus on excellence, integrity, and client satisfaction, we empower organizations to enhance productivity, connectivity, and operational resilience through cutting-edge solutions.",
  ],
  missionCallout: {
    icon: Target,
    title: "OUR MISSION",
    text: "To drive business success by providing innovative technological solutions that enhance productivity, efficiency, and growth.",
  },
};

export interface FloatingBadge {
  icon: LucideIcon;
  label: string;
}

export const aboutFloatingBadges: FloatingBadge[] = [
  { icon: Users, label: "Client Focused" },
  { icon: ShieldCheck, label: "Integrity & Excellence" },
  { icon: Lightbulb, label: "Innovation Driven" },
];
