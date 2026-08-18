import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import Card from "../../ui/Card";
import IconBadge from "../../ui/IconBadge";
import SectionHeading from "../../ui/SectionHeading";
import Reveal from "../../ui/Reveal";
import { ictServices } from "../../../data/services";

export default function ICTServicesGrid() {
  return (
    <section className="relative overflow-hidden bg-surface-white py-20 lg:py-28">
      <div className="th-dot-pattern pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="What We Offer" heading="Our ICT Services" className="mb-14" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ictServices.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 100}>
              <Card className="group flex h-full flex-col gap-4 p-7" glow>
                <IconBadge
                  icon={service.icon}
                  color="blue"
                  size="md"
                  className="transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary-blue group-hover:text-white group-hover:shadow-glow-blue"
                />
                <h3 className="font-heading text-lg font-bold text-text-dark">{service.title}</h3>
                <p className="text-sm text-text-muted">{service.description}</p>
                <Link
                  to="/contact"
                  className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary-blue hover:underline"
                >
                  Learn more{" "}
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
