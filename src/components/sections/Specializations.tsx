import { Brain, Cpu, Database, ShieldCheck, Terminal, Workflow } from "lucide-react";
import { GlassCard } from "@/components/kit/GlassCard";
import { DomainSphereObject } from "@/components/kit/Objects3D";
import { Reveal } from "@/components/kit/Reveal";
import { Scene3D } from "@/components/kit/Scene3D";
import { SectionHeading } from "@/components/kit/SectionHeading";
import { specializations } from "@/data/portfolio";

const icons = {
  database: Database,
  terminal: Terminal,
  shield: ShieldCheck,
  cpu: Cpu,
  brain: Brain,
  workflow: Workflow,
};

export function Specializations() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <SectionHeading
        index="08"
        label="SPECIALIZATIONS"
        title="Where I go deep"
        description="Six disciplines that define how I approach building and securing systems."
        align="center"
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.7fr_1.9fr] lg:items-start">
        <Reveal dir="left" className="lg:sticky lg:top-28">
          <Scene3D spin={2} caption="Domain sphere — drag to rotate">
            <DomainSphereObject />
          </Scene3D>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {specializations.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal key={s.title} delay={i * 70} dir={i % 2 === 0 ? "left" : "right"}>
                <GlassCard tilt className="group h-full p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-primary/40 bg-primary/10">
                      <Icon className="h-4.5 w-4.5 text-primary" aria-hidden />
                    </span>
                    <h3 className="min-w-0 truncate text-base font-semibold">{s.title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                  <div className="mt-4 h-px w-full bg-gradient-to-r from-primary/60 via-border to-transparent" />
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {s.tools.map((t) => (
                      <li
                        key={t}
                        className="rounded border border-border px-2 py-0.5 font-mono text-[10px] text-muted-foreground transition-colors group-hover:border-primary/40 group-hover:text-primary"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
