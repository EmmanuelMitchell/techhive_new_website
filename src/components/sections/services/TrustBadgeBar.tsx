import type { TrustBadge } from "../../../data/services";

interface TrustBadgeBarProps {
  badges: TrustBadge[];
}

export default function TrustBadgeBar({ badges }: TrustBadgeBarProps) {
  return (
    <section className="relative overflow-hidden bg-primary-navy py-12">
      <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-green/50 to-transparent" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-4 sm:grid-cols-3 sm:px-6 lg:grid-cols-5 lg:px-8">
        {badges.map((badge) => (
          <div key={badge.title} className="group flex flex-col items-center gap-2 text-center sm:flex-row sm:text-left">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-blue via-accent-teal to-accent-green text-white shadow-glow-blue transition-transform duration-300 group-hover:scale-110">
              <badge.icon size={22} strokeWidth={2} />
            </span>
            <div>
              <p className="font-heading text-sm font-bold text-white">{badge.title}</p>
              {badge.description && <p className="text-xs text-text-light-muted">{badge.description}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
