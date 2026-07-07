"use client";

import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * React Bits "Carousel" — a horizontal scroll-snap track with prev/next
 * controls, used for the traditions showcase. Keyboard and swipe friendly.
 */
export function Carousel({
  children,
  className,
  ariaLabel = "Carousel",
}: {
  children: React.ReactNode[];
  className?: string;
  ariaLabel?: string;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className={cn("relative", className)}>
      <ul
        ref={trackRef}
        onScroll={update}
        aria-label={ariaLabel}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children.map((child, i) => (
          <li
            key={i}
            className="w-[80%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]"
          >
            {child}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex justify-end gap-2">
        <button
          type="button"
          aria-label="Previous"
          onClick={() => scrollBy(-1)}
          disabled={atStart}
          className="grid h-10 w-10 place-items-center rounded-full border border-border text-text transition-colors hover:border-accent hover:text-accent disabled:opacity-30"
        >
          ←
        </button>
        <button
          type="button"
          aria-label="Next"
          onClick={() => scrollBy(1)}
          disabled={atEnd}
          className="grid h-10 w-10 place-items-center rounded-full border border-border text-text transition-colors hover:border-accent hover:text-accent disabled:opacity-30"
        >
          →
        </button>
      </div>
    </div>
  );
}
