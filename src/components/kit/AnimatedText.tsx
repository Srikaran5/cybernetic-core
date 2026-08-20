import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Props = { words: readonly string[]; className?: string };

/** Typewriter rotation between role captions. */
export function AnimatedText({ words, className }: Props) {
  const [index, setIndex] = useState(0);
  const [len, setLen] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const word = words[index] ?? "";
    if (!deleting && len === word.length) {
      const t = setTimeout(() => setDeleting(true), 1600);
      return () => clearTimeout(t);
    }
    if (deleting && len === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    }
    const t = setTimeout(() => setLen((l) => l + (deleting ? -1 : 1)), deleting ? 32 : 70);
    return () => clearTimeout(t);
  }, [len, deleting, index, words, reduced]);

  const word = words[index] ?? "";
  const shown = reduced ? word : word.slice(0, len);

  return (
    <span className={cn("inline-flex items-baseline", className)} aria-live="polite">
      <span className="text-gradient">{shown}</span>
      <span aria-hidden className="ml-1 inline-block h-[0.9em] w-[3px] bg-primary animate-caret" />
    </span>
  );
}
