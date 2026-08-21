import { useState } from "react";
import { Award, ExternalLink, ScanEye } from "lucide-react";
import { GlassCard } from "@/components/kit/GlassCard";
import { Modal } from "@/components/kit/Modal";
import { Reveal } from "@/components/kit/Reveal";
import { SectionHeading } from "@/components/kit/SectionHeading";
import { certificates, type Certificate } from "@/data/portfolio";

export function Certifications() {
  const [selected, setSelected] = useState<Certificate | null>(null);

  return (
    <section id="certifications" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <SectionHeading
        index="04"
        label="CERTIFICATION VAULT"
        title="Verified credentials"
        description="Each entry supports an inline preview plus a configurable public Google Drive link."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {certificates.map((cert, i) => (
          <Reveal key={cert.id} delay={i * 90}>
            <GlassCard tilt className="group flex h-full flex-col p-4">
              <button
                onClick={() => setSelected(cert)}
                aria-label={`Preview certificate: ${cert.title}`}
                className="relative block overflow-hidden rounded-lg border border-border"
              >
                <img
                  src={cert.previewUrl}
                  alt={`${cert.title} certificate preview`}
                  loading="lazy"
                  decoding="async"
                  className="aspect-4/3 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 grid place-items-center bg-background/70 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                  <span className="glass inline-flex items-center gap-2 rounded px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-primary">
                    <ScanEye className="h-3.5 w-3.5" aria-hidden /> PREVIEW
                  </span>
                </span>
              </button>

              <div className="mt-4 flex items-center gap-2">
                <Award className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                <p className="hud-label truncate">{cert.issuer}</p>
                <span className="ml-auto shrink-0 font-mono text-[10px] text-muted-foreground">{cert.date}</span>
              </div>
              <h3 className="mt-2 text-base font-semibold">{cert.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{cert.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  onClick={() => setSelected(cert)}
                  className="inline-flex items-center gap-2 rounded-md border border-primary/40 bg-primary/10 px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-primary transition-colors hover:bg-primary/20"
                >
                  VIEW CERTIFICATE
                </button>
                <a
                  href={cert.driveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <ExternalLink className="h-3 w-3" aria-hidden /> OPEN DRIVE
                </a>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
        subtitle={selected?.issuer}
      >
        {selected ? (
          <div className="space-y-4">
            <img
              src={selected.previewUrl}
              alt={`${selected.title} certificate, full preview`}
              className="w-full rounded-lg border border-border"
            />
            <p className="text-sm text-muted-foreground">{selected.description}</p>
            <a
              href={selected.driveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-primary-foreground"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden /> OPEN DRIVE
            </a>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
