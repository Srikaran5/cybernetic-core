import { Reveal } from "./Reveal";

type Props = {
  index: string;
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({ index, label, title, description, align = "left" }: Props) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <div
        className={
          align === "center"
            ? "flex items-center justify-center gap-3"
            : "flex items-center gap-3"
        }
      >
        <span className="hud-label text-primary">{index}</span>
        <span aria-hidden className="h-px w-10 bg-border" />
        <span className="hud-label">{label}</span>
      </div>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
