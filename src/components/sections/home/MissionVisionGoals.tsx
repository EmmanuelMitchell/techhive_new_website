import { Check } from "lucide-react";
import Card from "../../ui/Card";
import IconBadge from "../../ui/IconBadge";
import SectionHeading from "../../ui/SectionHeading";
import Reveal from "../../ui/Reveal";
import { missionVisionGoals, buildingTomorrowBanner } from "../../../data/missionVisionGoals";

export default function MissionVisionGoals() {
  const LeftIcon = buildingTomorrowBanner.leftIcon;
  const RightIcon = buildingTomorrowBanner.rightIcon;

  return (
    <section className="relative overflow-hidden bg-surface-light-gray py-20 lg:py-28">
      <div className="th-dot-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="What Drives Us Forward"
            heading={
              <>
                Our Mission, <span className="text-primary-blue">Vision</span> and{" "}
                <span className="text-accent-green">Goals</span>
              </>
            }
            subtitle="Guided by purpose. Driven by innovation. Focused on impact."
            className="mb-14"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {missionVisionGoals.map((card, i) => (
            <Reveal key={card.title} delay={i * 120}>
              <Card className="flex h-full flex-col gap-5 p-8" glow>
                <IconBadge icon={card.icon} color="gradient" size="lg" />
                <h3 className="font-heading text-xl font-bold text-text-dark">{card.title}</h3>
                <ul className="flex flex-col gap-3">
                  {card.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm leading-relaxed text-text-muted">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-green" />
                      {point}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={missionVisionGoals.length * 120}
          className="relative mt-10 flex flex-col items-center gap-6 overflow-hidden rounded-card bg-primary-navy px-8 py-8 text-center sm:flex-row sm:justify-between sm:text-left"
        >
          <div className="th-blob th-blob-pulse -right-10 -top-10 h-40 w-40 bg-accent-green/25" />
          <div className="th-blob th-blob-pulse th-blob-delay -left-10 -bottom-10 h-40 w-40 bg-primary-blue/25" />
          <IconBadge icon={LeftIcon} color="gradient" size="md" className="relative" />
          <div className="relative flex-1">
            <h4 className="font-heading text-lg font-bold text-white sm:text-xl">
              {buildingTomorrowBanner.title}
            </h4>
            <p className="mt-1 text-sm text-text-light-muted">{buildingTomorrowBanner.description}</p>
          </div>
          <IconBadge icon={RightIcon} color="gradient" size="md" className="relative" />
        </Reveal>
      </div>
    </section>
  );
}
