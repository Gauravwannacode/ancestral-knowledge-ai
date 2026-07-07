import type { Metadata } from "next";
import { LibraryExplorer } from "@/components/sections/LibraryExplorer";
import { getCategories, getEntries } from "@/lib/api";

export const metadata: Metadata = {
  title: "Library",
  description:
    "Browse traditional remedies, rituals, and beliefs — each with its source and an honest evidence traffic light.",
};

/**
 * Library — searchable, filterable grid of every entry. All data is fetched
 * once from the `api` seam at build time and filtered client-side in
 * `LibraryExplorer`.
 */
export default async function LibraryPage() {
  const entries = await getEntries();
  const traditions = Array.from(new Set(entries.map((e) => e.tradition))).sort();
  const categories = getCategories();

  return (
    <div className="mx-auto max-w-content px-6 py-20">
      <p className="micro-label">( Library )</p>
      <h1 className="mt-3 font-serif text-4xl sm:text-5xl">The Knowledge Library</h1>
      <p className="mt-4 max-w-2xl text-muted">
        Browse remedies, rituals, and beliefs — each with its source and an
        honest evidence traffic light. Filter by tradition, ailment, or what the
        evidence says.
      </p>

      <div className="mt-12">
        <LibraryExplorer
          entries={entries}
          traditions={traditions}
          categories={categories}
        />
      </div>
    </div>
  );
}
