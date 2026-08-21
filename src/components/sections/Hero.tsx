import { ArrowRight, Download, FolderCode, Mail, ShieldCheck, Cpu, Database, Lock } from "lucide-react";
import { AnimatedText } from "@/components/kit/AnimatedText";
import { MagneticButton } from "@/components/kit/MagneticButton";
import { Reveal } from "@/components/kit/Reveal";
import { profile } from "@/data/portfolio";

function CyberCore() {
  const nodes = Array.from({ length: 10 }, (_, i) => i);
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      {/* orbit rings */}
      <div className="absolute inset-0 rounded-full border border-primary/20 animate-spin-slow" />
      <div
        className="absolute inset-[12%] rounded-full border border-accent/20 animate-spin-slow"
        style={{ animationDirection: "reverse", animationDuration: "34s" }}
      />
      <div className="absolute inset-[24%] rounded-full border border-border" />

      {/* orbiting nodes */}
      <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: "20s" }}>
        {nodes.map((i) => {
          const angle = (i / nodes.length) * Math.PI * 2;
          return (
            <span
              key={i}
              className="absolute h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_var(--cyan)] animate-pulse-node"
              style={{
                left: `${(50 + 47 * Math.cos(angle)).toFixed(2)}%`,
                top: `${(50 + 47 * Math.sin(angle)).toFixed(2)}%`,
                animationDelay: `${(i * 0.3).toFixed(1)}s`,
              }}
            />
          );
        })}
      </div>

      {/* core */}
      <div className="absolute inset-[30%] rounded-full glass-strong grid place-items-center shadow-[var(--glow-soft)]">
        <div className="absolute inset-2 rounded-full border border-primary/30" />
        <ShieldCheck className="h-10 w-10 text-primary" aria-hidden />
      </div>

      {/* floating chips */}
      {[
        { Icon: Cpu, label: "MODEL", cls: "left-0 top-6" },
        { Icon: Database, label: "DATA", cls: "right-0 top-1/3" },
        { Icon: Lock, label: "SECURE", cls: "bottom-4 left-6" },
      ].map(({ Icon, label, cls }, i) => (
        <div
          key={label}
          className={`absolute ${cls} glass animate-float rounded-md px-2.5 py-1.5`}
          style={{ animationDelay: `${(i * 1.2).toFixed(1)}s` }}
        >
          <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
            <Icon className="h-3 w-3 text-primary" aria-hidden />
            {label}
          </span>
        </div>
      ))}

      <pre className="absolute -bottom-2 right-0 hidden font-mono text-[10px] leading-relaxed text-muted-foreground/60 sm:block">
        {`> model.fit(X, y)\n> audit --scope=web\n> deploy --secure`}
      </pre>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6 sm:pt-36 lg:pb-28">
      <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 font-mono text-[10px] tracking-[0.22em] text-accent">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {profile.availability}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
              Hi, I&apos;m {profile.name}
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-4 min-h-[2.6em] font-mono text-xl font-medium tracking-[0.06em] sm:text-3xl">
              <AnimatedText words={profile.roles} />
            </p>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {profile.intro}
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton as="a" href="#projects">
                Explore my work <ArrowRight className="h-4 w-4" aria-hidden />
              </MagneticButton>
              <MagneticButton
                as="a"
                variant="outline"
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                download
              >
                <Download className="h-4 w-4" aria-hidden /> Download resume
              </MagneticButton>
              <MagneticButton as="a" variant="outline" href="#projects">
                <FolderCode className="h-4 w-4" aria-hidden /> View projects
              </MagneticButton>
              <MagneticButton as="a" variant="ghost" href="#contact">
                <Mail className="h-4 w-4" aria-hidden /> Contact me
              </MagneticButton>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <dl className="mt-10 grid max-w-lg grid-cols-2 gap-x-6 gap-y-3 border-t border-border pt-6 sm:grid-cols-3">
              {[
                ["FOCUS", profile.focus],
                ["MODE", profile.mode],
                ["LOCATION", profile.location],
              ].map(([k, v]) => (
                <div key={k} className="min-w-0">
                  <dt className="hud-label">{k}</dt>
                  <dd className="truncate font-mono text-xs text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative">
          <div className="glass overflow-hidden rounded-2xl p-6 shadow-[var(--glow-soft)] sm:p-10">
            <div className="mb-4 flex items-center justify-between">
              <span className="hud-label text-primary">CORE // ACTIVE</span>
              <span className="hud-label">v1.0</span>
            </div>
            <CyberCore />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
