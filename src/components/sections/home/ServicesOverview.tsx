import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import IconBadge from "../../ui/IconBadge";
import SectionHeading from "../../ui/SectionHeading";
import { serviceCategories } from "../../../data/services";

export default function ServicesOverview() {
  return (
    <section className="bg-surface-light-gray py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technology Solutions"
          heading="Our Services"
          subtitle="Innovative solutions designed to power your business, connect your world, and secure your future."
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {serviceCategories.map((service) => (
            <Link
              key={service.slug}
              to={service.href}
              className="group relative flex h-96 flex-col justify-end overflow-hidden rounded-card-lg shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-lg"
            >
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-navy via-primary-navy/60 to-transparent" />
              <div className="relative flex flex-col gap-3 p-7">
                <IconBadge icon={service.icon} color="white" size="md" />
                <h3 className="font-heading text-xl font-bold text-white">{service.title}</h3>
                <p className="text-sm text-text-light-muted">{service.description}</p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent-green">
                  Learn more <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
