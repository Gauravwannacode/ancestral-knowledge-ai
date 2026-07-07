import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllEntrySlugs, getEntryBySlug } from "@/lib/api";
import { TierLight } from "@/components/ui/TierLight";
import { SafetyStrip } from "@/components/ui/SafetyStrip";

/**
 * Static export requires every dynamic route to be enumerated at build time.
 * The slugs come from the `api` seam so the real backend can supply them later.
 */
export function generateStaticParams() {
  return getAllEntrySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getEntryBySlug(slug);
  return {
    title: entry ? entry.name : "Entry not found",
    description: entry?.summary,
  };
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <p className="micro-label mb-3">{children}</p>;
}

export default async function EntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = await getEntryBySlug(slug);
  if (!entry) notFound();

  const { citation } = entry;

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/library" className="micro-label hover:text-accent">
        ← Back to library
      </Link>

      {/* Header */}
      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="micro-label">{entry.tradition}</span>
          <span aria-hidden className="text-muted">
            ·
          </span>
          <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted">
            {entry.category}
          </span>
          {entry.tier ? (
            <TierLight tier={entry.tier} full size="md" />
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-accent-2/40 px-3 py-1 text-sm font-medium text-accent-2">
              <span aria-hidden className="h-2 w-2 rounded-full bg-accent-2" />
              Heritage
            </span>
          )}
        </div>

        <h1 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
          {entry.name}
        </h1>
        <p className="mt-4 text-lg text-muted">{entry.summary}</p>
      </header>

      {/* Safety strip — placed high, safety-first */}
      <div className="mt-8">
        <SafetyStrip entry={entry} />
      </div>

      {/* Original source + translation + citation */}
      <section className="mt-12">
        <SectionHeading>( From the source )</SectionHeading>
        <figure className="overflow-hidden rounded-2xl border border-border bg-surface/40">
          {citation.original && (
            <blockquote className="border-b border-border px-6 py-5 font-serif text-xl leading-relaxed">
              {citation.original}
            </blockquote>
          )}
          {citation.translation && (
            <p className="px-6 py-5 text-text">
              <span className="micro-label mr-2">EN</span>
              {citation.translation}
            </p>
          )}
          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface/60 px-6 py-3 text-sm text-muted">
            <span>
              {citation.source}
              {citation.locator ? `, ${citation.locator}` : ""}
            </span>
            {citation.placeholder && (
              <span className="rounded-full border border-tier2/50 bg-tier2/10 px-2.5 py-0.5 text-xs font-medium text-tier2">
                PLACEHOLDER — verify before launch
              </span>
            )}
          </figcaption>
        </figure>
      </section>

      {/* Traditional rationale */}
      <section className="mt-12">
        <SectionHeading>( Traditional rationale )</SectionHeading>
        <p className="text-lg leading-relaxed text-text">{entry.rationale}</p>
      </section>

      {/* Historical context */}
      <section className="mt-12">
        <SectionHeading>( Historical context )</SectionHeading>
        <p className="text-lg leading-relaxed text-text">{entry.historicalContext}</p>
      </section>

      {/* Modern research */}
      <section className="mt-12">
        <SectionHeading>( What modern research says )</SectionHeading>
        {entry.researchLinks.length > 0 ? (
          <ul className="space-y-3">
            {entry.researchLinks.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface/40 px-5 py-4 transition-colors hover:border-accent"
                >
                  <span>
                    <span className="text-text">{link.label}</span>
                    {link.publisher && (
                      <span className="ml-2 text-xs text-muted">{link.publisher}</span>
                    )}
                  </span>
                  <span aria-hidden className="text-accent">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">
            No modern research links for this entry — it is documented here as
            cultural heritage rather than a medical claim.
          </p>
        )}
      </section>

      {/* Footer CTA */}
      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
        <Link href="/library" className="text-sm text-muted hover:text-accent">
          ← Back to library
        </Link>
        <Link
          href="/chat"
          className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-on-accent transition-transform hover:scale-[1.03]"
        >
          Ask the AI about this →
        </Link>
      </div>
    </article>
  );
}
