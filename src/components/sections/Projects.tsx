import { useState } from "react";
import { ExternalLink, Github, Maximize2 } from "lucide-react";
import { BrowserPreview } from "@/components/kit/BrowserPreview";
import { GlassCard } from "@/components/kit/GlassCard";
import { Modal } from "@/components/kit/Modal";
import { ProjectServerObject } from "@/components/kit/Objects3D";
import { Reveal } from "@/components/kit/Reveal";
import { Scene3D } from "@/components/kit/Scene3D";
import { SectionHeading } from "@/components/kit/SectionHeading";
import { projects, type Project } from "@/data/portfolio";

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded border border-border px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] text-muted-foreground">
      {children}
    </span>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <GlassCard tilt className="group flex h-full flex-col p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="hud-label text-primary">{project.category}</span>
        <div className="flex shrink-0 gap-1.5">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open live demo of ${project.title} (placeholder URL)`}
            className="inline-flex items-center gap-1 rounded border border-border px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            <ExternalLink className="h-3 w-3" aria-hidden /> LIVE
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open GitHub repository of ${project.title} (placeholder URL)`}
            className="inline-flex items-center gap-1 rounded border border-border px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            <Github className="h-3 w-3" aria-hidden /> GITHUB
          </a>
        </div>
      </div>

      <a
        href={project.liveUrl}
        target="_blank"
        rel="noreferrer"
        className="block"
        aria-label={`Open ${project.title} live demo`}
      >
        <BrowserPreview
          url={project.liveUrl}
          image={project.image}
          alt={`${project.title} preview`}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-2 flex-wrap gap-2 p-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            {project.metrics.map((m) => (
              <span
                key={m.label}
                className="glass rounded px-2 py-1 font-mono text-[10px] tracking-[0.12em] text-foreground"
              >
                {m.label}: {m.value}
              </span>
            ))}
          </div>
        </BrowserPreview>
      </a>

      <h3 className="mt-4 text-lg font-semibold">{project.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{project.short}</p>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <li key={t}>
            <Chip>{t}</Chip>
          </li>
        ))}
      </ul>

      <button
        onClick={onOpen}
        className="mt-4 inline-flex items-center justify-center gap-2 rounded-md border border-primary/40 bg-primary/10 px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-primary transition-colors hover:bg-primary/20"
      >
        <Maximize2 className="h-3.5 w-3.5" aria-hidden /> VIEW DETAILS
      </button>
    </GlassCard>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <SectionHeading
        index="03"
        label="MISSION ARCHIVE"
        title="Featured Projects"
        description="A showcase of technical projects, real-world solutions, and innovative applications built across development, data science, and cybersecurity."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.7fr_1.9fr] lg:items-start">
        <Reveal from="up" distance={34} className="lg:sticky lg:top-28">
          <Scene3D className="max-w-sm" spin={2.5} caption="Deployment core — drag to rotate">
            <ProjectServerObject />
          </Scene3D>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal from="up" distance={34} key={p.id} delay={i * 90}>
              <ProjectCard project={p} onOpen={() => setSelected(p)} />
            </Reveal>
          ))}
        </div>
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
        subtitle={selected?.category}
      >
        {selected ? (
          <div className="space-y-5">
            <BrowserPreview
              url={selected.liveUrl}
              image={selected.image}
              alt={`${selected.title} preview`}
            />
            <p className="text-sm leading-relaxed text-muted-foreground">{selected.description}</p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-border bg-background/40 p-4">
                <p className="hud-label text-primary">PROBLEM</p>
                <p className="mt-2 text-sm text-muted-foreground">{selected.problem}</p>
              </div>
              <div className="rounded-lg border border-border bg-background/40 p-4">
                <p className="hud-label text-accent">SOLUTION</p>
                <p className="mt-2 text-sm text-muted-foreground">{selected.solution}</p>
              </div>
            </div>

            <div>
              <p className="hud-label">KEY FEATURES</p>
              <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                {selected.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-muted-foreground">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                      aria-hidden
                    />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="hud-label">TECHNOLOGIES</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {selected.tech.map((t) => (
                  <li key={t}>
                    <Chip>{t}</Chip>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-border pt-4">
              <a
                href={selected.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-primary-foreground"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden /> LIVE DEMO
              </a>
              <a
                href={selected.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <Github className="h-3.5 w-3.5" aria-hidden /> GITHUB
              </a>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
