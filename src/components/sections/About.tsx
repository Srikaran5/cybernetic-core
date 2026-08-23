import { Activity, Compass, GraduationCap, Target } from "lucide-react";
import { GlassCard } from "@/components/kit/GlassCard";
import { IdentityOrbObject } from "@/components/kit/Objects3D";
import { Reveal } from "@/components/kit/Reveal";
import { Scene3D } from "@/components/kit/Scene3D";
import { SectionHeading } from "@/components/kit/SectionHeading";
import { profile } from "@/data/portfolio";

const indicators = [
  { label: "SYSTEM STATUS", value: "ONLINE" },
  { label: "MODE", value: profile.mode },
  { label: "FOCUS", value: profile.focus },
  { label: "LOCATION", value: profile.location },
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <SectionHeading
        index="01"
        label="SYSTEM PROFILE"
        title="About the operator"
        description="A snapshot of how I work, what I'm focused on and where I'm heading next."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.9fr] lg:items-start">
        <Reveal from="left" className="lg:sticky lg:top-28">
          <Scene3D className="max-w-sm" spin={3} caption="Digital identity — drag to rotate">
            <IdentityOrbObject />
          </Scene3D>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <Reveal from="left">
            <GlassCard tilt className="h-full p-6">
              <div className="flex items-center gap-4">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-primary/40 bg-primary/10 font-mono text-lg text-primary">
                  {profile.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-semibold">{profile.name}</p>
                  <p className="truncate font-mono text-[11px] tracking-[0.14em] text-muted-foreground">
                    {profile.headline}
                  </p>
                </div>
              </div>

              <dl className="mt-6 space-y-3">
                {indicators.map((ind) => (
                  <div
                    key={ind.label}
                    className="flex items-center justify-between gap-3 border-b border-border/70 pb-2"
                  >
                    <dt className="hud-label">{ind.label}</dt>
                    <dd className="flex min-w-0 items-center gap-2 font-mono text-xs text-foreground">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent animate-pulse-node"
                        aria-hidden
                      />
                      <span className="truncate">{ind.value}</span>
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 rounded-lg border border-border bg-background/40 p-3">
                <p className="hud-label mb-2">UPTIME</p>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
                  <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-primary to-accent" />
                </div>
              </div>
            </GlassCard>
          </Reveal>

          <div className="grid gap-6">
            <Reveal from="left" delay={80}>
              <GlassCard className="p-6">
                <p className="hud-label text-primary">BIO</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{profile.bio}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {profile.goals}
                </p>
              </GlassCard>
            </Reveal>

            <div className="grid gap-6 sm:grid-cols-3">
              {[
                { icon: Compass, title: "Interests", items: profile.interests },
                { icon: GraduationCap, title: "Learning", items: profile.currentlyLearning },
                {
                  icon: Target,
                  title: "Focus",
                  items: [profile.focus, "Production quality", "Clear communication"],
                },
              ].map(({ icon: Icon, title, items }, i) => (
                <Reveal from="left" key={title} delay={140 + i * 70}>
                  <GlassCard tilt className="h-full p-5">
                    <Icon className="h-4 w-4 text-primary" aria-hidden />
                    <p className="mt-3 font-mono text-[11px] tracking-[0.18em] text-foreground uppercase">
                      {title}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                      {items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <Activity className="mt-0.5 h-3 w-3 shrink-0 text-accent" aria-hidden />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
