import { ArrowRight, Handshake, Building2, Globe } from "lucide-react";
import Button from "../../ui/Button";
import IconBadge from "../../ui/IconBadge";
import heroImage from "../../../assets/images/hero-city-skyline.jpg";

export default function PartnersHero() {
  return (
    <section className="relative overflow-hidden bg-primary-navy pb-16 pt-[calc(var(--header-height)+2rem)] lg:pb-24 lg:pt-[calc(var(--header-height)+3rem)]">
      <img
        src={heroImage}
        alt="Freetown city skyline at night with a telecom tower and glowing digital network overlay"
        className="absolute inset-0 h-full w-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-navy via-primary-navy/75 to-primary-navy/25" />
      <div className="absolute inset-0 bg-gradient-to-b from-primary-navy/35 via-transparent to-primary-navy" />
      <div className="th-grid-pattern pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="th-blob th-blob-pulse -right-16 top-0 h-72 w-72 bg-accent-orange/20" />
      <div className="th-blob th-blob-pulse th-blob-delay -left-16 bottom-0 h-72 w-72 bg-primary-blue/25" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div className="flex flex-col gap-6">
          <span className="th-glass-navy inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-widest text-accent-teal">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-green" />
            PARTNERS
          </span>
          <h1 className="th-enter font-heading text-4xl font-bold leading-tight text-white sm:text-5xl">
            Building Africa&apos;s Future,
            <br />
            <span className="bg-gradient-to-r from-accent-green to-primary-blue bg-clip-text text-transparent">
              Together.
            </span>
          </h1>
          <p className="max-w-lg text-base text-text-light-muted sm:text-lg">
            We collaborate with technology, telecom, and energy leaders across the region to deliver stronger,
            more reliable solutions for our clients. Here are some of the organizations we work alongside.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Button to="/contact" variant="gradient">
              Become a Partner
            </Button>
            <Button to="/services" variant="outline-light" showArrow={false}>
              Explore Our Services <ArrowRight size={18} />
            </Button>
          </div>
        </div>

        <div className="relative h-72 sm:h-96">
          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-primary-blue/25 via-accent-teal/15 to-accent-orange/15 blur-3xl" />
          <div className="th-glass-navy absolute left-1/2 top-1/2 flex h-44 w-64 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-card-lg shadow-card-lg">
            <Handshake className="h-16 w-16 text-accent-teal" strokeWidth={1.5} />
          </div>
          <div className="th-float absolute right-6 top-2">
            <IconBadge icon={Globe} color="teal" size="lg" className="shadow-glow-teal" />
          </div>
          <div className="th-float absolute left-4 bottom-6" style={{ ["--float-delay" as never]: "300ms" }}>
            <IconBadge icon={Building2} color="blue" size="lg" className="shadow-glow-blue" />
          </div>
          <div className="th-float absolute bottom-2 right-10" style={{ ["--float-delay" as never]: "600ms" }}>
            <IconBadge icon={Handshake} color="green" size="md" className="shadow-glow-green" />
          </div>
        </div>
      </div>
    </section>
  );
}
