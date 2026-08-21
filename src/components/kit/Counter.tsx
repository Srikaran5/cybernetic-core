import { useEffect, useState } from "react";
import { useInView } from "./Reveal";

export function Counter({ to, suffix = "", duration = 1200 }: { to: number; suffix?: string | undefined; duration?: number | undefined }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || to === 0) {
      setValue(to);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {String(value).padStart(2, "0")}
      {suffix}
    </span>
  );
}
