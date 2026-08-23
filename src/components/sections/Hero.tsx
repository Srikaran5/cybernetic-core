import { ArrowRight, Download, FolderCode, Mail } from "lucide-react";
import { AnimatedText } from "@/components/kit/AnimatedText";
import { HeroCoreObject } from "@/components/kit/Objects3D";
import { MagneticButton } from "@/components/kit/MagneticButton";
import { Reveal } from "@/components/kit/Reveal";
import { Scene3D } from "@/components/kit/Scene3D";
import { profile } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6 sm:pt-36 lg:pb-28"
    >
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
              href="/Resume/resume_srikaran.pdf"
              target="_blank"
              rel="noreferrer"
              download="resume_srikaran.pdf"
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

        <Reveal delay={200} from="right" className="relative">
          <div className="glass overflow-hidden rounded-2xl p-6 shadow-[var(--glow-soft)] sm:p-10">
            <div className="mb-4 flex items-center justify-between">
              <span className="hud-label text-primary">CORE // ACTIVE</span>
              <span className="hud-label">v1.0</span>
            </div>
            <Scene3D spin={4} caption="AI security core — drag to rotate">
              <HeroCoreObject />
            </Scene3D>
            <pre className="mt-4 hidden font-mono text-[10px] leading-relaxed text-muted-foreground/60 sm:block">
              {`> model.fit(X, y)\n> audit --scope=web\n> deploy --secure`}
            </pre>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
