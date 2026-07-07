import type { EvidenceTier } from "@/lib/types";
import { getTierInfo } from "@/lib/api";
import { cn } from "@/lib/cn";

/**
 * Traffic-light evidence indicator. Instead of abstract "Tier 1/2/3" numbers,
 * remedies read as a simple green / orange / red light — intuitive at a glance.
 *   green  = supported by modern evidence
 *   orange = traditional only, unproven
 *   red    = known to be unsafe
 */

// Static class maps so Tailwind keeps these in the build (no dynamic strings).
const DOT: Record<EvidenceTier, string> = {
  1: "bg-tier1 shadow-[0_0_10px_2px_rgb(var(--c-tier1)/0.6)]",
  2: "bg-tier2 shadow-[0_0_10px_2px_rgb(var(--c-tier2)/0.6)]",
  3: "bg-tier3 shadow-[0_0_10px_2px_rgb(var(--c-tier3)/0.6)]",
};
const RING: Record<EvidenceTier, string> = {
  1: "border-tier1/40 text-tier1",
  2: "border-tier2/40 text-tier2",
  3: "border-tier3/40 text-tier3",
};

export function TierLight({
  tier,
  size = "md",
  showLabel = true,
  full = false,
  className,
}: {
  tier: EvidenceTier;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  /** Use the full label ("Traditional only") instead of the short one. */
  full?: boolean;
  className?: string;
}) {
  const info = getTierInfo(tier);
  const dotSize = size === "sm" ? "h-2 w-2" : size === "lg" ? "h-3.5 w-3.5" : "h-2.5 w-2.5";
  const text = size === "sm" ? "text-xs" : size === "lg" ? "text-base" : "text-sm";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border bg-surface/60 px-3 py-1 font-medium",
        RING[tier],
        text,
        className,
      )}
      title={`${info.label} — ${info.message}`}
    >
      <span aria-hidden className={cn("rounded-full", dotSize, DOT[tier])} />
      {showLabel && (
        <span>
          {full ? info.label : info.short}
          <span className="sr-only"> — evidence level</span>
        </span>
      )}
    </span>
  );
}

/**
 * A vertical three-lamp traffic light with one lamp lit — used in the evidence
 * explainer to make the metaphor explicit.
 */
export function TrafficLight({
  active,
  className,
}: {
  active: EvidenceTier;
  className?: string;
}) {
  const lamps: { tier: EvidenceTier; on: string }[] = [
    { tier: 1, on: DOT[1] },
    { tier: 2, on: DOT[2] },
    { tier: 3, on: DOT[3] },
  ];
  return (
    <div
      role="img"
      aria-label={`Evidence light: ${getTierInfo(active).light}`}
      className={cn(
        "inline-flex flex-col items-center gap-2 rounded-full border border-border bg-canvas/60 p-2",
        className,
      )}
    >
      {lamps.map(({ tier, on }) => (
        <span
          key={tier}
          className={cn(
            "h-4 w-4 rounded-full transition-all duration-300",
            tier === active ? on : "bg-muted/20",
          )}
        />
      ))}
    </div>
  );
}
