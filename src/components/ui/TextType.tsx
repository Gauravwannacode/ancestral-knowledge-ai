"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * React Bits "Text Type" — a typewriter reveal, used for AI chat answers. Shows
 * the full text immediately under reduced motion. Calls `onDone` when finished.
 */
export function TextType({
  text,
  speed = 12,
  className,
  onUpdate,
  onDone,
}: {
  text: string;
  speed?: number;
  className?: string;
  onUpdate?: () => void;
  onDone?: () => void;
}) {
  const [count, setCount] = useState(() => (prefersReducedMotion() ? text.length : 0));

  useEffect(() => {
    if (prefersReducedMotion()) {
      onDone?.();
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setCount(i);
      onUpdate?.();
      if (i >= text.length) {
        clearInterval(id);
        onDone?.();
      }
    }, speed);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, speed]);

  const done = count >= text.length;

  return (
    <span className={className}>
      {text.slice(0, count)}
      {!done && (
        <span aria-hidden className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-accent" />
      )}
    </span>
  );
}
