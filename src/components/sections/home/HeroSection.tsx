import { useEffect, useMemo, useState } from "react";
import { ArrowRight, RadioTower } from "lucide-react";
import Button from "../../ui/Button";
import IconBadge from "../../ui/IconBadge";
import heroImage from "../../../assets/images/hero-city-skyline.jpg";
import telecomTowerImage from "../../../assets/images/service-telecom-tower.jpg";
import datacenterImage from "../../../assets/images/service-datacenter.jpg";
import controlRoomImage from "../../../assets/images/control-room-monitoring.jpg";
import { heroFloatingBadges } from "../../../data/services";
import usePrefersReducedMotion from "../../../hooks/usePrefersReducedMotion";

const badgePositions = [
  "top-[6%] left-[6%]",
  "top-[2%] right-[16%]",
  "top-[34%] right-[2%]",
  "bottom-[26%] right-[8%]",
  "bottom-[4%] left-[38%]",
  "top-[42%] left-[2%]",
];

interface HeroSectionProps {
  className?: string;
}

export default function HeroSection({ className }: HeroSectionProps) {
  const slides = useMemo(
    () => [
      {
        src: heroImage,
        alt: "Freetown city skyline at night with a telecom tower and glowing digital network overlay",
      },
      { src: telecomTowerImage, alt: "Telecom tower infrastructure with modern network overlay visuals" },
      { src: datacenterImage, alt: "Enterprise data center hallway with server racks and blue lighting" },
      { src: controlRoomImage, alt: "Network operations control room with monitoring dashboards" },
    ],
    [],
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % slides.length);
    }, 5600);
    return () => window.clearInterval(id);
  }, [slides.length, prefersReducedMotion]);

  return (
    <section className={`relative flex overflow-hidden bg-primary-navy pt-[calc(var(--header-height)+1.5rem)] ${className ?? ""}`}>
      {slides.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          className={`th-carousel-image absolute inset-0 h-full w-full object-cover ${
            i === activeIndex ? "opacity-70" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-navy via-primary-navy/75 to-primary-navy/25" />
      <div className="absolute inset-0 bg-gradient-to-b from-primary-navy/35 via-transparent to-primary-navy" />
      <div className="th-grid-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="th-blob th-blob-pulse -left-20 top-1/4 h-80 w-80 bg-primary-blue/30" />
      <div className="th-blob th-blob-pulse th-blob-delay right-0 top-0 h-96 w-96 bg-accent-teal/15" />
      <div className="th-blob th-blob-pulse bottom-0 left-1/3 h-72 w-72 bg-accent-green/15" />
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-start px-4 pb-16 pt-8 sm:px-6 sm:pt-10 lg:justify-center lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-6 sm:gap-6">
            <div className="th-glass-navy inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-widest text-accent-teal">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-green" />
              TECH HIVE INNOVATIONS <ArrowRight size={14} />
            </div>
            <h1 className="th-enter font-heading text-3xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl" style={{ ["--enter-delay" as never]: "var(--stagger-1)" }}>
              Empowering Africa&apos;s
              <br />
              <span className="bg-gradient-to-r from-accent-green to-primary-blue bg-clip-text text-transparent">
                Digital Future
              </span>
            </h1>
            <p className="th-enter th-clamp-3 max-w-lg text-sm text-text-light-muted sm:text-lg" style={{ ["--enter-delay" as never]: "var(--stagger-2)" }}>
              We deliver innovative ICT solutions that connect people, power businesses, and drive digital transformation across Sierra Leone and beyond.
            </p>
            <div className="th-enter flex flex-wrap items-center gap-4" style={{ ["--enter-delay" as never]: "var(--stagger-3)" }}>
              <Button to="/services" variant="gradient" className="!px-5 !py-2.5">
                Explore Services
              </Button>
              <Button to="/partners" variant="outline-light" showArrow={false} className="!px-5 !py-2.5">
                Partner With Us <ArrowRight size={18} />
              </Button>
            </div>
            <Button
              to="/services"
              variant="dark"
              showArrow={false}
              className="hidden w-fit !bg-transparent !px-0 !py-0 text-sm font-medium text-accent-green hover:!-translate-y-0 hover:underline sm:inline-flex"
            >
              View Our Projects <ArrowRight size={16} />
            </Button>
          </div>

          <div className="relative hidden h-[420px] lg:block">
            <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-primary-blue/30 via-accent-teal/20 to-accent-green/20 blur-3xl" />
            <div className="absolute left-1/2 top-1/2 flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent-teal/40">
              <div className="th-ring-pulse flex h-24 w-24 items-center justify-center rounded-full border border-accent-teal/60 bg-gradient-to-br from-primary-navy-light to-primary-navy">
                <RadioTower className="h-10 w-10 text-accent-teal" />
              </div>
            </div>
            {heroFloatingBadges.map((badge, i) => (
              <div
                key={badge.label}
                className={`th-float th-glass-navy absolute flex items-center gap-2 rounded-2xl px-3 py-2 shadow-card-lg ${badgePositions[i]}`}
                style={{ ["--float-delay" as never]: `${i * 220}ms` }}
              >
                <IconBadge icon={badge.icon} size="sm" color="white" />
                <span className="whitespace-nowrap text-xs font-semibold text-white">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      <div className="absolute bottom-2 left-0 right-0 flex items-center justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setActiveIndex(i)}
            className={`h-2 rounded-full ${
              i === activeIndex ? "w-6 bg-accent-green" : "w-2 bg-white/30 hover:bg-white/50"
            }`}
            style={{ transition: `all var(--transition-base)` }}
          />
        ))}
      </div>
    </section>
  );
}
