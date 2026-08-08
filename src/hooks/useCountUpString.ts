import { useEffect, useMemo, useState } from "react";
import usePrefersReducedMotion from "./usePrefersReducedMotion";

function parseNumberLike(value: string) {
  const match = value.match(/[\d.]+/);
  if (!match || match.index == null) {
    return { prefix: "", suffix: value, target: 0, decimals: 0 };
  }

  const raw = match[0];
  const prefix = value.slice(0, match.index);
  const suffix = value.slice(match.index + raw.length);
  const decimals = raw.includes(".") ? raw.split(".")[1]?.length ?? 0 : 0;

  return { prefix, suffix, target: Number.parseFloat(raw), decimals };
}

export default function useCountUpString(targetValue: string, enabled: boolean, durationMs = 900) {
  const reducedMotion = usePrefersReducedMotion();
  const parsed = useMemo(() => parseNumberLike(targetValue), [targetValue]);
  const [display, setDisplay] = useState(() => `${parsed.prefix}0${parsed.suffix}`);

  useEffect(() => {
    if (!enabled) return;
    if (reducedMotion) {
      setDisplay(targetValue);
      return;
    }

    const start = performance.now();
    const from = 0;
    const to = Number.isFinite(parsed.target) ? parsed.target : 0;

    let raf = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / durationMs);
      const next = from + (to - from) * progress;
      const formatted = parsed.decimals > 0 ? next.toFixed(parsed.decimals) : Math.round(next).toString();

      setDisplay(`${parsed.prefix}${formatted}${parsed.suffix}`);

      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [durationMs, enabled, parsed.decimals, parsed.prefix, parsed.suffix, parsed.target, reducedMotion, targetValue]);

  return display;
}
