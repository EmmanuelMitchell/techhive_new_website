import { useCallback, useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion";

const SHOW_THRESHOLD = 360;

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = useCallback(() => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  }, [prefersReducedMotion]);

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Scroll back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`th-scroll-top fixed bottom-[5.5rem] right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary-navy to-primary-navy-light text-white shadow-card-lg transition-all duration-200 hover:-translate-y-0.5 hover:from-primary-blue hover:to-accent-green hover:shadow-glow-blue sm:bottom-[5.75rem] sm:right-6 ${
        visible ? "is-visible" : ""
      }`}
    >
      <ArrowUp className="h-6 w-6" />
    </button>
  );
}
