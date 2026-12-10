import { useEffect, useState } from "react";
import { Menu, X, Terminal } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Nav() {
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.2, 0.6] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[100] transition-all duration-500",
        scrolled ? "glass-strong shadow-[var(--glow-soft)]" : "bg-transparent",
      )}
    >
      <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <a href="#home" className="flex min-w-0 items-center gap-2 font-mono text-sm tracking-[0.18em]">
          <Terminal className="h-4 w-4 shrink-0 text-primary" aria-hidden />
          <span className="truncate text-foreground">{profile.initials}</span>
          <span className="hidden text-muted-foreground sm:inline">/portfolio</span>
        </a>

        <ul className="ml-auto hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={cn(
                  "relative rounded-md px-3 py-2 font-mono text-[11px] tracking-[0.16em] transition-colors",
                  active === item.id
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-2 -bottom-0.5 h-px origin-left bg-primary transition-transform duration-300",
                    active === item.id ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="ml-auto hidden rounded-md border border-primary/40 bg-primary/10 px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-primary transition-colors hover:bg-primary/20 lg:ml-4 lg:inline-block"
        >
          HIRE ME
        </a>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="ml-auto rounded-md border border-border p-2 text-foreground transition-colors hover:border-primary/50 hover:text-primary lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          "overflow-hidden border-t border-border transition-[max-height,opacity] duration-400 lg:hidden",
          open ? "max-h-[70vh] opacity-100 glass-strong" : "max-h-0 opacity-0",
        )}
      >
        <ul className="px-4 py-3">
          {navItems.map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: `${i * 30}ms` }}
                className={cn(
                  "flex items-center justify-between border-b border-border/60 py-3 font-mono text-xs tracking-[0.18em] transition-colors",
                  active === item.id ? "text-primary" : "text-muted-foreground",
                )}
              >
                {item.label}
                <span className="text-[10px] text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
