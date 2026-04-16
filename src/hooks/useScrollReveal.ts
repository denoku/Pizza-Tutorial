import { useEffect, useRef, useState } from "react";

/**
 * Returns a ref and a boolean `isVisible` that becomes true once
 * the element enters the viewport (and stays true — no re-hiding).
 *
 * @param threshold  0–1, fraction of element that must be visible (default 0.15)
 */
export function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el); // fire once
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}
