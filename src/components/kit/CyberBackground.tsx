import { useEffect, useRef, useState } from "react";

/**
 * Ambient background: cyber grid, cursor/touch-reactive glow and drifting particles.
 * Pure CSS/DOM — no canvas, no 3D engine. Pointer position is written to CSS
 * variables from a rAF loop (no React state) so touch dragging stays cheap.
 */
export function CyberBackground() {
  const glowRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 50, y: 20, o: 1 });
  const current = useRef({ x: 50, y: 20, o: 1 });
  const raf = useRef<number | null>(null);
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

    const tick = () => {
      const c = current.current;
      const t = target.current;
      c.x += (t.x - c.x) * 0.08;
      c.y += (t.y - c.y) * 0.08;
      c.o += (t.o - c.o) * 0.06;
      const el = glowRef.current;
      if (el) {
        el.style.setProperty("--lx", `${c.x.toFixed(2)}%`);
        el.style.setProperty("--ly", `${c.y.toFixed(2)}%`);
        el.style.opacity = c.o.toFixed(3);
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    const setFrom = (x: number, y: number) => {
      target.current.x = (x / window.innerWidth) * 100;
      target.current.y = (y / window.innerHeight) * 100;
    };
    const onMove = (e: PointerEvent) => {
      setFrom(e.clientX, e.clientY);
      if (e.pointerType !== "mouse") target.current.o = 1;
    };
    const onDown = (e: PointerEvent) => {
      setFrom(e.clientX, e.clientY);
      target.current.o = 1;
    };
    // touch/pen release: fade the glow out smoothly instead of stopping abruptly
    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") target.current.o = 0.35;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div className="absolute inset-0 cyber-grid opacity-70" />
      <div
        ref={glowRef}
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            "radial-gradient(680px circle at var(--lx, 50%) var(--ly, 20%), color-mix(in oklab, var(--cyan) 12%, transparent), transparent 70%)",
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
