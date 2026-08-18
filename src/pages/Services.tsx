import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useSearchParams } from "react-router";
import ServicesHero from "../components/sections/services/ServicesHero";
import StatsBar from "../components/sections/home/StatsBar";
import ICTServicesGrid from "../components/sections/services/ICTServicesGrid";
import TelcoServicesGrid from "../components/sections/services/TelcoServicesGrid";
import PowerServicesGrid from "../components/sections/services/PowerServicesGrid";
import TrustBadgeBar from "../components/sections/services/TrustBadgeBar";
import ClosingCta from "../components/sections/services/ClosingCta";
import { telcoTrustBadges, powerTrustBadges } from "../data/services";

const TABS = [
  { key: "ict", label: "ICT Solutions" },
  { key: "telecom", label: "Telecom Infrastructure" },
  { key: "power", label: "Power Solutions" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

function isTabKey(value: string | null): value is TabKey {
  return TABS.some((tab) => tab.key === value);
}

function ServicesTabBar({ active, onChange }: { active: TabKey; onChange: (key: TabKey) => void }) {
  const buttonRefs = useRef<Partial<Record<TabKey, HTMLButtonElement | null>>>({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const btn = buttonRefs.current[active];
    if (btn) setIndicator({ left: btn.offsetLeft, width: btn.offsetWidth });
  }, [active]);

  useEffect(() => {
    function syncIndicator() {
      const btn = buttonRefs.current[active];
      if (btn) setIndicator({ left: btn.offsetLeft, width: btn.offsetWidth });
    }
    window.addEventListener("resize", syncIndicator);
    return () => window.removeEventListener("resize", syncIndicator);
  }, [active]);

  return (
    <div className="relative flex w-full gap-1 overflow-x-auto rounded-full bg-surface-light-gray p-1.5 shadow-card sm:w-fit">
      <span
        className="th-gradient-animate absolute top-1.5 bottom-1.5 rounded-full bg-gradient-to-r from-primary-blue via-accent-teal to-accent-green shadow-glow-blue"
        style={{
          width: indicator.width,
          transform: `translateX(${indicator.left}px)`,
          transition: "transform var(--transition-base), width var(--transition-base)",
        }}
      />
      {TABS.map((tab) => (
        <button
          key={tab.key}
          ref={(el) => {
            buttonRefs.current[tab.key] = el;
          }}
          type="button"
          onClick={() => onChange(tab.key)}
          className={`relative z-10 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
            active === tab.key ? "text-white" : "text-text-dark hover:text-primary-blue"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get("tab");
  const active: TabKey = isTabKey(tabParam) ? tabParam : "ict";

  function handleTabChange(key: TabKey) {
    setSearchParams({ tab: key }, { replace: true });
  }

  return (
    <>
      <Helmet>
        <title>Services | Tech Hive Innovations</title>
        <meta
          name="description"
          content="Explore Tech Hive Innovations' ICT, telecom infrastructure, and power solutions services."
        />
      </Helmet>
      <ServicesHero />
      <StatsBar />

      <div className="bg-surface-white pt-14 lg:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServicesTabBar active={active} onChange={handleTabChange} />
        </div>
      </div>

      <div key={active} className="th-tab-panel">
        {active === "ict" && <ICTServicesGrid />}
        {active === "telecom" && (
          <>
            <TelcoServicesGrid />
            <TrustBadgeBar badges={telcoTrustBadges} />
          </>
        )}
        {active === "power" && (
          <>
            <PowerServicesGrid />
            <TrustBadgeBar badges={powerTrustBadges} />
          </>
        )}
      </div>

      <ClosingCta
        title="Ready to transform your business with the right solution?"
        subtitle="Let's build a smarter, more connected future together."
      />
    </>
  );
}
