import { useState } from "react";
import { Brain, Code2, GitBranch, ShieldCheck } from "lucide-react";
import { GlassCard } from "@/components/kit/GlassCard";
import { SkillNetworkObject } from "@/components/kit/Objects3D";
import { Reveal } from "@/components/kit/Reveal";
import { Scene3D } from "@/components/kit/Scene3D";
import { SectionHeading } from "@/components/kit/SectionHeading";
import { skillCategories, type Skill } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const icons = { code: Code2, brain: Brain, shield: ShieldCheck, git: GitBranch };
const accentClass = {
  cyan: "text-primary",
  lime: "text-accent",
  violet: "text-violet",
  amber: "text-amber",
} as const;

function Radial({ level, className }: { level: number; className?: string }) {
  const r = 22;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 56 56" className={cn("h-14 w-14 -rotate-90", className)} aria-hidden>
      <circle
        cx="28"
        cy="28"
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        className="text-border"
      />
      <circle
        cx="28"
        cy="28"
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c - (c * level) / 100}
        style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.22,1,0.36,1)" }}
      />
    </svg>
  );
}

function SkillNode({ skill, accent }: { skill: Skill; accent: keyof typeof accentClass }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      tabIndex={0}
      role="group"
      aria-label={`${skill.name}, level ${skill.level} percent`}
      className="group relative rounded-lg border border-border bg-background/40 p-3 transition-all duration-300 hover:border-primary/50 hover:bg-background/70"
    >
      <div className="flex items-center gap-3">
        <div className={cn("relative shrink-0", accentClass[accent])}>
          <Radial level={skill.level} />
          <span className="absolute inset-0 grid place-items-center font-mono text-[10px] text-foreground">
            {skill.level}
          </span>
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{skill.name}</p>
          <p className="truncate font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
            {skill.tools.slice(0, 2).join(" · ")}
          </p>
        </div>
      </div>

      <div
        className={cn(
          "grid overflow-hidden transition-[grid-template-rows,opacity] duration-400",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0">
          <p className="pt-3 text-xs leading-relaxed text-muted-foreground">{skill.blurb}</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {skill.tools.map((t) => (
              <li
                key={t}
                className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function Skills() {
  const [activeKey, setActiveKey] = useState(skillCategories[0]!.key);
  const active = skillCategories.find((c) => c.key === activeKey) ?? skillCategories[0]!;

  return (
    <section id="skills" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <SectionHeading
        index="02"
        label="CAPABILITY MATRIX"
        title="Skills & tooling"
        description="Grouped capability clusters. Hover or focus a node for context, level and related tools."
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.7fr_0.9fr] lg:items-start">
        <div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
            {skillCategories.map((cat) => {
              const Icon = icons[cat.icon];
              const isActive = cat.key === activeKey;
              return (
                <button
                  key={cat.key}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveKey(cat.key)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-md border px-4 py-2 font-mono text-[11px] tracking-[0.16em] uppercase transition-all duration-300",
                    isActive
                      ? "border-primary/50 bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                  {cat.title}
                </button>
              );
            })}
          </div>

          <Reveal from="right" className="mt-6">
            <GlassCard className="p-5 sm:p-7">
              <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                <p className="hud-label text-primary">CLUSTER // {active.title}</p>
                <p className="hud-label">{active.skills.length} NODES</p>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {active.skills.map((skill, i) => (
                  <div
                    key={skill.name}
                    style={{ animationDelay: `${i * 50}ms` }}
                    className="animate-in fade-in slide-in-from-bottom-2"
                  >
                    <SkillNode skill={skill} accent={active.accent} />
                  </div>
                ))}
              </div>
            </GlassCard>
          </Reveal>
        </div>

        <Reveal from="right" className="lg:sticky lg:top-28">
          <Scene3D className="max-w-sm" spin={3} caption="Skill network — drag to rotate">
            <SkillNetworkObject />
          </Scene3D>
        </Reveal>
      </div>
    </section>
  );
}
