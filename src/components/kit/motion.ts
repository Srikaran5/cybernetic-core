import { useEffect, useRef, useState } from "react";

/** True when the user asked for reduced motion (updates live). */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  return reduced;
}

/** True on small screens — used to lower animation cost. */
export function useIsSmallScreen(maxWidth = 768) {
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${maxWidth - 1}px)`);
    const apply = () => setSmall(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [maxWidth]);
  return small;
}

/**
 * Tracks whether an element is near/inside the viewport.
 * `active` = intersecting (render animations), `near` = within a generous
 * margin (keep mounted, animation loop may idle).
 */
export function useSectionVisibility<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [active, setActive] = useState(false);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setActive(true);
      setNear(true);
      return;
    }
    const inner = new IntersectionObserver(([e]) => setActive(Boolean(e?.isIntersecting)), {
      threshold: 0.08,
    });
    const outer = new IntersectionObserver(([e]) => setNear(Boolean(e?.isIntersecting)), {
      rootMargin: "45% 0px 45% 0px",
    });
    inner.observe(el);
    outer.observe(el);
    return () => {
      inner.disconnect();
      outer.disconnect();
    };
  }, []);

  return { ref, active, near };
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
