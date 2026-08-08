import { useEffect, useRef, useState } from "react";

export default function useInView<T extends Element>(options?: IntersectionObserverInit, triggerOnce = true) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          setInView(true);
          if (triggerOnce) observer.disconnect();
          return;
        }

        if (!triggerOnce) setInView(false);
      },
      { threshold: 0.2, ...options },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [options, triggerOnce]);

  return { ref, inView };
}
