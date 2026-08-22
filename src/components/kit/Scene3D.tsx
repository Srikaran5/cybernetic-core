import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { lerp, useIsSmallScreen, usePrefersReducedMotion, useSectionVisibility } from "./motion";

type Scene3DProps = {
  children: ReactNode;
  /** HUD label rendered above the object. */
  label?: string;
  /** HUD caption rendered below the object. */
  caption?: string;
  /** Autonomous rotation speed in deg/sec. */
  spin?: number;
  /** 0 = still, 1 = default float/parallax amplitude. */
  intensity?: number;
  className?: string;
};

/**
 * Shared interactive 3D stage.
 *
 * - CSS 3D only (no WebGL, no libraries)
 * - slow autonomous rotation + float + orbital drift
 * - cursor parallax, drag/touch rotation with inertia, smooth return to idle
 * - rAF loop is only alive while the section is near the viewport
 * - fully disabled under prefers-reduced-motion
 */
export function Scene3D({
  children,
  label,
  caption,
  spin = 5,
  intensity = 1,
  className,
}: Scene3DProps) {
  const { ref: wrapRef, active, near } = useSectionVisibility<HTMLDivElement>();
  const objRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const small = useIsSmallScreen();

  const state = useRef({
    rx: 0,
    ry: 0,
    vx: 0,
    vy: 0,
    px: 0,
    py: 0,
    tpx: 0,
    tpy: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    lastT: 0,
    idle: 0,
  });

  // ---- pointer parallax (desktop, subtle) ----
  useEffect(() => {
    if (reduced || small || !near) return;
    const onMove = (e: PointerEvent) => {
      const s = state.current;
      s.tpx = (e.clientX / window.innerWidth - 0.5) * 2;
      s.tpy = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, small, near]);

  // ---- drag / touch rotation ----
  useEffect(() => {
    const el = objRef.current;
    if (!el || reduced) return;

    const down = (e: PointerEvent) => {
      const s = state.current;
      s.dragging = true;
      s.lastX = e.clientX;
      s.lastY = e.clientY;
      s.vx = 0;
      s.vy = 0;
      s.idle = 0;
      el.setPointerCapture?.(e.pointerId);
      el.dataset['grabbing'] = "true";
    };
    const move = (e: PointerEvent) => {
      const s = state.current;
      if (!s.dragging) return;
      const dx = e.clientX - s.lastX;
      const dy = e.clientY - s.lastY;
      s.lastX = e.clientX;
      s.lastY = e.clientY;
      s.ry += dx * 0.35;
      s.rx = Math.max(-32, Math.min(32, s.rx - dy * 0.22));
      s.vx = dx * 0.35;
      s.vy = -dy * 0.22;
    };
    const up = (e: PointerEvent) => {
      const s = state.current;
      s.dragging = false;
      el.releasePointerCapture?.(e.pointerId);
      delete el.dataset['grabbing'];
    };

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, [reduced]);

  // ---- animation loop ----
  useEffect(() => {
    if (reduced || !near) return;
    const el = objRef.current;
    if (!el) return;
    let raf = 0;
    let prev = performance.now();
    const amp = intensity * (small ? 0.55 : 1);

    const frame = (t: number) => {
      const dt = Math.min(48, t - prev) / 1000;
      prev = t;
      const s = state.current;

      if (!s.dragging) {
        // inertia decay, then autonomous rotation
        s.vx *= 0.94;
        s.vy *= 0.94;
        s.ry += s.vx + spin * dt;
        s.rx = lerp(s.rx + s.vy, Math.sin(t / 5200) * 6 * amp, 0.012);
      }

      s.px = lerp(s.px, s.tpx, 0.05);
      s.py = lerp(s.py, s.tpy, 0.05);

      const floatY = Math.sin(t / 2600) * 10 * amp;
      const orbitX = Math.cos(t / 4100) * 6 * amp;

      el.style.transform =
        `translate3d(${(orbitX + s.px * 10 * amp).toFixed(2)}px,` +
        `${(floatY + s.py * 7 * amp).toFixed(2)}px,0) ` +
        `rotateX(${(s.rx + -s.py * 4 * amp).toFixed(2)}deg) ` +
        `rotateY(${(s.ry + s.px * 6 * amp).toFixed(2)}deg)`;

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [reduced, near, small, spin, intensity]);

  return (
    <div
      ref={wrapRef}
      className={cn("scene-wrap relative mx-auto w-full max-w-md min-w-0", active && "is-active", className)}
    >
      {label ? (
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="hud-label text-primary">{label}</span>
          <span className="hud-label hidden sm:inline">DRAG TO ROTATE</span>
        </div>
      ) : null}

      <div className="scene-stage relative aspect-square w-full">
        <span aria-hidden className="scene-glow" />
        <div
          ref={objRef}
          role="img"
          aria-label={caption ?? label ?? "Decorative 3D object"}
          className="scene-object absolute inset-0"
        >
          {children}
        </div>
      </div>

      {caption ? (
        <p className="mt-3 text-center font-mono text-[10px] tracking-[0.18em] text-muted-foreground/70 uppercase">
          {caption}
        </p>
      ) : null}
    </div>
  );
}
