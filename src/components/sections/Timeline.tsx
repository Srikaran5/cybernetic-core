import { GlassCard } from "@/components/kit/GlassCard";
import { KnowledgeObject } from "@/components/kit/Objects3D";
import { Reveal } from "@/components/kit/Reveal";
import { Scene3D } from "@/components/kit/Scene3D";
import { SectionHeading } from "@/components/kit/SectionHeading";
import { education, journey, type TimelineEntry } from "@/data/portfolio";

function TimelineItem({ entry, index }: { entry: TimelineEntry; index: number }) {
  return (
    <Reveal from="right" blur delay={index * 90} className="relative pl-10">
      <span
        aria-hidden
        className="absolute left-[13px] top-6 h-3 w-3 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_14px_var(--cyan)]"
      />
      <GlassCard tilt className="p-5">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold">{entry.title}</h3>
            <p className="truncate font-mono text-[11px] tracking-[0.14em] text-primary">
              {entry.org}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="hud-label">{entry.period}</p>
            <p className="font-mono text-[10px] text-muted-foreground">{entry.location}</p>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{entry.description}</p>
        <ul className="mt-3 space-y-1.5">
          {entry.bullets.map((b) => (
            <li key={b} className="flex gap-2 text-xs text-muted-foreground">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
              {b}
            </li>
          ))}
        </ul>
      </GlassCard>
    </Reveal>
  );
}

function Track({ entries }: { entries: TimelineEntry[] }) {
  return (
    <div className="relative mt-10">
      <span
        aria-hidden
        className="absolute left-[13px] top-0 h-full w-px bg-gradient-to-b from-primary/70 via-primary/25 to-transparent"
      />
      <div className="space-y-6">
        {entries.map((e, i) => (
          <TimelineItem key={`${e.title}-${i}`} entry={e} index={i} />
        ))}
      </div>
    </div>
  );
}

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.55fr_1fr_1fr] lg:items-start">
        <Reveal from="right" className="lg:sticky lg:top-28">
          <Scene3D className="max-w-sm" spin={3} caption="Knowledge network — drag to rotate">
            <KnowledgeObject />
          </Scene3D>
        </Reveal>
        <div>
          <SectionHeading
            index="05"
            label="EDUCATION TIMELINE"
            title="Academic track"
            description="Replace these placeholders with your real academic history."
          />
          <Track entries={education} />
        </div>
        <div>
          <SectionHeading
            index="06"
            label="EXPERIENCE / JOURNEY"
            title="Professional track"
            description="Internships, freelance work and learning milestones."
          />
          <Track entries={journey} />
        </div>
      </div>
    </section>
  );
}
