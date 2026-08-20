import { useEffect, useState } from "react";

/**
 * Ambient background: cyber grid, cursor-reactive glow and drifting particles.
 * Pure CSS/DOM — no canvas, no 3D engine.
 */
export function CyberBackground() {
  const [light, setLight] = useState({ x: 50, y: 20 });
  const [particles, setParticles] = useState<{ left: number; delay: number; dur: number; size: number }[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const count = window.innerWidth < 768 ? 10 : 24;
    setParticles(
      Array.from({ length: count }, (_, i) => ({
        left: (i * 97) % 100,
        delay: (i * 1.37) % 12,
        dur: 12 + ((i * 3.1) % 10),
        size: i % 3 === 0 ? 3 : 2,
      })),
    );
    const onMove = (e: MouseEvent) => {
      setLight({ x: (e.clientX / window.innerWidth) * 100, y: (e.clientY / window.innerHeight) * 100 });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div className="absolute inset-0 cyber-grid opacity-70" />
      <div
        className="absolute inset-0 transition-[background] duration-700"
        style={{
          background: `radial-gradient(680px circle at ${light.x}% ${light.y}%, color-mix(in oklab, var(--cyan) 12%, transparent), transparent 70%)`,
        }}
      />
      <div className="absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-[380px] w-[520px] rounded-full bg-accent/8 blur-[130px]" />
      <div className="absolute inset-0">
        {particles.map((p, i) => (
          <span
            key={i}
            className="absolute bottom-0 rounded-full bg-primary/50"
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              animation: `drift ${p.dur}s linear ${p.delay}s infinite`,
            }}
          />
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
