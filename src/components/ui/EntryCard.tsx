import Link from "next/link";
import { TierLight } from "@/components/ui/TierLight";
import type { Entry } from "@/lib/types";

/** A single remedy/heritage card used in the library grid and featured section. */
export function EntryCard({ entry }: { entry: Entry }) {
  return (
    <Link
      href={`/library/${entry.slug}`}
      className="group block h-full rounded-3xl border border-border bg-surface/50 p-6 transition-colors hover:border-accent/60"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="micro-label">{entry.tradition}</span>
        {entry.tier ? (
          <TierLight tier={entry.tier} size="sm" />
        ) : (
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-2/40 bg-surface/60 px-3 py-1 text-xs font-medium text-accent-2">
            <span aria-hidden className="h-2 w-2 rounded-full bg-accent-2" />
            Heritage
          </span>
        )}
      </div>

      <h3 className="mt-4 font-serif text-xl leading-snug transition-colors group-hover:text-accent">
        {entry.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{entry.summary}</p>

      <div className="mt-5 flex items-center justify-between">
        <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted">
          {entry.category}
        </span>
        <span className="text-sm text-accent opacity-0 transition-opacity group-hover:opacity-100">
          Read →
        </span>
      </div>
    </Link>
  );
}
