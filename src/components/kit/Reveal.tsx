import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

export type RevealFrom = "up" | "down" | "left" | "right";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  /** Entrance direction. */
  from?: RevealFrom;
  /** Add a subtle scale-up on entrance. */
  scale?: boolean;
  /** Add a blur-to-sharp transition. */
  blur?: boolean;
  /** Travel distance in px (default 26). */
  distance?: number;
  className?: string;
  as?: ElementType;
};

const offsets: Record<RevealFrom, (d: number) => { x: string; y: string }> = {
  up: (d) => ({ x: "0px", y: `${d}px` }),
  down: (d) => ({ x: "0px", y: `${-d}px` }),
  left: (d) => ({ x: `${-d}px`, y: "0px" }),
  right: (d) => ({ x: `${d}px`, y: "0px" }),
};

/** Scroll-triggered cinematic reveal with directional entrance + stagger delay. */
export function Reveal({
  children,
  delay = 0,
  from = "up",
  scale = false,
  blur = false,
  distance = 26,
  className,
  as: Tag = "div",
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const { x, y } = offsets[from](distance);
  const style = {
    "--reveal-delay": `${delay}ms`,
    "--rv-x": x,
    "--rv-y": y,
    "--rv-s": scale ? "0.965" : "1",
    "--rv-b": blur ? "8px" : "0px",
  } as CSSProperties;

  return (
    <Tag ref={ref} style={style} className={cn("reveal min-w-0", inView && "is-visible", className)}>
      {children}
    </Tag>
  );
}
