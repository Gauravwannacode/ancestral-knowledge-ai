"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Direction = "up" | "down" | "left" | "right";

const HIDDEN: Record<Direction, string> = {
  up: "translate-y-10",
  down: "-translate-y-10",
  left: "translate-x-10",
  right: "-translate-x-10",
};

/**
 * React Bits "Animated Content" — slides + fades children in from a direction
 * when they enter the viewport. Used for section entrances.
 */
export function AnimatedContent({
  children,
  className,
  direction = "up",
  delay = 0,
  threshold = 0.15,
}: {
  children: React.ReactNode;
  className?: string;
  direction?: Direction;
  delay?: number;
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "transition-all duration-700 ease-out",
        shown ? "translate-x-0 translate-y-0 opacity-100" : `opacity-0 ${HIDDEN[direction]}`,
        className,
      )}
    >
      {children}
    </div>
  );
}
