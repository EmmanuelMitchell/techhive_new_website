import { Mail, MessageSquare, RadioTower, Cloud, Globe2 } from "lucide-react";
import Breadcrumb from "../../ui/Breadcrumb";
import IconBadge from "../../ui/IconBadge";
import { contactHeroBadges } from "../../../data/contactInfo";
import handGlowImage from "../../../assets/images/contact-hand-glow.jpg";

const floatingIcons = [
  { icon: MessageSquare, position: "top-4 left-1/4" },
  { icon: Mail, position: "top-0 right-4" },
  { icon: RadioTower, position: "bottom-16 right-0" },
  { icon: Cloud, position: "bottom-0 left-6" },
];

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-primary-navy pb-16 pt-[calc(var(--header-height)+2rem)] lg:pb-24 lg:pt-[calc(var(--header-height)+3rem)]">
      <img
        src={handGlowImage}
        alt="Hand holding a glowing sphere representing cloud technology"
        className="absolute inset-0 h-full w-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-navy via-primary-navy/75 to-primary-navy/25" />
      <div className="absolute inset-0 bg-gradient-to-b from-primary-navy/35 via-transparent to-primary-navy" />
      <div className="th-grid-pattern pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="th-blob th-blob-pulse -right-16 top-0 h-72 w-72 bg-accent-teal/20" />
      <div className="th-blob th-blob-pulse th-blob-delay -left-16 bottom-0 h-72 w-72 bg-primary-blue/25" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: "Contact Us" }]} light />

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-6">
            <span className="th-glass-navy inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-widest text-accent-teal">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-green" />
              &rarr; LET&apos;S TALK
            </span>
            <h1 className="th-enter font-heading text-4xl font-bold leading-tight text-white sm:text-5xl">
              We&apos;re Here to
              <br />
              <span className="bg-gradient-to-r from-accent-green to-primary-blue bg-clip-text text-transparent">
                Build the Future
              </span>{" "}
              With You
            </h1>
            <p className="max-w-lg text-base text-text-light-muted sm:text-lg">
              Have a project in mind or need expert advice? Reach out to us. Our team is ready to help you turn
              ideas into innovative solutions.
            </p>
            <div className="flex flex-wrap gap-6">
              {contactHeroBadges.map((badge) => (
                <div key={badge.title} className="flex items-center gap-2">
                  <IconBadge icon={badge.icon} color="blue" size="sm" />
                  <div>
                    <p className="text-sm font-bold text-white">{badge.title}</p>
                    <p className="text-xs text-text-light-muted">{badge.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-72 sm:h-96">
            <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-teal/30" />
            <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-teal/40" />
            <div className="th-ring-pulse absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-primary-blue/20 to-accent-teal/10">
              <Globe2 className="h-12 w-12 text-accent-teal" strokeWidth={1.5} />
            </div>
            {floatingIcons.map(({ icon, position }, i) => (
              <div key={i} className={`th-float th-glass-navy absolute rounded-2xl p-1.5 ${position}`} style={{ ["--float-delay" as never]: `${i * 200}ms` }}>
                <IconBadge icon={icon} size="sm" color="white" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
