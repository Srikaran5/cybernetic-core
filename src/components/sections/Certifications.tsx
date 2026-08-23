import { useState } from "react";
import { Award, Brain, Code2, ExternalLink, GitBranch, ScanEye, ShieldCheck } from "lucide-react";
import { GlassCard } from "@/components/kit/GlassCard";
import { Modal } from "@/components/kit/Modal";
import { CertVaultObject } from "@/components/kit/Objects3D";
import { Reveal } from "@/components/kit/Reveal";
import { Scene3D } from "@/components/kit/Scene3D";
import { SectionHeading } from "@/components/kit/SectionHeading";
import { certificates, skillCategories, type Certificate } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const icons = { code: Code2, brain: Brain, shield: ShieldCheck, git: GitBranch };

function isPdf(url: string) {
  return url.split("?")[0]?.toLowerCase().endsWith(".pdf") ?? false;
}

function assetUrl(path: string) {
  return encodeURI(`${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`);
}

function CertificatePreview({
  certificate,
  large = false,
}: {
  certificate: Certificate;
  large?: boolean;
}) {
  const frameClass = cn(
    "relative overflow-hidden rounded-lg border border-border bg-background/60",
    large ? "w-full" : "aspect-4/3 w-full",
  );

  if (isPdf(certificate.previewUrl)) {
    return (
      <div className={frameClass}>
        <object
          data={`${assetUrl(certificate.previewUrl)}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
          type="application/pdf"
          aria-label={`${certificate.title} certificate preview`}
          className={cn("w-full", large ? "min-h-[70vh]" : "aspect-4/3")}
        >
          <div className="grid h-full min-h-32 place-items-center p-4 text-center">
            <a
              href={assetUrl(certificate.previewUrl)}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[10px] tracking-[0.16em] text-primary underline underline-offset-4"
            >
              OPEN PDF
            </a>
          </div>
        </object>
        {!large ? (
          <span className="absolute inset-0 grid place-items-center bg-background/70 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
            <span className="glass inline-flex items-center gap-2 rounded px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-primary">
              <ScanEye className="h-3.5 w-3.5" aria-hidden /> PREVIEW PDF
            </span>
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div className={frameClass}>
      <img
        src={assetUrl(certificate.previewUrl)}
        alt={`${certificate.title} certificate preview`}
        loading={large ? undefined : "lazy"}
        decoding="async"
        className={cn("w-full object-contain", large ? "max-h-[70vh]" : "aspect-4/3 p-2")}
      />
      {!large ? (
        <span className="absolute inset-0 grid place-items-center bg-background/70 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
          <span className="glass inline-flex items-center gap-2 rounded px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-primary">
            <ScanEye className="h-3.5 w-3.5" aria-hidden /> PREVIEW
          </span>
        </span>
      ) : null}
    </div>
  );
}

export function Certifications() {
  const [selected, setSelected] = useState<Certificate | null>(null);
  const [activeKey, setActiveKey] = useState(skillCategories[0]!.key);
  const activeCategory =
    skillCategories.find((category) => category.key === activeKey) ?? skillCategories[0]!;
  const visibleCertificates = certificates.filter(
    (certificate) => certificate.category === activeCategory.key,
  );

  return (
    <section id="certifications" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <SectionHeading
        index="04"
        label="CERTIFICATION VAULT"
        title="Verified credentials"
        description="Each certificate showcases a verified academic, technical, or professional achievement earned through continuous learning and hands-on experience."
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.7fr_0.9fr] lg:items-start">
        <div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Certificate categories">
            {skillCategories.map((category) => {
              const Icon = icons[category.icon];
              const isActive = category.key === activeKey;
              return (
                <button
                  key={category.key}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveKey(category.key)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-md border px-4 py-2 font-mono text-[11px] tracking-[0.16em] uppercase transition-all duration-300",
                    isActive
                      ? "border-primary/50 bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                  {category.title}
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleCertificates.map((cert, i) => (
              <Reveal from="left" scale key={cert.id} delay={i * 90}>
                <GlassCard tilt className="group flex h-full flex-col p-4">
                  <button
                    onClick={() => setSelected(cert)}
                    aria-label={`Preview certificate: ${cert.title}`}
                    className="relative block overflow-hidden rounded-lg border border-border"
                  >
                    <CertificatePreview certificate={cert} />
                  </button>

                  <div className="mt-4 flex items-center gap-2">
                    <Award className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                    <p className="hud-label truncate">{cert.issuer}</p>
                    <span className="ml-auto shrink-0 font-mono text-[10px] text-muted-foreground">
                      {cert.date}
                    </span>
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
                    {isPdf(cert.previewUrl) ? (
                      <a
                        href={assetUrl(cert.previewUrl)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                      >
                        <ExternalLink className="h-3 w-3" aria-hidden /> OPEN PDF
                      </a>
                    ) : null}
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

          {visibleCertificates.length === 0 ? (
            <GlassCard className="mt-6 p-8 text-center">
              <p className="font-mono text-xs tracking-[0.12em] text-muted-foreground">
                NO CERTIFICATES ADDED TO THIS CATEGORY YET
              </p>
            </GlassCard>
          ) : null}
        </div>

        <Reveal from="left" className="lg:sticky lg:top-28">
          <Scene3D className="max-w-sm" spin={2.5} caption="Certificate vault — drag to rotate">
            <CertVaultObject />
          </Scene3D>
        </Reveal>
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
        subtitle={selected?.issuer}
      >
        {selected ? (
          <div className="space-y-4">
            <CertificatePreview certificate={selected} large />
            <p className="text-sm text-muted-foreground">{selected.description}</p>
            <a
              href={selected.driveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-primary-foreground"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden /> OPEN DRIVE
            </a>
            {isPdf(selected.previewUrl) ? (
              <a
                href={assetUrl(selected.previewUrl)}
                target="_blank"
                rel="noreferrer"
                className="ml-2 inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-muted-foreground hover:border-primary/50 hover:text-primary"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden /> OPEN PDF
              </a>
            ) : null}
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
