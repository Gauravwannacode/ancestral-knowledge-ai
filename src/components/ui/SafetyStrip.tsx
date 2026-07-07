import { getTierInfo } from "@/lib/api";
import type { Entry, EvidenceTier } from "@/lib/types";
import { cn } from "@/lib/cn";

/**
 * The mandatory, visually-loud safety strip on an entry. For remedies it shows
 * the verbatim per-tier message in the traffic-light color; tier 3 is the
 * loudest. For heritage entries it makes the "cultural, not medical" framing
 * explicit. Always closes with the universal "not medical advice" line.
 */

const TONE: Record<EvidenceTier, string> = {
  1: "border-tier1/40 bg-tier1/10",
  2: "border-tier2/50 bg-tier2/10",
  3: "border-tier3/60 bg-tier3/15",
};

const DOT: Record<EvidenceTier, string> = {
  1: "bg-tier1",
  2: "bg-tier2",
  3: "bg-tier3",
};

export function SafetyStrip({ entry }: { entry: Entry }) {
  const isRemedy = entry.mode === "remedy" && entry.tier;

  return (
    <aside
      aria-label="Safety information"
      className={cn(
        "rounded-2xl border p-5",
        isRemedy ? TONE[entry.tier as EvidenceTier] : "border-accent-2/40 bg-accent-2/10",
      )}
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className={cn(
            "mt-1.5 h-3 w-3 shrink-0 rounded-full",
            isRemedy ? DOT[entry.tier as EvidenceTier] : "bg-accent-2",
          )}
        />
        <div>
          {isRemedy ? (
            <>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                {getTierInfo(entry.tier as EvidenceTier).label} —{" "}
                {getTierInfo(entry.tier as EvidenceTier).light} light
              </p>
              <p className="mt-1 font-medium text-text">
                {getTierInfo(entry.tier as EvidenceTier).message}
              </p>
            </>
          ) : (
            <>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Heritage & guidance
              </p>
              <p className="mt-1 font-medium text-text">
                This is presented as cultural and spiritual heritage — not a
                statement about the physical world, and not a health claim.
              </p>
            </>
          )}

          {entry.cautions && entry.cautions.length > 0 && (
            <ul className="mt-3 space-y-1 text-sm text-muted">
              {entry.cautions.map((c) => (
                <li key={c} className="flex gap-2">
                  <span aria-hidden>•</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          )}

          <p className="mt-3 border-t border-border/60 pt-3 text-sm text-muted">
            <span aria-hidden className="mr-1">
              ⚕️
            </span>
            This is traditional knowledge, not medical advice. Always consult a
            qualified doctor, and seek emergency care for urgent symptoms.
          </p>
        </div>
      </div>
    </aside>
  );
}
