import Link from "next/link";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TierLight } from "@/components/ui/TierLight";
import { GhostWatermark } from "@/components/sections/GhostWatermark";
import type { Entry } from "@/lib/types";

/** Featured remedies — Spotlight Cards for the safest, best-supported entries. */
export function FeaturedRemedies({ entries }: { entries: Entry[] }) {
  return (
    <section className="relative overflow-hidden py-24">
      <GhostWatermark text="Heritage" position="left" />
      <div className="relative mx-auto max-w-content px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="micro-label">( Featured remedies )</p>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl">
              Start with the well-worn ones
            </h2>
          </div>
          <Link
            href="/library"
            className="rounded-full border border-border px-5 py-2 text-sm text-text transition-colors hover:border-accent hover:text-accent"
          >
            View all →
          </Link>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {entries.map((entry) => (
            <Link key={entry.slug} href={`/library/${entry.slug}`} className="block">
              <SpotlightCard className="h-full">
                <div className="flex items-center justify-between gap-2">
                  <span className="micro-label">{entry.tradition}</span>
                  {entry.tier && <TierLight tier={entry.tier} size="sm" />}
                </div>
                <h3 className="mt-4 font-serif text-xl">{entry.name}</h3>
                <p className="mt-2 text-sm text-muted">{entry.summary}</p>
              </SpotlightCard>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
