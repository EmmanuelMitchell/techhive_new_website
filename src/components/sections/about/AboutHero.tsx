import { ArrowRight, Users2, Target, Award } from "lucide-react";
import IconBadge from "../../ui/IconBadge";
import Breadcrumb from "../../ui/Breadcrumb";
import officeImage from "../../../assets/images/about-office-building.jpg";

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-primary-navy pb-16 pt-[calc(var(--header-height)+2rem)] lg:pb-24 lg:pt-[calc(var(--header-height)+3rem)]">
      <img
        src={officeImage}
        alt="Tech Hive Innovations modern glass office building"
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary-navy/70 via-primary-navy/80 to-primary-navy" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: "About Us" }]} light />

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-6">
            <p className="text-xs font-semibold tracking-widest text-accent-teal">ABOUT US</p>
            <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl">
              Driving Innovation.
              <br />
              <span className="bg-gradient-to-r from-accent-green to-primary-blue bg-clip-text text-transparent">
                Building a Smarter Future.
              </span>
            </h1>
            <p className="max-w-lg text-base text-text-light-muted sm:text-lg">
              Tech Hive Innovations is a technology-driven company delivering innovative ICT, telecommunications,
              and sustainable power solutions across Sierra Leone.
            </p>
          </div>

          <div className="relative hidden h-72 sm:h-96 lg:block">
            <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-teal/30" />
            <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary-blue/10">
              <ArrowRight className="h-10 w-10 rotate-[-45deg] text-accent-teal" strokeWidth={1.5} />
            </div>
            <div className="absolute right-6 top-2">
              <IconBadge icon={Users2} color="teal" size="lg" className="shadow-card-lg" />
            </div>
            <div className="absolute left-4 bottom-6">
              <IconBadge icon={Target} color="blue" size="lg" className="shadow-card-lg" />
            </div>
            <div className="absolute bottom-2 right-10">
              <IconBadge icon={Award} color="green" size="md" className="shadow-card-lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
