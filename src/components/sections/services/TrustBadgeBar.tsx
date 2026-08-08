import type { TrustBadge } from "../../../data/services";

interface TrustBadgeBarProps {
  badges: TrustBadge[];
}

export default function TrustBadgeBar({ badges }: TrustBadgeBarProps) {
  return (
    <section className="bg-primary-navy py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-4 sm:grid-cols-3 sm:px-6 lg:grid-cols-5 lg:px-8">
        {badges.map((badge) => (
          <div key={badge.title} className="flex flex-col items-center gap-2 text-center sm:flex-row sm:text-left">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-accent-green">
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
