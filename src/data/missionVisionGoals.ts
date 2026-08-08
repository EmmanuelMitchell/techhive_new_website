import { Target, Eye, Mountain, Cpu, Handshake, type LucideIcon } from "lucide-react";

export interface MvgCard {
  icon: LucideIcon;
  title: string;
  points: string[];
}

export const missionVisionGoals: MvgCard[] = [
  {
    icon: Target,
    title: "Our Mission",
    points: [
      "To deliver innovative and reliable technology solutions that empower businesses while reducing dependence on foreign service providers.",
      "By offering locally available expertise and responsive support.",
    ],
  },
  {
    icon: Eye,
    title: "Our Vision",
    points: [
      "To be the top innovative company with the best customer service in Sierra Leone.",
      "To provide innovative solutions for services most needed by businesses.",
    ],
  },
  {
    icon: Mountain,
    title: "Our Goal",
    points: [
      "To build long-term partnerships with clients based on trust and performance.",
      "To drive digital transformation across industries.",
      "To maintain high standards of quality, compliance and customer satisfaction.",
    ],
  },
];

export const buildingTomorrowBanner = {
  leftIcon: Cpu,
  rightIcon: Handshake,
  title: "Building Tomorrow's Technology Today",
  description:
    "Our values guide every decision and solution. We're committed to innovation, integrity, and sustainability— ensuring meaningful impact and measurable results.",
};
