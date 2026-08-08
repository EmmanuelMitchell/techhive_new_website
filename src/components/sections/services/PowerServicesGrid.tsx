import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import IconBadge from "../../ui/IconBadge";
import SectionHeading from "../../ui/SectionHeading";
import Reveal from "../../ui/Reveal";
import { powerServices } from "../../../data/services";

export default function PowerServicesGrid() {
  return (
    <section id="power-solutions" className="bg-surface-light-gray py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What We Offer"
          heading="Our Power Solutions"
          subtitle="Reliable, sustainable energy systems designed and maintained by certified professionals."
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {powerServices.map((service, i) => (
            <Reveal key={service.title} delay={(i % 4) * 100}>
              <div className="group relative flex h-80 flex-col justify-end overflow-hidden rounded-card-lg shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-lg">
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-navy via-primary-navy/60 to-transparent" />
                <div className="relative flex flex-col gap-2 p-6">
                  <IconBadge icon={service.icon} color="green" size="md" />
                  <h3 className="font-heading text-base font-bold text-white">{service.title}</h3>
                  <p className="text-xs text-text-light-muted">{service.description}</p>
                  <Link to="/contact" className="inline-flex items-center gap-1 text-sm font-semibold text-accent-green">
                    Learn more <ArrowRight size={16} />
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
