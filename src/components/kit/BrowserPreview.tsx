import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  url: string;
  image?: string;
  alt: string;
  children?: ReactNode;
  className?: string;
  imageClassName?: string;
};

/** Glass browser chrome wrapping a site screenshot. */
export function BrowserPreview({ url, image, alt, children, className, imageClassName }: Props) {
  return (
    <div
      className={cn("overflow-hidden rounded-lg border border-border bg-surface-2/60", className)}
    >
      <div className="flex items-center gap-2 border-b border-border bg-surface/70 px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-destructive/70" />
          <span className="h-2 w-2 rounded-full bg-amber/70" />
          <span className="h-2 w-2 rounded-full bg-accent/70" />
        </span>
        <span className="ml-1 min-w-0 flex-1 truncate rounded border border-border/70 bg-background/60 px-2 py-1 font-mono text-[10px] text-muted-foreground">
          {url}
        </span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        {image ? (
          <img
            src={image}
            alt={alt}
            loading="lazy"
            decoding="async"
            className={cn(
              "h-full w-full object-contain transition-transform duration-700 group-hover:scale-105",
              imageClassName,
            )}
          />
        ) : (
          <div className="h-full w-full cyber-grid bg-surface" />
        )}
        {children}
      </div>
    </div>
  );
}
