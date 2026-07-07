"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

interface Spark {
  x: number;
  y: number;
  angle: number;
  start: number;
}

/**
 * React Bits "Click Spark" — a subtle burst of accent-colored sparks radiating
 * from every click, drawn on a full-screen canvas. Mounted once globally.
 * Disabled entirely under reduced motion.
 */
export function ClickSpark({
  count = 8,
  radius = 14,
  duration = 420,
}: {
  count?: number;
  radius?: number;
  duration?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparks = useRef<Spark[]>([]);
  const raf = useRef<number>(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Read the accent token so sparks match the active theme.
    const accent = () =>
      getComputedStyle(document.documentElement).getPropertyValue("--c-accent").trim() ||
      "201 162 39";

    const draw = (now: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const color = accent();
      sparks.current = sparks.current.filter((s) => now - s.start < duration);
      for (const s of sparks.current) {
        const p = (now - s.start) / duration;
        const eased = 1 - Math.pow(1 - p, 3);
        const dist = radius * eased;
        const x = s.x + Math.cos(s.angle) * dist;
        const y = s.y + Math.sin(s.angle) * dist;
        ctx.beginPath();
        ctx.strokeStyle = `rgb(${color} / ${1 - p})`;
        ctx.lineWidth = 2;
        ctx.moveTo(s.x + Math.cos(s.angle) * dist * 0.6, s.y + Math.sin(s.angle) * dist * 0.6);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      // Idle when there are no sparks left — don't burn a frame every tick.
      if (sparks.current.length > 0) {
        raf.current = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        raf.current = 0;
      }
    };

    const onClick = (e: MouseEvent) => {
      const now = performance.now();
      for (let i = 0; i < count; i++) {
        sparks.current.push({
          x: e.clientX,
          y: e.clientY,
          angle: (Math.PI * 2 * i) / count,
          start: now,
        });
      }
      // Kick the loop only if it isn't already running.
      if (!raf.current) raf.current = requestAnimationFrame(draw);
    };
    window.addEventListener("click", onClick);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("click", onClick);
      cancelAnimationFrame(raf.current);
    };
  }, [count, radius, duration]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60]"
    />
  );
}
