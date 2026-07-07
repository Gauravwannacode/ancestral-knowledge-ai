"use client";

import { cn } from "@/lib/cn";

/**
 * React Bits "Shiny Text" — a subtle animated sheen sweeping across a label.
 * Used for the monospace micro-labels like `( REMEDIES )` and `— EXPLORE —`.
 * Honors reduced-motion via the global CSS rule that neutralizes animations.
 */
export function ShinyText({
  text,
  className,
  as: Tag = "span",
}: {
  text: string;
  className?: string;
  as?: "span" | "div" | "p";
}) {
  return (
    <Tag
      className={cn(
        "inline-block bg-clip-text text-transparent animate-shimmer",
        className,
      )}
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgb(var(--c-muted)) 0%, rgb(var(--c-muted)) 40%, rgb(var(--c-accent)) 50%, rgb(var(--c-muted)) 60%, rgb(var(--c-muted)) 100%)",
        backgroundSize: "200% auto",
      }}
    >
      {text}
    </Tag>
  );
}
