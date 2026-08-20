import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Common = {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
};

type Props = Common &
  (
    | ({ as?: "button" } & React.ButtonHTMLAttributes<HTMLButtonElement>)
    | ({ as: "a" } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
  );

const styles = {
  primary:
    "bg-primary text-primary-foreground hover:shadow-[0_0_30px_-6px_var(--cyan)] border border-primary/40",
  outline:
    "glass text-foreground hover:border-primary/50 hover:text-primary",
  ghost: "text-muted-foreground hover:text-primary",
};

/** Button/link that subtly leans toward the cursor. */
export function MagneticButton({ children, variant = "primary", className, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) / 6;
    const y = (e.clientY - r.top - r.height / 2) / 6;
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 font-mono text-xs tracking-[0.16em] uppercase transition-all duration-300",
    styles[variant],
    className,
  );

  if (rest.as === "a") {
    const { as: _as, ...anchorProps } = rest as { as: "a" } & React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={classes}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const { as: _as, ...buttonProps } = rest as { as?: "button" } & React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={classes}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
