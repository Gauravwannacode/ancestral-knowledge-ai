import { cn } from "@/lib/cn";

/**
 * A giant, very low-opacity serif word sitting behind a section (taxo-style),
 * e.g. "Wisdom" or "Heritage". Purely decorative.
 */
export function GhostWatermark({
  text,
  className,
  position = "center",
}: {
  text: string;
  className?: string;
  position?: "center" | "left" | "right";
}) {
  const align =
    position === "left"
      ? "justify-start"
      : position === "right"
        ? "justify-end"
        : "justify-center";

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 flex items-center overflow-hidden",
        align,
        className,
      )}
    >
      <span className="select-none font-serif text-[22vw] font-semibold leading-none text-text/[0.035] whitespace-nowrap">
        {text}
      </span>
    </div>
  );
}
