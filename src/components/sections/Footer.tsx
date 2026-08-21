import { Github, Linkedin, Mail } from "lucide-react";
import { footerTagline, profile, socials } from "@/data/portfolio";

const icons = { github: Github, linkedin: Linkedin, mail: Mail };

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto] md:items-center">
        <div className="min-w-0">
          <p className="font-mono text-sm tracking-[0.18em] text-foreground">{profile.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">{footerTagline}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {socials.map((s) => {
            const Icon = icons[s.icon];
            return (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={s.label}
                className="rounded-md border border-border p-2.5 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <Icon className="h-4 w-4" aria-hidden />
              </a>
            );
          })}
          <span className="inline-flex items-center gap-2 rounded-md border border-accent/30 bg-accent/5 px-3 py-2 font-mono text-[10px] tracking-[0.18em] text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-node" aria-hidden />
            STATUS: ONLINE
          </span>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <p className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground">
          © {new Date().getFullYear()} {profile.name} — ALL SYSTEMS NOMINAL
        </p>
      </div>
    </footer>
  );
}
