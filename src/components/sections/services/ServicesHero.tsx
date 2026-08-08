import { ArrowRight, Laptop, Cloud, ServerCog, Lock } from "lucide-react";
import Button from "../../ui/Button";
import IconBadge from "../../ui/IconBadge";
import datacenterImage from "../../../assets/images/service-datacenter.jpg";

export default function ServicesHero() {
  return (
    <section className="relative overflow-hidden bg-primary-navy pb-16 pt-[calc(var(--header-height)+2rem)] lg:pb-24 lg:pt-[calc(var(--header-height)+3rem)]">
      <img
        src={datacenterImage}
        alt="Enterprise data center hallway with server racks and blue lighting"
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary-navy/70 via-primary-navy/80 to-primary-navy" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div className="flex flex-col gap-6">
          <div className="inline-flex w-fit items-center gap-2 text-xs font-semibold tracking-widest text-accent-teal">
            OUR SERVICES <ArrowRight size={14} />
          </div>
          <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl">
            Smart ICT Solutions.
            <br />
            <span className="bg-gradient-to-r from-accent-green to-primary-blue bg-clip-text text-transparent">
              Built for Performance.
            </span>
          </h1>
          <p className="max-w-lg text-base text-text-light-muted sm:text-lg">
            We design, implement, and support innovative ICT, telecom, and power solutions that drive efficiency,
            growth, and digital transformation for businesses across Africa.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Button to="/contact" variant="gradient">
              Talk to an Expert
            </Button>
            <Button to="/partners" variant="outline-light" showArrow={false}>
              Partner With Us <ArrowRight size={18} />
            </Button>
          </div>
        </div>

        <div className="relative h-72 sm:h-96">
          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-blue/10 blur-3xl" />
          <div className="absolute left-1/2 top-1/2 flex h-44 w-64 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-card-lg bg-white/95 shadow-card-lg">
            <Laptop className="h-16 w-16 text-primary-blue" strokeWidth={1.5} />
          </div>
          <div className="absolute right-6 top-2">
            <IconBadge icon={Cloud} color="teal" size="lg" className="shadow-card-lg" />
          </div>
          <div className="absolute left-4 bottom-6">
            <IconBadge icon={ServerCog} color="blue" size="lg" className="shadow-card-lg" />
          </div>
          <div className="absolute bottom-2 right-10">
            <IconBadge icon={Lock} color="green" size="md" className="shadow-card-lg" />
          </div>
        </div>
      </div>
    </section>
  );
}
