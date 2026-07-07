import Link from "next/link";

/**
 * Global footer. Leads with the medical disclaimer (a product requirement — the
 * safety message must be prominent, not buried).
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-border bg-surface/40">
      {/* Prominent medical disclaimer strip */}
      <div className="border-b border-border bg-tier2/10">
        <p className="mx-auto max-w-content px-6 py-4 text-center text-sm text-text">
          <span aria-hidden className="mr-2">
            ⚕️
          </span>
          <strong className="font-semibold">This is traditional knowledge, not medical advice.</strong>{" "}
          Always consult a qualified doctor. In an emergency, contact your local
          emergency services immediately.
        </p>
      </div>

      <div className="mx-auto grid max-w-content gap-8 px-6 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div className="sm:col-span-2 md:col-span-1">
          <div className="flex items-center gap-2">
            <span aria-hidden className="text-accent">
              ✦
            </span>
            <span className="font-serif text-lg font-semibold">
              Ancestral Knowledge
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-muted">
            Grandma&apos;s knowledge, with citations — what our ancestors knew,
            why they believed it, and what science says today.
          </p>
        </div>

        <nav aria-label="Explore">
          <p className="micro-label mb-3">( Explore )</p>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link href="/library" className="hover:text-accent">Library</Link></li>
            <li><Link href="/chat" className="hover:text-accent">Ask the AI</Link></li>
            <li><Link href="/about" className="hover:text-accent">About</Link></li>
          </ul>
        </nav>

        <nav aria-label="Traditions">
          <p className="micro-label mb-3">( Traditions )</p>
          <ul className="space-y-2 text-sm text-muted">
            <li>Ayurveda</li>
            <li>Indian Folk</li>
            <li className="opacity-60">Unani — soon</li>
            <li className="opacity-60">TCM — soon</li>
          </ul>
        </nav>

        <div>
          <p className="micro-label mb-3">( Trust )</p>
          <ul className="space-y-2 text-sm text-muted">
            <li>Evidence-tiered</li>
            <li>Source-cited</li>
            <li>Expert-reviewed</li>
            <li>No remedies sold</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-muted sm:flex-row">
          <p>© {year} Ancestral Knowledge AI. Preview build — citations are placeholders.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-accent">Privacy</Link>
            <Link href="/terms" className="hover:text-accent">Terms</Link>
            <span className="micro-label">— Wisdom, with receipts —</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
