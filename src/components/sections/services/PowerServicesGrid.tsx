import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import IconBadge from "../../ui/IconBadge";
import SectionHeading from "../../ui/SectionHeading";
import Reveal from "../../ui/Reveal";
import { powerServices } from "../../../data/services";

export default function PowerServicesGrid() {
  return (
    <section id="power-solutions" className="relative overflow-hidden bg-surface-light-gray py-20 lg:py-28">
      <div className="th-dot-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What We Offer"
          heading="Our Power Solutions"
          subtitle="Reliable, sustainable energy systems designed and maintained by certified professionals."
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {powerServices.map((service, i) => (
            <Reveal key={service.title} delay={(i % 4) * 100}>
              <div className="th-gradient-border group relative flex h-80 flex-col justify-end overflow-hidden rounded-card-lg shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-card-lg">
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-navy via-primary-navy/60 to-transparent" />
                <div className="relative flex flex-col gap-2 p-6">
                  <IconBadge
                    icon={service.icon}
                    color="green"
                    size="md"
                    className="transition-transform duration-300 group-hover:scale-110 group-hover:shadow-glow-green"
                  />
                  <h3 className="font-heading text-base font-bold text-white">{service.title}</h3>
                  <p className="text-xs text-text-light-muted">{service.description}</p>
                  <Link to="/contact" className="inline-flex items-center gap-1 text-sm font-semibold text-accent-green">
                    Learn more{" "}
                    <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
