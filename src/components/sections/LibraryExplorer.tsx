"use client";

import { useMemo, useState } from "react";
import { EntryCard } from "@/components/ui/EntryCard";
import { Masonry } from "@/components/ui/Masonry";
import { FadeContent } from "@/components/ui/FadeContent";
import { cn } from "@/lib/cn";
import type { Entry } from "@/lib/types";

type EvidenceFilter = "all" | "1" | "2" | "3" | "heritage";

const EVIDENCE_OPTIONS: { value: EvidenceFilter; label: string; dot?: string }[] = [
  { value: "all", label: "All" },
  { value: "1", label: "Supported", dot: "bg-tier1" },
  { value: "2", label: "Unproven", dot: "bg-tier2" },
  { value: "3", label: "Unsafe", dot: "bg-tier3" },
  { value: "heritage", label: "Heritage", dot: "bg-accent-2" },
];

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition-colors",
        active
          ? "border-accent bg-accent/15 text-accent"
          : "border-border text-muted hover:border-accent/50 hover:text-text",
      )}
    >
      {children}
    </button>
  );
}

export function LibraryExplorer({
  entries,
  traditions,
  categories,
}: {
  entries: Entry[];
  traditions: string[];
  categories: string[];
}) {
  const [query, setQuery] = useState("");
  const [tradition, setTradition] = useState<string>("all");
  const [category, setCategory] = useState<string>("all");
  const [evidence, setEvidence] = useState<EvidenceFilter>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((e) => {
      if (tradition !== "all" && e.tradition !== tradition) return false;
      if (category !== "all" && e.category !== category) return false;
      if (evidence === "heritage" && e.mode !== "heritage") return false;
      if (evidence !== "all" && evidence !== "heritage" && String(e.tier) !== evidence)
        return false;
      if (q) {
        const hay = `${e.name} ${e.tradition} ${e.category} ${e.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [entries, query, tradition, category, evidence]);

  const hasActiveFilters =
    query || tradition !== "all" || category !== "all" || evidence !== "all";

  const reset = () => {
    setQuery("");
    setTradition("all");
    setCategory("all");
    setEvidence("all");
  };

  return (
    <div>
      {/* Search */}
      <div className="relative max-w-md">
        <span aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted">
          ⌕
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search remedies, rituals, ailments…"
          aria-label="Search the library"
          className="w-full rounded-full border border-border bg-surface/60 py-3 pl-11 pr-4 text-text placeholder:text-muted focus:border-accent focus:outline-none"
        />
      </div>

      {/* Filters */}
      <div className="mt-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="micro-label mr-1">( Evidence )</span>
          {EVIDENCE_OPTIONS.map((opt) => (
            <Chip
              key={opt.value}
              active={evidence === opt.value}
              onClick={() => setEvidence(opt.value)}
            >
              {opt.dot && <span aria-hidden className={cn("h-2 w-2 rounded-full", opt.dot)} />}
              {opt.label}
            </Chip>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="micro-label mr-1">( Tradition )</span>
          <Chip active={tradition === "all"} onClick={() => setTradition("all")}>
            All
          </Chip>
          {traditions.map((t) => (
            <Chip key={t} active={tradition === t} onClick={() => setTradition(t)}>
              {t}
            </Chip>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="micro-label mr-1">( Ailment )</span>
          <Chip active={category === "all"} onClick={() => setCategory("all")}>
            All
          </Chip>
          {categories.map((c) => (
            <Chip key={c} active={category === c} onClick={() => setCategory(c)}>
              {c}
            </Chip>
          ))}
        </div>
      </div>

      {/* Result count */}
      <div className="mt-8 flex items-center justify-between">
        <p className="text-sm text-muted" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "entry" : "entries"}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={reset}
            className="text-sm text-accent hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="mt-6">
          <Masonry>
            {filtered.map((entry) => (
              <FadeContent key={entry.slug}>
                <EntryCard entry={entry} />
              </FadeContent>
            ))}
          </Masonry>
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border border-dashed border-border bg-surface/40 p-12 text-center">
          <p className="font-serif text-xl">No entries match those filters</p>
          <p className="mt-2 text-sm text-muted">
            Try widening your search — or{" "}
            <button type="button" onClick={reset} className="text-accent hover:underline">
              clear the filters
            </button>
            .
          </p>
        </div>
      )}
    </div>
  );
}
