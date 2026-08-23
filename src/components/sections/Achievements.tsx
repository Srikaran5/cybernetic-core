import { Flag, Layers, Medal, Sparkles, Trophy, Users } from "lucide-react";
import { Counter } from "@/components/kit/Counter";
import { GlassCard } from "@/components/kit/GlassCard";
import { AchievementObject } from "@/components/kit/Objects3D";
import { Reveal } from "@/components/kit/Reveal";
import { Scene3D } from "@/components/kit/Scene3D";
import { SectionHeading } from "@/components/kit/SectionHeading";
import { achievements } from "@/data/portfolio";

const icons = {
  trophy: Trophy,
  flag: Flag,
  medal: Medal,
  layers: Layers,
  users: Users,
  sparkles: Sparkles,
};

export function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <SectionHeading
        index="07"
        label="ACHIEVEMENT MATRIX"
        title="Milestones & recognition"
        description="Highlighting key accomplishments, technical milestones, recognitions, and contributions throughout my journey."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.7fr_0.9fr] lg:items-start">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {achievements.map((a, i) => {
            const Icon = icons[a.icon];
            return (
              <Reveal from="up" distance={34} key={a.label} delay={i * 70}>
                <GlassCard tilt className="group relative h-full overflow-hidden p-6">
                  <span
                    aria-hidden
                    className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="flex items-start justify-between">
                    <Icon className="h-5 w-5 text-primary" aria-hidden />
                    <span className="hud-label">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-5 text-4xl font-semibold text-gradient">
                    <Counter to={a.value} suffix={a.suffix} />
                  </p>
                  <p className="mt-2 font-mono text-[11px] tracking-[0.18em] uppercase text-foreground">
                    {a.label}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{a.note}</p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal from="up" distance={34} className="lg:sticky lg:top-28">
          <Scene3D className="max-w-sm" spin={2.5} caption="Achievement core — drag to rotate">
            <AchievementObject />
          </Scene3D>
        </Reveal>
      </div>
    </section>
  );
}
