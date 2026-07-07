"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";

export interface BentoItem {
  title: string;
  description: string;
  icon?: string;
  /** Tailwind col/row span classes for an asymmetric grid, e.g. "md:col-span-2". */
  span?: string;
}

/**
 * React Bits "Magic Bento" — an asymmetric grid of cards sharing a single
 * cursor-tracked spotlight, used for the "what makes us different" features.
 */
export function MagicBento({ items }: { items: BentoItem[] }) {
  const gridRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const grid = gridRef.current;
    if (!grid) return;
    for (const card of Array.from(grid.children) as HTMLElement[]) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    }
  };

  return (
    <div
      ref={gridRef}
      onMouseMove={onMove}
      className="grid grid-cols-1 gap-4 md:grid-cols-3"
    >
      {items.map((item) => (
        <div
          key={item.title}
          className={cn(
            "group relative overflow-hidden rounded-3xl border border-border bg-surface/50 p-6",
            "transition-colors hover:border-accent/50",
            item.span,
          )}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgb(var(--c-accent) / 0.14), transparent 60%)",
            }}
          />
          <div className="relative z-10">
            {item.icon && (
              <div className="mb-4 text-2xl" aria-hidden>
                {item.icon}
              </div>
            )}
            <h3 className="font-serif text-xl">{item.title}</h3>
            <p className="mt-2 text-sm text-muted">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
