import { Check } from "lucide-react";
import Card from "../../ui/Card";
import IconBadge from "../../ui/IconBadge";
import SectionHeading from "../../ui/SectionHeading";
import Reveal from "../../ui/Reveal";
import { telcoServices, type TelcoService } from "../../../data/services";

const accentBorder: Record<TelcoService["accent"], string> = {
  blue: "border-t-primary-blue",
  green: "border-t-accent-green",
  orange: "border-t-accent-orange",
  teal: "border-t-accent-teal",
  navy: "border-t-primary-navy",
};

const accentIconColor: Record<TelcoService["accent"], "blue" | "green" | "orange" | "teal" | "navy"> = {
  blue: "blue",
  green: "green",
  orange: "orange",
  teal: "teal",
  navy: "navy",
};

export default function TelcoServicesGrid() {
  return (
    <section id="telco-solutions" className="relative overflow-hidden bg-surface-light-gray py-20 lg:py-28">
      <div className="th-dot-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Telco Solutions"
          heading="Comprehensive. Scalable. Future-Ready."
          subtitle="We provide robust telecom services designed to optimize communication, reduce costs and drive operational efficiency."
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {telcoServices.map((service, i) => (
            <Reveal key={service.title} delay={(i % 5) * 90}>
              <Card className={`group flex h-full flex-col gap-4 border-t-4 p-6 ${accentBorder[service.accent]}`}>
                <IconBadge
                  icon={service.icon}
                  color={accentIconColor[service.accent]}
                  size="md"
                  className="transition-transform duration-300 group-hover:scale-110"
                />
                <h3 className="font-heading text-base font-bold text-text-dark">{service.title}</h3>
                <p className="text-sm text-text-muted">{service.description}</p>
                <ul className="mt-auto flex flex-col gap-2">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2 text-xs text-text-muted">
                      <Check className="h-3.5 w-3.5 shrink-0 text-accent-green" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
