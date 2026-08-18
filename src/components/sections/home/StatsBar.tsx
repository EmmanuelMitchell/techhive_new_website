import StatItem from "../../ui/StatItem";
import { stats } from "../../../data/stats";
import useInView from "../../../hooks/useInView";
import useCountUpString from "../../../hooks/useCountUpString";

function AnimatedStatItem({
  icon,
  value,
  label,
  enabled,
}: {
  icon: (typeof stats)[number]["icon"];
  value: string;
  label: string;
  enabled: boolean;
}) {
  const animatedValue = useCountUpString(value, enabled);
  return (
    <div className="shrink-0">
      <StatItem icon={icon} value={animatedValue} label={label} theme="dark" />
    </div>
  );
}

interface StatsBarProps {
  className?: string;
}

export default function StatsBar({ className }: StatsBarProps) {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.35 }, true);

  return (
    <section ref={ref} className={`relative overflow-hidden bg-primary-navy-light ${className ?? ""}`}>
      <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-teal/50 to-transparent" />
      <div className="th-grid-pattern pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex gap-6 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:gap-x-6 sm:gap-y-8 sm:overflow-visible sm:pb-0 lg:grid-cols-5">
          {stats.map((stat) => (
            <AnimatedStatItem key={stat.label} icon={stat.icon} value={stat.value} label={stat.label} enabled={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
