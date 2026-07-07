"use client";

/**
 * React Bits "Gradual Blur" — a fixed overlay at the top/bottom viewport edges
 * that progressively blurs and fades content scrolling past, for a soft
 * cinematic frame. Purely decorative and pointer-transparent.
 */
export function GradualBlur({
  position = "bottom",
  height = "6rem",
}: {
  position?: "top" | "bottom";
  height?: string;
}) {
  const isTop = position === "top";
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 z-40"
      style={{
        [isTop ? "top" : "bottom"]: 0,
        height,
        maskImage: `linear-gradient(to ${isTop ? "top" : "bottom"}, transparent, black)`,
        WebkitMaskImage: `linear-gradient(to ${isTop ? "top" : "bottom"}, transparent, black)`,
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
      }}
    />
  );
}
