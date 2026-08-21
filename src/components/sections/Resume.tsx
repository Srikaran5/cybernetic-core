import { Download, FileText, ExternalLink } from "lucide-react";
import { GlassCard } from "@/components/kit/GlassCard";
import { MagneticButton } from "@/components/kit/MagneticButton";
import { Reveal } from "@/components/kit/Reveal";
import { SectionHeading } from "@/components/kit/SectionHeading";
import { profile, skillCategories } from "@/data/portfolio";

export function Resume() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <SectionHeading
        index="09"
        label="IDENTITY FILE"
        title="Resume"
        description="A single configurable document link — opens in a new tab and supports direct download."
      />

      <Reveal className="mt-12">
        <GlassCard className="grid gap-8 p-6 lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
          <div className="overflow-hidden rounded-lg border border-border bg-surface-2/50">
            <div className="flex items-center gap-2 border-b border-border bg-surface/70 px-3 py-2">
              <FileText className="h-3.5 w-3.5 text-primary" aria-hidden />
              <span className="truncate font-mono text-[10px] text-muted-foreground">
                {profile.resumeUrl}
              </span>
            </div>
            <div className="relative aspect-4/3 p-5 sm:p-7">
              <div className="absolute inset-0 cyber-grid opacity-40" aria-hidden />
              <div className="relative flex h-full flex-col">
                <p className="text-lg font-semibold">{profile.name}</p>
                <p className="font-mono text-[10px] tracking-[0.16em] text-primary">
                  {profile.headline}
                </p>
                <div className="mt-4 space-y-2">
                  {skillCategories.map((c) => (
                    <div key={c.key} className="flex items-center gap-3">
                      <span className="w-28 shrink-0 truncate font-mono text-[9px] tracking-[0.12em] uppercase text-muted-foreground">
                        {c.title}
                      </span>
                      <span className="h-1 flex-1 rounded-full bg-surface-2">
                        <span
                          className="block h-full rounded-full bg-gradient-to-r from-primary to-accent"
                          style={{ width: `${60 + c.skills.length * 6}%`, maxWidth: "100%" }}
                        />
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-auto space-y-1.5">
                  {[1, 2, 3, 4].map((n) => (
                    <span key={n} className="block h-1.5 rounded bg-muted" style={{ width: `${95 - n * 12}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <p className="hud-label text-primary">DOCUMENT // CV</p>
            <h3 className="mt-2 text-2xl font-semibold">Full professional summary</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Education, projects, technical skills and certifications in one file. Point
              <code className="mx-1 rounded bg-muted px-1 font-mono text-[11px]">profile.resumeUrl</code>
              at your PDF (public Drive link or a file in <code className="font-mono text-[11px]">/public</code>).
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <MagneticButton as="a" href={profile.resumeUrl} target="_blank" rel="noreferrer">
                <ExternalLink className="h-4 w-4" aria-hidden /> View resume
              </MagneticButton>
              <MagneticButton as="a" variant="outline" href={profile.resumeUrl} download target="_blank" rel="noreferrer">
                <Download className="h-4 w-4" aria-hidden /> Download resume
              </MagneticButton>
            </div>
          </div>
        </GlassCard>
      </Reveal>
    </section>
  );
}
