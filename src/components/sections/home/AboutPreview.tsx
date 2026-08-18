import Badge from "../../ui/Badge";
import IconBadge from "../../ui/IconBadge";
import SectionHeading from "../../ui/SectionHeading";
import Reveal from "../../ui/Reveal";
import officeImage from "../../../assets/images/about-office-building.jpg";
import teamImage from "../../../assets/images/about-team-laptop.jpg";
import tabletImage from "../../../assets/images/about-person-tablet.jpg";
import { aboutPreview, aboutFloatingBadges } from "../../../data/aboutContent";

export default function AboutPreview() {
  const { eyebrow, heading, tag, subheading, paragraphs, missionCallout } = aboutPreview;
  const MissionIcon = missionCallout.icon;

  return (
    <section className="relative overflow-hidden bg-surface-white py-20 lg:py-28">
      <div className="th-blob th-blob-pulse -left-32 top-1/3 h-96 w-96 bg-primary-blue/10" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} heading={heading} className="mb-14" />

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal className="flex flex-col gap-6">
            <Badge variant="green">{tag}</Badge>
            <h3 className="font-heading text-2xl font-bold text-text-dark sm:text-3xl">{subheading}</h3>
            {paragraphs.map((p) => (
              <p key={p} className="text-base leading-relaxed text-text-muted">
                {p}
              </p>
            ))}
            <div className="th-gradient-border mt-2 flex gap-4 rounded-card border border-surface-border bg-surface-light-gray p-6">
              <IconBadge icon={MissionIcon} color="gradient" size="lg" className="shrink-0" />
              <div>
                <p className="text-xs font-bold tracking-wide text-primary-blue">{missionCallout.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-text-muted">{missionCallout.text}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150} className="relative h-[420px] sm:h-[480px]">
            <div className="absolute right-0 top-0 h-4/5 w-4/5 rounded-card-lg bg-gradient-to-br from-primary-blue/40 via-accent-teal/30 to-accent-green/40 opacity-0 blur-2xl transition-opacity duration-500 hover:opacity-60" />
            <img
              src={officeImage}
              alt="Tech Hive Innovations modern glass office building"
              className="absolute right-0 top-0 h-4/5 w-4/5 rounded-card-lg object-cover shadow-card-lg transition-transform duration-500 hover:scale-[1.02]"
            />
            <img
              src={teamImage}
              alt="Colleagues collaborating around a laptop"
              className="absolute bottom-0 left-0 h-48 w-56 rounded-card border-4 border-white object-cover shadow-card-lg sm:h-56 sm:w-64"
            />
            <img
              src={tabletImage}
              alt="Professional using a tablet"
              className="absolute left-6 top-6 h-24 w-24 rounded-2xl border-4 border-white object-cover shadow-card-lg sm:h-28 sm:w-28"
            />

            <div className="absolute right-2 top-6 hidden flex-col gap-3 sm:flex">
              {aboutFloatingBadges.map((badge, i) => (
                <div
                  key={badge.label}
                  className={`th-glass flex items-center gap-2 rounded-2xl px-3 py-2 ${i === 1 ? "ml-6" : ""}`}
                >
                  <IconBadge icon={badge.icon} size="sm" color={i === 0 ? "blue" : i === 1 ? "green" : "orange"} />
                  <span className="whitespace-nowrap text-xs font-semibold text-text-dark">{badge.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
