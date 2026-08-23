import { Reveal, type RevealFrom } from "./Reveal";

type Props = {
  index: string;
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  /** Entrance direction for the heading block. */
  from?: RevealFrom;
  blur?: boolean;
};

/** HUD-style section heading with staggered child reveals. */
export function SectionHeading({
  index,
  label,
  title,
  description,
  align = "left",
  from = "up",
  blur = false,
}: Props) {
  const wrap = align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl";
  const row = align === "center" ? "flex items-center justify-center gap-3" : "flex items-center gap-3";

  return (
    <div className={wrap}>
      <Reveal from={from} blur={blur} distance={20}>
        <div className={row}>
          <span className="hud-label text-primary">{index}</span>
          <span aria-hidden className="h-px w-10 bg-border" />
          <span className="hud-label">{label}</span>
        </div>
      </Reveal>

      <Reveal from={from} blur={blur} delay={110} distance={24}>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
      </Reveal>

      {description ? (
        <Reveal from={from} blur={blur} delay={230} distance={24}>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{description}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
