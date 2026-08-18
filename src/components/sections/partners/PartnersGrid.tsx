import { Building2 } from "lucide-react";
import Card from "../../ui/Card";
import IconBadge from "../../ui/IconBadge";
import SectionHeading from "../../ui/SectionHeading";
import Reveal from "../../ui/Reveal";
import type { Partner } from "../../../data/partners";

interface PartnersGridProps {
  partners: Partner[];
}

export default function PartnersGrid({ partners }: PartnersGridProps) {
  return (
    <section className="relative overflow-hidden bg-surface-white py-20 lg:py-28">
      <div className="th-dot-pattern pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Network"
          heading={
            <>
              Our <span className="text-primary-blue">Partners</span>
            </>
          }
          subtitle="We're proud to work alongside these organizations to deliver connected, powered, and digitally transformed communities."
          className="mb-14"
        />

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {partners.map((partner, i) => (
            <Reveal key={partner.name} delay={Math.min(i * 60, 480)}>
              <Card
                hover={false}
                className="th-transition group flex h-32 flex-col items-center justify-center gap-3 border border-surface-border p-6 text-center hover:scale-105 hover:shadow-card-lg"
              >
                <IconBadge
                  icon={Building2}
                  color="blue"
                  size="md"
                  className="transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-primary-blue group-hover:to-accent-green group-hover:text-white group-hover:shadow-glow-blue"
                />
                <span className="text-sm font-semibold text-text-dark">{partner.name}</span>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
