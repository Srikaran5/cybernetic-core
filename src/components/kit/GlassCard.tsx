import { useRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  tilt?: boolean;
  glow?: boolean;
  strong?: boolean;
};

/** Frosted panel with optional pointer-driven 3D tilt (mouse + touch). */
export function GlassCard({
  children,
  tilt = false,
  glow = true,
  strong = false,
  className,
  ...rest
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef<number | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (raf.current) cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const px = (clientX - rect.left) / rect.width - 0.5;
      const py = (clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty("--mx", `${(((clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(((clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
      // touch gets the sheen plus a whisper of parallax even when tilt is off
      if (!tilt) {
        if (touch) {
          el.style.transform = `translate3d(${(px * 4).toFixed(2)}px, ${(py * 4).toFixed(2)}px, 0)`;
        }
        return;
      }
      // deliberately shallow rotations — depth without distortion
      el.style.transform = `perspective(1000px) rotateX(${(-py * 3).toFixed(2)}deg) rotateY(${(px * 3).toFixed(2)}deg) translateZ(0)`;
    });
  };

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--mx", `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
    if (!tilt) return;
    // deliberately shallow rotations — depth without distortion
    el.style.transform = `perspective(1000px) rotateX(${(-py * 3).toFixed(2)}deg) rotateY(${(px * 3).toFixed(2)}deg) translateZ(0)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "";
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(
        "glass-depth relative min-w-0 touch-pan-y overflow-hidden rounded-xl",
        strong ? "glass-strong" : "glass",
        tilt && "tilt-card",
        glow && "transition-shadow duration-500 hover:glow-ring",
        className,
      )}
      {...rest}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
      />
      <span aria-hidden className="glass-sheen pointer-events-none absolute inset-0" />
      {children}
    </div>
  );
}

/** Touch has no :hover, so reveal the sheen via a CSS variable instead. */
function el_showSheen(el: HTMLDivElement | null) {
  if (el) el.style.setProperty("--sheen", "1");
}
